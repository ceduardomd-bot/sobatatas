"""Verificação automática do Só Batatas.

Uso:  python3 ferramentas/verificar.py
Sai com código 0 se tudo estiver certo, 1 se encontrar problemas.
Só usa a biblioteca padrão do Python 3.
"""
from __future__ import annotations

import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, parse_qs

RAIZ = Path(__file__).resolve().parent.parent
problemas: list[str] = []


def erro(msg: str) -> None:
    problemas.append(msg)


class Leitor(HTMLParser):
    """Coleta ids, links, imagens, scripts, JSON-LD e metadados de uma página."""

    def __init__(self, nome: str = "") -> None:
        super().__init__(convert_charrefs=True)
        self.nome = nome
        self.ids: set[str] = set()
        self.ids_duplicados: list[str] = []
        self.links: list[str] = []
        self.recursos: list[tuple[str, str]] = []  # (tag, url)
        self.imgs_sem_alt: list[str] = []
        self.lang = None
        self.tem_titulo = False
        self.tem_descricao = False
        self.tem_csp = False
        self.noindex = False
        self.og: dict[str, str] = {}
        self.jsonlds: list[str] = []
        self._no_titulo = False
        self._no_jsonld = False
        self._buf_jsonld: list[str] = []
        self.canonicos_estranhos: list[str] = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            if a["id"] in self.ids:
                self.ids_duplicados.append(a["id"])
            self.ids.add(a["id"])
        if tag == "html":
            self.lang = a.get("lang")
        if tag == "title":
            self._no_titulo = True
        if tag == "script" and a.get("type") == "application/ld+json":
            self._no_jsonld = True
            self._buf_jsonld = []
        if tag == "meta":
            if a.get("name") == "description" and a.get("content"):
                self.tem_descricao = True
            if a.get("name") == "robots" and "noindex" in a.get("content", ""):
                self.noindex = True
            if a.get("http-equiv", "").lower() == "content-security-policy":
                self.tem_csp = True
            prop = a.get("property", "")
            if prop.startswith("og:") and a.get("content"):
                self.og[prop] = a["content"]
        if tag == "a" and "href" in a:
            self.links.append(a["href"])
        if tag in ("script", "img") and "src" in a:
            self.recursos.append((tag, a["src"]))
        if tag == "link" and "href" in a:
            if a.get("rel") == "canonical":
                if not a["href"].startswith("https://sobatatas.com.br/"):
                    self.canonicos_estranhos.append(a["href"])
            else:
                self.recursos.append((tag, a["href"]))
        if tag == "img" and "alt" not in a:
            self.imgs_sem_alt.append(a.get("src", "?"))
        for nome in a:
            if nome == "style":
                erro(f"{self.nome}: atributo style inline em <{tag}> (bloqueado pela CSP)")
            if nome.startswith("on"):
                erro(f"{self.nome}: handler inline {nome}= em <{tag}> (bloqueado pela CSP)")

    def handle_endtag(self, tag):
        if tag == "title":
            self._no_titulo = False
        if tag == "script" and self._no_jsonld:
            self._no_jsonld = False
            self.jsonlds.append("".join(self._buf_jsonld))

    def handle_data(self, data):
        if self._no_titulo and data.strip():
            self.tem_titulo = True
        if self._no_jsonld:
            self._buf_jsonld.append(data)


def ler_receitas() -> tuple[set[str], set[str]]:
    """Extrai e valida as receitas dos arquivos de dados (análise textual simples)."""
    app = (RAIZ / "js" / "receitas-app.js").read_text(encoding="utf-8")
    bloco = re.search(r"const CATEGORIAS = \{(.*?)\};", app, re.S)
    categorias = set(re.findall(r"^\s*(\w+):\s*\{", bloco.group(1), re.M)) if bloco else set()
    if not categorias:
        erro("não foi possível ler CATEGORIAS em js/receitas-app.js")

    obrigatorios = ["titulo", "resumo", "nivel", "dificuldade", "categoria", "tempo",
                    "rende", "batata", "ingredientes", "preparo", "dicas", "ciencia"]
    ids: set[str] = set()
    for arquivo in sorted((RAIZ / "js" / "dados").glob("receitas-*.js")):
        texto = arquivo.read_text(encoding="utf-8")
        posicoes = [m.start() for m in re.finditer(r"^\s{4}id: '", texto, re.M)]
        for i, inicio in enumerate(posicoes):
            trecho = texto[inicio: posicoes[i + 1] if i + 1 < len(posicoes) else len(texto)]
            rid = re.match(r"\s*id: '([^']+)'", trecho).group(1)
            onde = f"{arquivo.name} [{rid}]"
            if rid in ids:
                erro(f"{onde}: id repetido")
            ids.add(rid)
            if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", rid):
                erro(f"{onde}: id deve ter só letras minúsculas sem acento, números e hífens")
            for campo in obrigatorios:
                if not re.search(rf"\b{campo}:", trecho):
                    erro(f"{onde}: falta o campo '{campo}'")
            nivel = re.search(r"nivel: '(\w+)'", trecho)
            if nivel and nivel.group(1) not in ("pratica", "complexa"):
                erro(f"{onde}: nivel inválido '{nivel.group(1)}'")
            cat = re.search(r"categoria: '(\w+)'", trecho)
            if cat and cat.group(1) not in categorias:
                erro(f"{onde}: categoria inválida '{cat.group(1)}'")
            dif = re.search(r"dificuldade: (\d+)", trecho)
            if dif and dif.group(1) not in ("1", "2", "3"):
                erro(f"{onde}: dificuldade deve ser 1, 2 ou 3")
    return ids, categorias


def verificar_consistencia_layout() -> None:
    """Garante que cabeçalho e rodapé não divergiram entre as páginas da raiz."""
    cabecalhos: set[str] = set()
    rodapes: set[str] = set()
    for p in sorted(RAIZ.glob("*.html")):
        txt = p.read_text(encoding="utf-8")
        mh = re.search(r"<header[\s\S]*?</header>", txt)
        mf = re.search(r"<footer[\s\S]*?</footer>", txt)
        if not mh:
            erro(f"{p.name}: sem <header>")
        else:
            norm_h = re.sub(r' (?:aria-current="page"|class="secao-ativa")', "", mh.group(0))
            cabecalhos.add(norm_h)
        if not mf:
            erro(f"{p.name}: sem <footer>")
        else:
            rodapes.add(mf.group(0))
    if len(cabecalhos) > 1:
        erro(f"cabeçalhos divergentes entre as páginas da raiz ({len(cabecalhos)} variantes)")
    if len(rodapes) > 1:
        erro(f"rodapés divergentes entre as páginas da raiz ({len(rodapes)} variantes)")


def verificar_service_worker() -> None:
    """Confere se os arquivos pré-carregados em sw.js existem no projeto."""
    arq_sw = RAIZ / "sw.js"
    if not arq_sw.is_file():
        erro("sw.js não encontrado na raiz")
        return
    texto = arq_sw.read_text(encoding="utf-8")
    bloco = re.search(r"const NUCLEO = \[(.*?)\];", texto, re.S)
    if not bloco:
        erro("sw.js: lista NUCLEO não encontrada")
        return
    for entrada in re.findall(r"'([^']+)'", bloco.group(1)):
        if entrada == "./":
            continue
        caminho = urlsplit(entrada).path
        if not (RAIZ / caminho).is_file():
            erro(f"sw.js: arquivo do cache inicial não encontrado: {entrada}")


def main() -> int:
    paginas = {p.relative_to(RAIZ).as_posix(): p for p in [*RAIZ.glob("*.html"), *RAIZ.glob("receita/*.html")]}
    leitores: dict[str, Leitor] = {}
    for nome, caminho in paginas.items():
        leitor = Leitor(nome)
        leitor.feed(caminho.read_text(encoding="utf-8"))
        leitores[nome] = leitor

    ids_receitas, _ = ler_receitas()

    geradas = {n[len("receita/"):-len(".html")] for n in paginas if n.startswith("receita/")}
    for rid in sorted(ids_receitas - geradas):
        erro(f"receita sem página gerada: {rid} (rode: node ferramentas/gerar-receitas.mjs)")
    for rid in sorted(geradas - ids_receitas):
        erro(f"página de receita que não existe mais nos dados: receita/{rid}.html (rode o gerador)")
    sitemap = (RAIZ / "sitemap.xml").read_text(encoding="utf-8")
    for rid in sorted(ids_receitas):
        if f"<loc>https://sobatatas.com.br/receita/{rid}.html</loc>" not in sitemap:
            erro(f"sitemap.xml: falta a receita {rid} (rode o gerador)")
        texto = paginas.get(f"receita/{rid}.html")
        if texto and f'<link rel="canonical" href="https://sobatatas.com.br/receita/{rid}.html">' not in texto.read_text(encoding="utf-8"):
            erro(f"receita/{rid}.html: canonical ausente ou errado")

    for nome, l in leitores.items():
        if l.lang != "pt-BR":
            erro(f"{nome}: <html lang> deveria ser pt-BR")
        if not l.tem_titulo:
            erro(f"{nome}: sem <title>")
        if not l.tem_descricao:
            erro(f"{nome}: sem meta description")
        if not l.tem_csp:
            erro(f"{nome}: sem Content-Security-Policy")
        for dup in l.ids_duplicados:
            erro(f"{nome}: id duplicado: {dup}")
        for src in l.imgs_sem_alt:
            erro(f"{nome}: imagem sem alt ({src})")

        if not l.noindex:
            for prop in ("og:title", "og:description", "og:url", "og:image"):
                if prop not in l.og:
                    erro(f"{nome}: falta metadado {prop}")
            og_img = l.og.get("og:image", "")
            if og_img:
                if not og_img.startswith("https://sobatatas.com.br/"):
                    erro(f"{nome}: og:image fora do domínio oficial: {og_img}")
                else:
                    rel_og = og_img[len("https://sobatatas.com.br/"):]
                    if not (RAIZ / rel_og).is_file():
                        erro(f"{nome}: arquivo de og:image não encontrado: {rel_og}")
                    if rel_og.endswith(".svg"):
                        erro(f"{nome}: og:image não deve ser SVG (redes sociais não exibem): {rel_og}")

        for bruto_ld in l.jsonlds:
            try:
                dados_ld = json.loads(bruto_ld)
            except Exception as exc:
                erro(f"{nome}: JSON-LD inválido: {exc}")
                continue
            itens = dados_ld if isinstance(dados_ld, list) else [dados_ld]
            for item in itens:
                if isinstance(item, dict) and item.get("@type") == "Recipe":
                    imgs = item.get("image") or []
                    if not imgs:
                        erro(f"{nome}: Recipe JSON-LD sem imagem")
                    for u in imgs:
                        if str(u).endswith(".svg"):
                            erro(f"{nome}: Recipe JSON-LD usa SVG em vez de imagem raster: {u}")
                    if not item.get("totalTime"):
                        erro(f"{nome}: Recipe JSON-LD sem totalTime")

        for url in l.canonicos_estranhos:
            erro(f"{nome}: canonical fora do site: {url}")
        for tag, url in l.recursos:
            partes = urlsplit(url)
            if partes.scheme or url.startswith("//"):
                erro(f"{nome}: recurso externo em <{tag}>: {url}")
            elif not (RAIZ / partes.path).is_file():
                erro(f"{nome}: arquivo não encontrado: {url}")

        for href in l.links:
            partes = urlsplit(href)
            if partes.scheme in ("http", "https", "mailto"):
                continue
            destino = partes.path or nome
            if destino not in leitores:
                erro(f"{nome}: link para página inexistente: {href}")
                continue
            if partes.fragment and partes.fragment not in leitores[destino].ids:
                erro(f"{nome}: âncora inexistente: {href}")
            if partes.path == "receita.html":
                rid = parse_qs(partes.query).get("r", [None])[0]
                if rid not in ids_receitas:
                    erro(f"{nome}: receita inexistente: {href}")

    verificar_consistencia_layout()
    verificar_service_worker()

    perigosos = re.compile(r"\.innerHTML\s*=|\.outerHTML\s*=|insertAdjacentHTML|document\.write|\beval\s*\(|new Function\s*\(")
    for js in [*RAIZ.glob("js/**/*.js"), RAIZ / "sw.js"]:
        if not js.is_file():
            continue
        for n, linha in enumerate(js.read_text(encoding="utf-8").splitlines(), 1):
            if perigosos.search(linha):
                erro(f"{js.relative_to(RAIZ)}:{n}: construção insegura: {linha.strip()}")

    arq_cur = RAIZ / "js" / "dados" / "curiosidades.js"
    if arq_cur.is_file():
        texto_cur = arq_cur.read_text(encoding="utf-8")
        for img in re.findall(r"imagem: '([^']+)'", texto_cur):
            if not (RAIZ / img).is_file():
                erro(f"curiosidades.js: imagem não encontrada: {img}")
        for href in re.findall(r"link: '([^']+)'", texto_cur):
            partes = urlsplit(href)
            if partes.path not in leitores:
                erro(f"curiosidades.js: link para página inexistente: {href}")
            elif partes.fragment and partes.fragment not in leitores[partes.path].ids:
                erro(f"curiosidades.js: âncora inexistente: {href}")

    css = (RAIZ / "css" / "estilo.css").read_text(encoding="utf-8")
    if re.search(r"@import|url\(\s*['\"]?https?:", css):
        erro("css/estilo.css: recurso externo no CSS")

    if problemas:
        print(f"{len(problemas)} problema(s) encontrado(s):")
        for p in problemas:
            print(" -", p)
        return 1
    print(f"Tudo certo: {len(leitores)} páginas e {len(ids_receitas)} receitas verificadas.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
