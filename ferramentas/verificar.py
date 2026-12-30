"""Verificação automática do Só Batatas.

Uso:  python ferramentas/verificar.py
Sai com código 0 se tudo estiver certo, 1 se encontrar problemas.
Só usa a biblioteca padrão do Python 3.
"""
from __future__ import annotations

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
    """Coleta ids, links, imagens, scripts e metadados de uma página."""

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
        self._no_titulo = False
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
        if tag == "meta":
            if a.get("name") == "description" and a.get("content"):
                self.tem_descricao = True
            if a.get("http-equiv", "").lower() == "content-security-policy":
                self.tem_csp = True
        if tag == "a" and "href" in a:
            self.links.append(a["href"])
        if tag in ("script", "img") and "src" in a:
            self.recursos.append((tag, a["src"]))
        if tag == "link" and "href" in a:
            if a.get("rel") == "canonical":
                # endereço oficial da página: só pode apontar para o próprio site, nada é carregado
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

    def handle_data(self, data):
        if self._no_titulo and data.strip():
            self.tem_titulo = True


def ler_receitas() -> tuple[set[str], set[str]]:
    """Extrai e valida as receitas dos arquivos de dados (análise textual simples)."""
    app = (RAIZ / "js" / "receitas-app.js").read_text(encoding="utf-8")
    bloco = re.search(r"const CATEGORIAS = \{(.*?)\};", app, re.S)
    categorias = set(re.findall(r"^\s*(\w+):\s*\{", bloco.group(1), re.M)) if bloco else set()
    if not categorias:
        erro("não foi possível ler CATEGORIAS em js/receitas-app.js")

    obrigatorios = ["titulo", "resumo", "nivel", "dificuldade", "categoria", "tempo",
                    "rende", "batata", "ingredientes", "preparo"]
    ids: set[str] = set()
    for arquivo in sorted((RAIZ / "js" / "dados").glob("*.js")):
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


def main() -> int:
    # Páginas da raiz e as páginas geradas das receitas (receita/<id>.html), que usam
    # <base href="../">: nelas, como nas outras, todo endereço relativo parte da raiz do site.
    paginas = {p.relative_to(RAIZ).as_posix(): p for p in [*RAIZ.glob("*.html"), *RAIZ.glob("receita/*.html")]}
    leitores: dict[str, Leitor] = {}
    for nome, caminho in paginas.items():
        leitor = Leitor(nome)
        leitor.feed(caminho.read_text(encoding="utf-8"))
        leitores[nome] = leitor

    ids_receitas, _ = ler_receitas()

    # Cada receita precisa da sua página gerada, e não pode sobrar página de receita que saiu dos dados.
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

    # JavaScript: nada de injeção de HTML ou execução dinâmica
    perigosos = re.compile(r"\.innerHTML\s*=|\.outerHTML\s*=|insertAdjacentHTML|document\.write|\beval\s*\(|new Function\s*\(")
    for js in RAIZ.glob("js/**/*.js"):
        for n, linha in enumerate(js.read_text(encoding="utf-8").splitlines(), 1):
            if perigosos.search(linha):
                erro(f"{js.relative_to(RAIZ)}:{n}: construção insegura: {linha.strip()}")

    # Curiosidades da página inicial: imagens e links precisam existir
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

    # CSS: nada de @import ou url() externos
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
