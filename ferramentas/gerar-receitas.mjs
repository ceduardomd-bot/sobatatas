/* Só Batatas — gera uma página própria para cada receita.

   Uso:  node ferramentas/gerar-receitas.mjs
   Rode sempre que mudar js/dados/*.js, js/receitas-app.js ou receita.html.

   O que escreve:
   - receita/<id>.html      uma página por receita (modelo: receita.html), com texto, metadados, JSON-LD e relacionadas
   - receitas.html          lista fixa de links dentro de #lista-receitas e dados estruturados ItemList
   - sitemap.xml            endereços do site com data de atualização (<lastmod>)

   Só usa o Node, sem pacotes. Os dados saem do próprio js/receitas-app.js
   (window.SO_BATATAS), para o que é gerado nunca divergir do que o site mostra. */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://sobatatas.com.br/';
const ler = (arquivo) => fs.readFileSync(path.join(RAIZ, arquivo), 'utf8');
const gravar = (arquivo, texto) => fs.writeFileSync(path.join(RAIZ, arquivo), texto, 'utf8');

/* ---------- carrega as receitas rodando o código do site, sem navegador ---------- */

const documentoVazio = {
  getElementById: () => null,
  querySelector: () => null,
  querySelectorAll: () => []
};
const janela = { document: documentoVazio, URLSearchParams };
janela.window = janela;
vm.createContext(janela);
for (const arquivo of ['js/dados/receitas-praticas.js', 'js/dados/receitas-complexas.js', 'js/receitas-app.js']) {
  vm.runInContext(ler(arquivo), janela, { filename: arquivo });
}
const { receitas, ficha, relacionadas } = janela.SO_BATATAS;
if (!receitas.length) throw new Error('Nenhuma receita encontrada.');

/* ---------- utilidades ---------- */

const esc = (texto) => String(texto)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const json = (dados) => JSON.stringify(dados).replace(/</g, '\\u003c');

const trocar = (texto, de, para) => {
  const achados = typeof de === 'string' ? texto.split(de).length - 1 : (texto.match(new RegExp(de.source, de.flags.replace('g', '') + 'g')) || []).length;
  if (achados !== 1) throw new Error('Modelo mudou: esperava 1 ocorrência de ' + de + ', achei ' + achados);
  return texto.replace(de, () => para);
};

/* ---------- conteúdo fixo da receita (o JavaScript refaz igual e acrescenta os controles interativos) ---------- */

const blocoIngredientes = (r) => {
  let html = '';
  let aberta = false;
  for (const item of r.ingredientes) {
    if (typeof item === 'string') {
      if (!aberta) { html += '<ul>'; aberta = true; }
      html += '<li>' + esc(item) + '</li>';
    } else {
      if (aberta) { html += '</ul>'; aberta = false; }
      html += '<h3>' + esc(item.grupo) + '</h3><ul>' + item.itens.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>';
    }
  }
  return html + (aberta ? '</ul>' : '');
};

const cartaoRelacionada = (rel) => {
  const f = ficha(rel);
  return `<a class="cartao" href="${esc(f.pagina)}"><img class="icone-batata${f.foto ? ' foto-realista' : ''}" src="${esc(f.imagem)}" alt="${esc(f.alt)}" width="600" height="450" loading="lazy"><h3>${esc(rel.titulo)}</h3><p>${esc(rel.resumo)}</p><div class="etiquetas"><span class="etiqueta ${esc(rel.nivel)}">${esc(f.nivel)}</span><span class="etiqueta">${esc(f.tempo)}</span><span class="etiqueta">${esc(f.categoria)}</span></div></a>`;
};

const artigo = (r, f) => {
  const rels = relacionadas ? relacionadas(r, 3) : [];
  return `<article id="receita" data-receita="${esc(r.id)}">
    <p class="nao-imprimir"><a href="receitas.html">← Todas as receitas</a></p>
    <div class="receita-topo">
      <img class="icone-batata${f.foto ? ' foto-realista' : ''}" src="${esc(f.imagem)}" alt="${esc(f.alt)}" width="600" height="450">
      <div>
        <h1>${esc(r.titulo)}</h1>
        <p class="lead">${esc(r.resumo)}</p>
        <div class="etiquetas"><span class="etiqueta ${esc(r.nivel)}">${esc(f.nivel)}</span><span class="etiqueta">${esc(f.categoria)}</span>${r.origem ? `<span class="etiqueta">Origem: ${esc(r.origem)}</span>` : ''}</div>
      </div>
    </div>
    <ul class="ficha">
      <li><span>Tempo estimado</span><strong>${esc(f.tempo)}</strong></li>${r.espera ? `
      <li><span>Descanso</span><strong>${esc(r.espera)}</strong></li>` : ''}
      <li><span>Rendimento estimado</span><strong>${esc(r.rende)}</strong></li>
      <li><span>Dificuldade</span><strong>${esc(f.dificuldade)}</strong></li>
      <li><span>Batata ideal</span><strong>${esc(r.batata)}</strong></li>
    </ul>
    <div class="receita-corpo">
      <section class="ingredientes"><h2>Ingredientes</h2>${blocoIngredientes(r)}</section>
      <section><h2>Modo de preparo</h2><ol class="passos">${r.preparo.map((p, i) => '<li id="passo-' + i + '">' + esc(p) + '</li>').join('')}</ol>${r.dicas && r.dicas.length ? `
        <div class="nota verde"><h3>Dicas de quem ama batata</h3><ul>${r.dicas.map((d) => '<li>' + esc(d) + '</li>').join('')}</ul></div>` : ''}${r.ciencia ? `
        <div class="nota"><h3>A ciência por trás</h3><p>${esc(r.ciencia)}</p></div>` : ''}
      </section>
    </div>${rels.length ? `
    <section class="nao-imprimir" aria-labelledby="t-rel">
      <h2 id="t-rel">Mais batatas parecidas</h2>
      <div class="grade">${rels.map(cartaoRelacionada).join('')}</div>
    </section>` : ''}
  </article>`;
};

/* ---------- páginas das receitas ---------- */

const modelo = ler('receita.html');
const pasta = path.join(RAIZ, 'receita');
fs.mkdirSync(pasta, { recursive: true });
for (const antigo of fs.readdirSync(pasta)) {
  if (antigo.endsWith('.html')) fs.unlinkSync(path.join(pasta, antigo));
}

for (const r of receitas) {
  const f = ficha(r);
  const titulo = r.titulo + ' — Só Batatas';
  const imagem = SITE + f.imagem;
  const estruturados = [
    f.dados,
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Só Batatas', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Receitas', item: SITE + 'receitas.html' },
        { '@type': 'ListItem', position: 3, name: r.titulo, item: f.endereco }
      ]
    }
  ];

  let html = modelo;
  html = trocar(html, '<meta charset="utf-8">', '<meta charset="utf-8">\n  <base href="../">\n  <link rel="canonical" href="' + esc(f.endereco) + '">');
  html = trocar(html, '  <meta name="robots" content="noindex">\n', '');
  html = trocar(html, /<title>[^<]*<\/title>/, '<title>' + esc(titulo) + '</title>');
  html = trocar(html, /<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(r.resumo) + '">');
  html = trocar(html, '<meta property="og:type" content="website">', '<meta property="og:type" content="article">\n  <meta property="og:url" content="' + esc(f.endereco) + '">\n  <meta property="og:image" content="' + esc(imagem) + '">\n  <meta property="og:image:alt" content="' + esc(f.alt) + '">\n  <meta name="twitter:card" content="summary_large_image">');
  html = trocar(html, /<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(r.titulo) + '">');
  html = trocar(html, /<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(r.resumo) + '">');
  html = trocar(html, '</head>', '  <script type="application/ld+json">' + json(estruturados) + '</script>\n</head>');
  html = trocar(html, 'href="#conteudo"', 'href="' + esc(f.pagina) + '#conteudo"');
  html = trocar(html, /<article id="receita">[\s\S]*?<\/article>/, artigo(r, f));
  gravar(f.pagina, html);
}

/* ---------- lista fixa e ItemList JSON-LD em receitas.html ---------- */

const ordenadas = receitas.slice().sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));
const cartoes = ordenadas.map((r) => {
  const f = ficha(r);
  return `<a class="cartao" href="${esc(f.pagina)}"><img class="icone-batata${f.foto ? ' foto-realista' : ''}" src="${esc(f.imagem)}" alt="${esc(f.alt)}" width="600" height="450" loading="lazy"><h2>${esc(r.titulo)}</h2><p>${esc(r.resumo)}</p></a>`;
}).join('\n    ');

const itemList = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Receitas de batata — Só Batatas',
  numberOfItems: ordenadas.length,
  itemListElement: ordenadas.map((r, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: r.titulo,
    url: ficha(r).endereco
  }))
};

let lista = ler('receitas.html');
lista = trocar(lista, /<div id="lista-receitas" class="grade">[\s\S]*?<\/div>(?=\s*<noscript>)/,
  '<div id="lista-receitas" class="grade">\n    ' + cartoes + '\n  </div>');
const tagLdLista = '  <script type="application/ld+json">' + json(itemList) + '</script>';
if (/<script type="application\/ld\+json">[\s\S]*?<\/script>/.test(lista)) {
  lista = trocar(lista, /  <script type="application\/ld\+json">[\s\S]*?<\/script>/, tagLdLista);
} else {
  lista = trocar(lista, '</head>', tagLdLista + '\n</head>');
}
gravar('receitas.html', lista);

/* ---------- sitemap.xml: endereços + <lastmod> ---------- */

const hoje = new Date().toISOString().slice(0, 10);
const textoSitemap = ler('sitemap.xml');
const enderecosExistentes = Array.from(textoSitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
const ehReceitaUrl = (u) => /^https:\/\/sobatatas\.com\.br\/receita(\.html\?r=|\/)/.test(u);
const primeiraPos = enderecosExistentes.findIndex(ehReceitaUrl);
if (primeiraPos < 0) throw new Error('sitemap.xml: não achei as linhas das receitas.');
const semReceitas = enderecosExistentes.filter((u) => !ehReceitaUrl(u));
semReceitas.splice(primeiraPos, 0, ...receitas.map((r) => ficha(r).endereco));
const xmlSitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...semReceitas.map((u) => `  <url><loc>${u}</loc><lastmod>${hoje}</lastmod></url>`),
  '</urlset>',
  ''
].join('\n');
gravar('sitemap.xml', xmlSitemap);

console.log('Geradas ' + receitas.length + ' páginas em receita/, lista + ItemList em receitas.html e sitemap.xml.');
