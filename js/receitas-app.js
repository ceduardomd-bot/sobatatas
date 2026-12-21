/* Só Batatas — receitas
   Lê os dados de window.RECEITAS (arquivos em js/dados/) e monta:
   - a lista com busca e filtros (receitas.html)
   - a página de uma receita (receita.html?r=identificador)
   - os destaques da página inicial (index.html)
   Todo o conteúdo é inserido com textContent/createElement (nunca innerHTML),
   para não abrir brecha de injeção de HTML. */
'use strict';

(function () {
  const RECEITAS = Array.isArray(window.RECEITAS) ? window.RECEITAS : [];

  const CATEGORIAS = {
    basicos:    { nome: 'Básicos',                    icone: 'img/prato-basicos.svg' },
    fritas:     { nome: 'Fritas',                     icone: 'img/prato-fritas.svg' },
    pures:      { nome: 'Purês e cremes',             icone: 'img/prato-pures.svg' },
    assadas:    { nome: 'Assadas e acompanhamentos',  icone: 'img/prato-assadas.svg' },
    sopas:      { nome: 'Sopas',                      icone: 'img/prato-sopas.svg' },
    saladas:    { nome: 'Saladas',                    icone: 'img/prato-saladas.svg' },
    petiscos:   { nome: 'Petiscos e salgados',        icone: 'img/prato-petiscos.svg' },
    principais: { nome: 'Pratos principais',          icone: 'img/prato-principais.svg' },
    massas:     { nome: 'Massas e pães',              icone: 'img/prato-massas.svg' }
  };

  const GRUPOS = {
    basicos: { nome: "O Básico Bem Feito", categorias: ["basicos"] },
    douradas: { nome: "Douradas e Crocantes", categorias: ["assadas", "fritas", "petiscos"] },
    cremosas: { nome: "Cremosas e Quentinhas", categorias: ["pures", "sopas"] },
    frescas: { nome: "Frescas e Leves", categorias: ["saladas"] },
    pratos: { nome: "Pratos que Abraçam", categorias: ["principais", "massas"] },
  };

  const FOTOS = {
  "pure-classico": {
    "src": "img/pure-realista.webp",
    "alt": "Purê de batata em uma tigela clara, com manteiga derretendo."
  },
  "batata-assada-alecrim": {
    "src": "img/assadas-realistas.webp",
    "alt": "Gomos de batata dourados em uma travessa, com alho e alecrim."
  },
  "sopa-creme-batata-alho-poro": {
    "src": "img/sopa-realista.webp",
    "alt": "Sopa cremosa de batata em uma tigela clara, com cebolinha."
  }
};

  const grupoDaCategoria = chave => Object.keys(GRUPOS).find(id => GRUPOS[id].categorias.includes(chave));

  const NIVEIS = { pratica: 'Prática', complexa: 'Complexa' };
  const DIFICULDADES = { 1: 'Fácil', 2: 'Média', 3: 'Difícil' };

  /* ---------- utilidades ---------- */

  const el = (tag, atributos, ...filhos) => {
    const no = document.createElement(tag);
    if (atributos) {
      for (const [chave, valor] of Object.entries(atributos)) {
        if (valor === null || valor === undefined || valor === false) continue;
        if (chave === 'classe') no.className = valor;
        else if (chave === 'texto') no.textContent = valor;
        else no.setAttribute(chave, valor === true ? '' : String(valor));
      }
    }
    for (const filho of filhos) {
      if (filho === null || filho === undefined) continue;
      no.append(filho instanceof Node ? filho : document.createTextNode(String(filho)));
    }
    return no;
  };

  const normalizar = (texto) =>
    String(texto).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  const formatarTempo = (minutos) => {
    if (minutos < 60) return minutos + ' min';
    const h = Math.floor(minutos / 60);
    const m = minutos % 60;
    return m ? h + ' h ' + m + ' min' : h + ' h';
  };

  /* Ingredientes podem ser strings ou grupos { grupo, itens: [] } */
  const listaIngredientes = (receita) =>
    receita.ingredientes.flatMap((item) => (typeof item === 'string' ? [item] : item.itens));

  const categoria = receita => {
    const cat = CATEGORIAS[receita.categoria] || CATEGORIAS.basicos;
    const grupo = GRUPOS[grupoDaCategoria(receita.categoria)];
    return { ...cat, nome: grupo ? grupo.nome : cat.nome };
  };

  const porId = new Map(RECEITAS.map((r) => [r.id, r]));

  /* ---------- cartão de receita (lista e destaques) ---------- */

  const cartaoReceita = (receita, indice, tituloTag = 'h3') => {
    const cat = categoria(receita);
    return el('a', { classe: 'cartao', href: 'receita.html?r=' + encodeURIComponent(receita.id) },
      el('img', { classe: 'icone-batata' + (FOTOS[receita.id] ? ' foto-realista' : ''), src: FOTOS[receita.id]?.src || cat.icone, alt: FOTOS[receita.id]?.alt || 'Ilustração da categoria ' + cat.nome, width: 600, height: 450, loading: 'lazy' }),
      FOTOS[receita.id] ? el('span', { classe: 'credito-imagem', texto: 'Imagem gerada por IA' }) : null,
      el(tituloTag, { texto: receita.titulo }),
      el('p', { texto: receita.resumo }),
      el('div', { classe: 'etiquetas' },
        el('span', { classe: 'etiqueta ' + receita.nivel, texto: NIVEIS[receita.nivel] }),
        el('span', { classe: 'etiqueta', texto: formatarTempo(receita.tempo) }),
        el('span', { classe: 'etiqueta', texto: cat.nome })
      )
    );
  };

  /* ---------- página inicial: destaques ---------- */

  const montarDestaques = () => {
    for (const alvo of document.querySelectorAll('[data-destaques]')) {
      const ids = alvo.getAttribute('data-destaques').split(',').map((s) => s.trim());
      alvo.replaceChildren(...ids.map((id) => porId.get(id)).filter(Boolean).map((r) => cartaoReceita(r)));
    }
    for (const alvo of document.querySelectorAll('[data-total-receitas]')) {
      alvo.textContent = String(RECEITAS.length);
    }
  };

  /* ---------- lista com filtros ---------- */

  const montarLista = () => {
    const lista = document.getElementById('lista-receitas');
    if (!lista) return;

    const busca = document.getElementById('busca');
    const fNivel = document.getElementById('filtro-nivel');
    const fCategoria = document.getElementById('filtro-categoria');
    const fTempo = document.getElementById('filtro-tempo');
    const contagem = document.getElementById('contagem');

    for (const [chave, cat] of Object.entries(GRUPOS)) {
      fCategoria.append(el('option', { value: chave, texto: cat.nome }));
    }

    // estado inicial a partir da URL (permite links como receitas.html?nivel=pratica)
    const params = new URLSearchParams(location.search);
    busca.value = params.get('q') || '';
    if (params.has('nivel')) fNivel.value = params.get('nivel');
    let categoriaLegada = CATEGORIAS[params.get('categoria')] ? params.get('categoria') : '';
    if (params.has('categoria')) fCategoria.value = categoriaLegada ? grupoDaCategoria(categoriaLegada) : params.get('categoria');
    if (params.has('tempo')) fTempo.value = params.get('tempo');

    const indice = RECEITAS.map((r) => ({
      receita: r,
      texto: normalizar([r.titulo, r.resumo, r.batata, ...(r.tags || []), ...listaIngredientes(r)].join(' '))
    }));

    const atualizar = () => {
      const termos = normalizar(busca.value).split(/\s+/).filter(Boolean);
      const nivel = fNivel.value;
      const cat = fCategoria.value;
      const tempoMax = Number(fTempo.value) || Infinity;

      const resultado = indice
        .filter(({ receita, texto }) =>
          (!nivel || receita.nivel === nivel) &&
          (!cat || (categoriaLegada ? receita.categoria === categoriaLegada : GRUPOS[cat]?.categorias.includes(receita.categoria))) &&
          receita.tempo <= tempoMax &&
          termos.every((t) => texto.includes(t)))
        .map(({ receita }) => receita)
        .sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));

      if (resultado.length) {
        lista.replaceChildren(...resultado.map((r) => cartaoReceita(r, 0, 'h2')));
      } else {
        lista.replaceChildren(el('p', { classe: 'vazio', texto: 'Nenhuma receita com esses filtros. Tente tirar um filtro ou buscar por outra palavra.' }));
      }
      contagem.textContent = resultado.length === 1
        ? '1 receita encontrada'
        : resultado.length + ' receitas encontradas';

      const novos = new URLSearchParams();
      if (busca.value.trim()) novos.set('q', busca.value.trim());
      if (nivel) novos.set('nivel', nivel);
      if (cat) novos.set('categoria', categoriaLegada || cat);
      if (fTempo.value) novos.set('tempo', fTempo.value);
      const consulta = novos.toString();
      if (location.protocol !== 'file:') {
        history.replaceState(null, '', consulta ? '?' + consulta : location.pathname);
      }
    };

    busca.addEventListener('input', atualizar);
    for (const campo of [fNivel, fTempo]) campo.addEventListener('change', atualizar);
    fCategoria.addEventListener('change', () => { categoriaLegada = ''; atualizar(); });
    atualizar();
  };

  /* ---------- página de uma receita ---------- */

  const itemMarcavel = (texto, prefixo, i) => {
    const id = prefixo + '-' + i;
    return el('li', null,
      el('label', { classe: 'marcavel', for: id },
        el('input', { type: 'checkbox', id }),
        el('span', { texto })
      )
    );
  };

  const dadosEstruturados = (r) => ({
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: r.titulo,
    description: r.resumo,
    inLanguage: 'pt-BR',
    author: { '@type': 'Organization', name: 'Só Batatas' },
    totalTime: 'PT' + r.tempo + 'M',
    recipeYield: r.rende,
    recipeCategory: categoria(r).nome,
    keywords: (r.tags || []).join(', '),
    recipeIngredient: listaIngredientes(r),
    recipeInstructions: r.preparo.map((p) => ({ '@type': 'HowToStep', text: p }))
  });

  const montarReceita = () => {
    const alvo = document.getElementById('receita');
    if (!alvo) return;

    const id = new URLSearchParams(location.search).get('r');
    const r = id ? porId.get(id) : null;

    if (!r) {
      document.title = 'Receita não encontrada — Só Batatas';
      alvo.replaceChildren(
        el('h1', { texto: 'Receita não encontrada' }),
        el('p', null, 'Essa batata rolou para longe. ', el('a', { href: 'receitas.html', texto: 'Veja todas as receitas' }), '.')
      );
      return;
    }

    const cat = categoria(r);
    document.title = r.titulo + ' — Só Batatas';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', r.resumo);

    // Ingredientes
    const blocoIngredientes = el('section', { classe: 'ingredientes', 'aria-labelledby': 't-ingredientes' },
      el('h2', { id: 't-ingredientes', texto: 'Ingredientes' }));
    let contador = 0;
    let listaSolta = null;
    for (const item of r.ingredientes) {
      if (typeof item === 'string') {
        if (!listaSolta) { listaSolta = el('ul'); blocoIngredientes.append(listaSolta); }
        listaSolta.append(itemMarcavel(item, 'ing', contador++));
      } else {
        listaSolta = null;
        blocoIngredientes.append(
          el('h3', { texto: item.grupo }),
          el('ul', null, ...item.itens.map((t) => itemMarcavel(t, 'ing', contador++)))
        );
      }
    }

    // Preparo
    const blocoPreparo = el('section', { 'aria-labelledby': 't-preparo' },
      el('h2', { id: 't-preparo', texto: 'Modo de preparo' }),
      el('ol', { classe: 'passos' }, ...r.preparo.map((p, i) => itemMarcavel(p, 'passo', i)))
    );
    if (r.dicas && r.dicas.length) {
      blocoPreparo.append(
        el('div', { classe: 'nota verde' },
          el('h3', { texto: 'Dicas de quem ama batata' }),
          el('ul', null, ...r.dicas.map((d) => el('li', { texto: d })))
        )
      );
    }
    if (r.ciencia) {
      blocoPreparo.append(el('div', { classe: 'nota' }, el('h3', { texto: 'A ciência por trás' }), el('p', { texto: r.ciencia })));
    }

    // Ações: imprimir, limpar marcações, manter tela ligada
    const acoes = el('div', { classe: 'acoes-receita' });
    const bImprimir = el('button', { type: 'button', texto: 'Imprimir' });
    bImprimir.addEventListener('click', () => window.print());
    const bLimpar = el('button', { type: 'button', texto: 'Desmarcar tudo' });
    bLimpar.addEventListener('click', () => {
      for (const c of alvo.querySelectorAll('input[type="checkbox"]')) c.checked = false;
    });
    acoes.append(bImprimir, bLimpar);

    if ('wakeLock' in navigator) {
      let trava = null;
      const bTela = el('button', { type: 'button', 'aria-pressed': 'false', texto: 'Manter tela ligada' });
      bTela.addEventListener('click', async () => {
        try {
          if (trava) {
            await trava.release();
            trava = null;
          } else {
            trava = await navigator.wakeLock.request('screen');
            trava.addEventListener('release', () => {
              trava = null;
              bTela.setAttribute('aria-pressed', 'false');
              bTela.textContent = 'Manter tela ligada';
            });
          }
          bTela.setAttribute('aria-pressed', String(Boolean(trava)));
          bTela.textContent = trava ? 'Tela ficará ligada ✓' : 'Manter tela ligada';
        } catch (erro) {
          bTela.textContent = 'Não foi possível manter a tela ligada';
        }
      });
      acoes.append(bTela);
    }

    // Relacionadas (mesma categoria)
    const relacionadas = RECEITAS.filter((x) => x.categoria === r.categoria && x.id !== r.id).slice(0, 3);

    alvo.replaceChildren(
      el('p', { classe: 'nao-imprimir' }, el('a', { href: 'receitas.html', texto: '← Todas as receitas' })),
      el('div', { classe: 'receita-topo' },
        el('img', { classe: 'icone-batata' + (FOTOS[r.id] ? ' foto-realista' : ''), src: FOTOS[r.id]?.src || cat.icone, alt: FOTOS[r.id]?.alt || 'Ilustração da categoria ' + cat.nome, width: 600, height: 450 }),
        el('div', null,
          el('h1', { texto: r.titulo }),
          el('p', { classe: 'lead', texto: r.resumo }),
          FOTOS[r.id] ? el('p', { classe: 'credito-imagem', texto: 'Imagem gerada por IA; apresentação ilustrativa.' }) : null,
          el('div', { classe: 'etiquetas' },
            el('span', { classe: 'etiqueta ' + r.nivel, texto: NIVEIS[r.nivel] }),
            el('span', { classe: 'etiqueta', texto: cat.nome }),
            ...(r.origem ? [el('span', { classe: 'etiqueta', texto: 'Origem: ' + r.origem })] : [])
          )
        )
      ),
      el('ul', { classe: 'ficha' },
        el('li', null, el('span', { texto: 'Tempo de preparo' }), el('strong', { texto: formatarTempo(r.tempo) })),
        r.espera ? el('li', null, el('span', { texto: 'Descanso' }), el('strong', { texto: r.espera })) : null,
        el('li', null, el('span', { texto: 'Rende' }), el('strong', { texto: r.rende })),
        el('li', null, el('span', { texto: 'Dificuldade' }), el('strong', { texto: DIFICULDADES[r.dificuldade] })),
        el('li', null, el('span', { texto: 'Batata ideal' }), el('strong', { texto: r.batata }))
      ),
      acoes,
      el('div', { classe: 'receita-corpo' }, blocoIngredientes, blocoPreparo),
      ...(relacionadas.length
        ? [el('section', { classe: 'nao-imprimir', 'aria-labelledby': 't-rel' },
            el('h2', { id: 't-rel', texto: 'Mais batatas parecidas' }),
            el('div', { classe: 'grade' }, ...relacionadas.map((r) => cartaoReceita(r))))]
        : [])
    );

    // Dados estruturados (schema.org/Recipe) para buscadores.
    const ld = el('script', { type: 'application/ld+json' });
    ld.textContent = JSON.stringify(dadosEstruturados(r));
    document.head.append(ld);
  };

  montarDestaques();
  montarLista();
  montarReceita();
})();
