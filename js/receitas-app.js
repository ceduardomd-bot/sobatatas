/* Só Batatas — receitas
   Lê os dados de window.RECEITAS (arquivos em js/dados/) e monta:
   - a lista com busca e filtros (receitas.html)
   - a página de uma receita (receita/identificador.html, gerada por ferramentas/gerar-receitas.mjs)
   - os destaques, as receitas do dia e a curiosidade do dia da página inicial (index.html)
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
  },
  "batata-frita-caseira": {
    "src": "img/ia-fritas-2026-12.webp",
    "alt": "Palitos de batata frita dourado-claros em prato de cerâmica sobre mesa de madeira."
  },
  "nhoque-batata": {
    "src": "img/ia-nhoque-2026-12.webp",
    "alt": "Nhoques de batata com ranhuras, manteiga, sálvia e parmesão em prato claro."
  },
  "rosti": {
    "src": "img/ia-rosti-2026-12.webp",
    "alt": "Rösti de batata ralada com uma fatia separada mostrando o interior macio, sem recheio."
  },
  "rocambole-batata-frango": {
    "src": "img/ia-rocambole-2026-12.webp",
    "alt": "Rocambole salgado de batata com frango e ricota, com duas fatias abertas e queijo derretido por cima."
  },
  "salada-batata-salmao-rucula": {
    "src": "img/ia-salmao-2026-12.webp",
    "alt": "Salada com pedaços de batata, salmão cozido em lascas, rúcula e alcaparras."
  },
  "panqueca-batata-peixe": {
    "src": "img/ia-panqueca-2026-12.webp",
    "alt": "Panquecas salgadas de batata e peixe, uma aberta mostrando lascas de peixe e cebolinha."
  },
  "batata-cozida-perfeita": {
    "src": "img/receita-ia-batata-cozida-perfeita-2026-12.webp",
    "alt": "Batatas cozidas inteiras e cortadas, com a polpa amarela macia visível em prato claro."
  },
  "batata-smash": {
    "src": "img/receita-ia-batata-smash-2026-12.webp",
    "alt": "Batatas pequenas amassadas e assadas com casca, ervas e bordas douradas."
  },
  "batata-air-fryer": {
    "src": "img/receita-ia-batata-air-fryer-2026-12.webp",
    "alt": "Palitos de batata preparados na air fryer, com superfície dourada e corte caseiro."
  },
  "batata-saute": {
    "src": "img/receita-ia-batata-saute-2026-12.webp",
    "alt": "Pedaços de batata salteados na manteiga, dourados por fora e finalizados com ervas."
  },
  "salada-batata-maionese": {
    "src": "img/receita-ia-salada-batata-maionese-2026-12.webp",
    "alt": "Salada de batata em cubos envolvida em maionese cremosa, servida em tigela clara."
  },
  "batata-palha-caseira": {
    "src": "img/receita-ia-batata-palha-caseira-2026-12.webp",
    "alt": "Batata palha caseira em fios muito finos, levemente dourados e crocantes."
  },
  "batata-assada-recheada": {
    "src": "img/receita-ia-batata-assada-recheada-2026-12.webp",
    "alt": "Batata assada aberta ao meio com recheio cremoso e queijo, em prato de cerâmica."
  },
  "batata-ao-murro": {
    "src": "img/receita-ia-batata-ao-murro-2026-12.webp",
    "alt": "Batatas pequenas com casca, levemente abertas e assadas com azeite e alho."
  },
  "bolinho-batata-queijo": {
    "src": "img/receita-ia-bolinho-batata-queijo-2026-12.webp",
    "alt": "Bolinhos de batata dourados, um aberto mostrando o recheio de queijo."
  },
  "batata-micro-ondas": {
    "src": "img/receita-ia-batata-micro-ondas-2026-12.webp",
    "alt": "Batata cozida no micro-ondas e aberta, mostrando a polpa macia e clara."
  },
  "caldo-verde": {
    "src": "img/receita-ia-caldo-verde-2026-12.webp",
    "alt": "Caldo verde cremoso de batata com tiras de couve e rodelas de linguiça em tigela."
  },
  "batata-acebolada": {
    "src": "img/receita-ia-batata-acebolada-2026-12.webp",
    "alt": "Batatas em pedaços dourados com cebola salteada, servidas em prato claro."
  },
  "salada-batata-alema": {
    "src": "img/receita-ia-salada-batata-alema-2026-12.webp",
    "alt": "Salada alemã de batata em fatias, com bacon e tempero brilhante, sem maionese."
  },
  "chips-forno": {
    "src": "img/receita-ia-chips-forno-2026-12.webp",
    "alt": "Chips de batata em rodelas finas e douradas, assados e servidos em prato claro."
  },
  "escondidinho-carne-moida": {
    "src": "img/receita-ia-escondidinho-carne-moida-2026-12.webp",
    "alt": "Escondidinho com cobertura de purê gratinada e recheio de carne moída visível."
  },
  "latkes": {
    "src": "img/receita-ia-latkes-2026-12.webp",
    "alt": "Latkes de batata ralada em discos pequenos, com fios dourados e bordas crocantes."
  },
  "gratinado-batata-creme": {
    "src": "img/receita-ia-gratinado-batata-creme-2026-12.webp",
    "alt": "Gratinado de batata fatiada com creme, em refratário claro e superfície dourada."
  },
  "batata-hasselback": {
    "src": "img/receita-ia-batata-hasselback-2026-12.webp",
    "alt": "Batatas hasselback com fatias finas unidas na base e abertas em sanfona."
  },
  "batatas-bravas": {
    "src": "img/receita-ia-batatas-bravas-2026-12.webp",
    "alt": "Cubos de batata dourados com molho vermelho de páprica."
  },
  "papas-arrugadas": {
    "src": "img/receita-ia-papas-arrugadas-2026-12.webp",
    "alt": "Batatinhas com casca enrugada e cristais de sal, acompanhadas de molho mojo."
  },
  "papa-huancaina": {
    "src": "img/receita-ia-papa-huancaina-2026-12.webp",
    "alt": "Rodelas de batata com molho amarelo cremoso, ovo cozido e azeitonas."
  },
  "assadeira-batata-linguica": {
    "src": "img/receita-ia-assadeira-batata-linguica-2026-12.webp",
    "alt": "Batata em pedaços assada com linguiça, cebola e pimentão em travessa clara."
  },
  "batata-ao-curry": {
    "src": "img/receita-ia-batata-ao-curry-2026-12.webp",
    "alt": "Batatas em pedaços envolvidas em tempero amarelo de curry, com cebola e ervas."
  },
  "tortilla-espanhola": {
    "src": "img/receita-ia-tortilla-espanhola-2026-12.webp",
    "alt": "Tortilla espanhola redonda e dourada, com pedaços de batata visíveis na superfície."
  },
  "batata-duchesse": {
    "src": "img/receita-ia-batata-duchesse-2026-12.webp",
    "alt": "Batatas duquesa em pequenos montes canelados de purê, com pontas douradas."
  },
  "pommes-anna": {
    "src": "img/receita-ia-pommes-anna-2026-12.webp",
    "alt": "Batatas Ana em disco de lâminas sobrepostas, com uma fatia separada mostrando as camadas."
  },
  "pommes-soufflees": {
    "src": "img/receita-ia-pommes-soufflees-2026-12.webp",
    "alt": "Fatias de batata frita dourado-claras com volumes irregulares, em prato de cerâmica."
  },
  "batatas-fondant": {
    "src": "img/receita-ia-batatas-fondant-2026-12.webp",
    "alt": "Cilindros de batata fondant com faces douradas e laterais macias, em prato claro."
  },
  "pure-de-restaurante": {
    "src": "img/receita-ia-pure-de-restaurante-2026-12.webp",
    "alt": "Purê de batata muito liso e aveludado, servido em tigela clara com sulcos suaves."
  },
  "aligot": {
    "src": "img/receita-ia-aligot-2026-12.webp",
    "alt": "Purê de batata com queijo formando uma faixa elástica ao ser erguido por um utensílio."
  },
  "croquete-batata": {
    "src": "img/receita-ia-croquete-batata-2026-12.webp",
    "alt": "Croquetes cilíndricos de batata com casquinha empanada dourada, um aberto ao meio."
  },
  "pao-de-batata": {
    "src": "img/receita-ia-pao-de-batata-2026-12.webp",
    "alt": "Pães de batata dourados e macios, um aberto mostrando o recheio de frango desfiado."
  },
  "pierogi": {
    "src": "img/receita-ia-pierogi-2026-12.webp",
    "alt": "Pierogi em meias-luas com bordas fechadas, recheados de batata e queijo e dourados na manteiga."
  },
  "causa-limena": {
    "src": "img/receita-ia-causa-limena-2026-12.webp",
    "alt": "Causa limenha em camadas de batata amarela e recheio, servida fria em prato claro."
  },
  "batata-mil-folhas": {
    "src": "img/receita-ia-batata-mil-folhas-2026-12.webp",
    "alt": "Retângulos de batata mil-folhas dourados, com muitas lâminas finas visíveis nas laterais."
  },
  "batata-frita-tres-cozimentos": {
    "src": "img/receita-ia-batata-frita-tres-cozimentos-2026-12.webp",
    "alt": "Palitos grossos de batata frita com crosta irregular dourada e interior macio."
  },
  "knodel-batata": {
    "src": "img/receita-ia-knodel-batata-2026-12.webp",
    "alt": "Bolinhos alemães redondos de batata cozida, com superfície clara e textura macia."
  },
  "aloo-paratha": {
    "src": "img/receita-ia-aloo-paratha-2026-12.webp",
    "alt": "Pães indianos achatados e dourados, um aberto mostrando o recheio temperado de batata."
  }
};

  const ILUSTRACOES_NOVAS = {
  "rocambole-batata-frango": {
    "src": "img/receita-rocambole-batata-frango.svg",
    "alt": "Rocambole dourado com uma fatia aberta mostrando a massa de batata enrolada e o recheio de frango e ricota.",
    "referencia": "https://www.embrapa.br/web/hortalicas/hortalica-nao-e-so-salada/receitas/rocambole-de-batata-inglesa",
    "instituicao": "Embrapa"
  },
  "salada-batata-salmao-rucula": {
    "src": "img/receita-salada-batata-salmao-rucula.svg",
    "alt": "Travessa com cubos de batata, lascas de salmão cozido e folhas de rúcula.",
    "referencia": "https://www.embrapa.br/en/web/hortalicas/hortalica-nao-e-so-salada/receitas/salada-de-salmao-com-batata-e-rucula",
    "instituicao": "Embrapa"
  },
  "salada-batata-cara-iogurte": {
    "src": "img/receita-salada-batata-cara-iogurte.svg",
    "alt": "Cubos de batata, cará e outros tubérculos com molho claro de iogurte e ervas.",
    "referencia": "https://www.embrapa.br/web/hortalicas/hortalica-nao-e-so-salada/receitas/salada-de-batatas-e-cara",
    "instituicao": "Embrapa"
  },
  "batata-ralada-cremosa-forno": {
    "src": "img/receita-batata-ralada-cremosa-forno.svg",
    "alt": "Refratário verde com batata ralada cremosa e cobertura de queijo levemente dourada.",
    "referencia": "https://www.embrapa.br/web/hortalicas/hortalica-nao-e-so-salada/receitas/batata-ralada-ao-forno",
    "instituicao": "Embrapa"
  },
  "guisado-batata-agriao": {
    "src": "img/receita-guisado-batata-agriao.svg",
    "alt": "Panela com cubos de batata, tomate e folhas de agrião em molho espesso.",
    "referencia": "https://www.fao.org/4/i1466e/i1466e.pdf#page=150",
    "instituicao": "FAO"
  },
  "panqueca-batata-peixe": {
    "src": "img/receita-panqueca-batata-peixe.svg",
    "alt": "Três panquecas douradas de batata com peixe sobre um prato, acompanhadas de folhas verdes.",
    "referencia": "https://www.fao.org/4/i1466e/i1466e.pdf#page=94",
    "instituicao": "FAO"
  }
};

  const RECEITAS_REVISADAS = new Set([
  "batata-cozida-perfeita",
  "pure-classico",
  "batata-assada-alecrim",
  "batata-smash",
  "batata-frita-caseira",
  "batata-air-fryer",
  "batata-saute",
  "salada-batata-maionese",
  "batata-palha-caseira",
  "batata-assada-recheada",
  "batata-ao-murro",
  "sopa-creme-batata-alho-poro",
  "bolinho-batata-queijo",
  "batata-micro-ondas",
  "rosti",
  "caldo-verde",
  "batata-acebolada",
  "salada-batata-alema",
  "chips-forno",
  "escondidinho-carne-moida",
  "latkes",
  "gratinado-batata-creme",
  "batata-hasselback",
  "batatas-bravas",
  "papas-arrugadas",
  "papa-huancaina",
  "assadeira-batata-linguica",
  "batata-ao-curry",
  "nhoque-batata",
  "tortilla-espanhola",
  "batata-duchesse",
  "pommes-anna",
  "pommes-soufflees",
  "batatas-fondant",
  "pure-de-restaurante",
  "aligot",
  "croquete-batata",
  "pao-de-batata",
  "pierogi",
  "causa-limena",
  "batata-mil-folhas",
  "batata-frita-tres-cozimentos",
  "knodel-batata",
  "aloo-paratha"
]);

  // Culinária de cada prato tradicional, só para os dados estruturados (recipeCuisine).
  // Pratos sem culinária definida ficam de fora de propósito.
  const COZINHAS = {
    "batata-ao-murro": "Portuguesa",
    "caldo-verde": "Portuguesa",
    "rosti": "Suíça",
    "salada-batata-alema": "Alemã",
    "knodel-batata": "Alemã",
    "latkes": "Judaica",
    "batata-hasselback": "Sueca",
    "batatas-bravas": "Espanhola",
    "papas-arrugadas": "Espanhola",
    "tortilla-espanhola": "Espanhola",
    "papa-huancaina": "Peruana",
    "causa-limena": "Peruana",
    "batata-ao-curry": "Indiana",
    "aloo-paratha": "Indiana",
    "nhoque-batata": "Italiana",
    "pierogi": "Polonesa",
    "gratinado-batata-creme": "Francesa",
    "batata-duchesse": "Francesa",
    "pommes-anna": "Francesa",
    "pommes-soufflees": "Francesa",
    "batatas-fondant": "Francesa",
    "aligot": "Francesa",
    "salada-batata-maionese": "Brasileira",
    "escondidinho-carne-moida": "Brasileira"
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

  // Cada receita tem página própria em receita/<id>.html (gerada por ferramentas/gerar-receitas.mjs).
  const paginaReceita = (r) => 'receita/' + encodeURIComponent(r.id) + '.html';

  /* ---------- cartão de receita (lista e destaques) ---------- */

  const cartaoReceita = (receita, indice, tituloTag = 'h3') => {
    const cat = categoria(receita);
    return el('a', { classe: 'cartao', href: paginaReceita(receita) },
      el('img', { classe: 'icone-batata' + (FOTOS[receita.id] ? ' foto-realista' : ''), src: FOTOS[receita.id]?.src || ILUSTRACOES_NOVAS[receita.id]?.src || cat.icone, alt: FOTOS[receita.id]?.alt || ILUSTRACOES_NOVAS[receita.id]?.alt || 'Ilustração da categoria ' + cat.nome, width: 600, height: 450, loading: 'lazy' }),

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

  /* ---------- página inicial: receitas e curiosidade do dia ----------
     O sorteio depende só da data (no relógio de quem visita): todo mundo vê a mesma
     seleção no mesmo dia, e ela muda à meia-noite. As listas são embaralhadas uma vez,
     com semente fixa, e percorridas em ordem, para não repetir antes de passar por todas. */

  const diaDeHoje = () => {
    const agora = new Date();
    return Math.floor(Date.UTC(agora.getFullYear(), agora.getMonth(), agora.getDate()) / 86400000);
  };

  const embaralhar = (lista, semente) => {
    let s = semente >>> 0;
    const aleatorio = () => {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(aleatorio() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  };

  const montarDoDia = () => {
    const dia = diaDeHoje();

    const alvoReceitas = document.querySelector('[data-receitas-do-dia]');
    if (alvoReceitas && RECEITAS.length) {
      const quantas = Math.min(Number(alvoReceitas.getAttribute('data-receitas-do-dia')) || 3, RECEITAS.length);
      const ordem = embaralhar(RECEITAS.map((r) => r.id).sort(), 2026);
      const escolhidas = [];
      for (let i = 0; i < quantas; i++) escolhidas.push(porId.get(ordem[(dia * quantas + i) % ordem.length]));
      alvoReceitas.replaceChildren(...escolhidas.map((r) => cartaoReceita(r)));
      for (const botao of document.querySelectorAll('[data-botao-receita-do-dia]')) {
        botao.setAttribute('href', paginaReceita(escolhidas[0]));
        botao.textContent = 'Ver a receita do dia';
      }
    }

    const alvoCuriosidade = document.querySelector('[data-curiosidade-do-dia]');
    const CURIOSIDADES = Array.isArray(window.CURIOSIDADES) ? window.CURIOSIDADES : [];
    if (alvoCuriosidade && CURIOSIDADES.length) {
      const ordem = embaralhar(CURIOSIDADES, 1845);
      const c = ordem[dia % ordem.length];
      alvoCuriosidade.replaceChildren(
        el('img', { src: c.imagem, alt: '', width: 240, height: 180, loading: 'lazy' }),
        el('div', null,
          el('p', { classe: 'sobretitulo', texto: c.rotulo }),
          el('h3', { texto: c.titulo }),
          el('p', { texto: c.texto }),
          el('a', { href: c.link, texto: c.linkTexto + ' →' })
        )
      );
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
    const selecionar = (campo, valor) => {
      if (valor && Array.from(campo.options).some((o) => o.value === valor)) campo.value = valor;
    };
    const params = new URLSearchParams(location.search);
    busca.value = params.get('q') || '';
    selecionar(fNivel, params.get('nivel'));
    let categoriaLegada = CATEGORIAS[params.get('categoria')] ? params.get('categoria') : '';
    selecionar(fCategoria, categoriaLegada ? grupoDaCategoria(categoriaLegada) : params.get('categoria'));
    selecionar(fTempo, params.get('tempo'));

    const indice = RECEITAS.map((r) => {
      const tags = r.tags || [];
      const extras = tags.includes('vegana') && !tags.includes('vegetariana') ? ['vegetariana'] : [];
      return {
        receita: r,
        texto: normalizar([r.titulo, r.resumo, r.batata, ...tags, ...extras, ...listaIngredientes(r)].join(' '))
      };
    });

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

  // Endereço público usado nos dados estruturados: o Google pede endereços completos.
  const SITE = 'https://sobatatas.com.br/';
  const enderecoReceita = (r) => SITE + paginaReceita(r);
  // Só a imagem da própria receita; o ícone genérico da categoria não representa o prato.
  const imagemPropria = (r) => FOTOS[r.id]?.src || ILUSTRACOES_NOVAS[r.id]?.src;

  const dadosEstruturados = (r) => ({
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: r.titulo,
    description: r.resumo,
    url: enderecoReceita(r),
    mainEntityOfPage: enderecoReceita(r),
    ...(imagemPropria(r) ? { image: [SITE + imagemPropria(r)] } : {}),
    inLanguage: 'pt-BR',
    author: { '@type': 'Organization', name: 'Só Batatas' },
    ...(r.espera ? {} : { totalTime: 'PT' + r.tempo + 'M' }),
    recipeYield: r.rende,
    recipeCategory: categoria(r).nome,
    ...(COZINHAS[r.id] ? { recipeCuisine: COZINHAS[r.id] } : {}),
    keywords: (r.tags || []).join(', '),
    recipeIngredient: listaIngredientes(r),
    recipeInstructions: r.preparo.map((p, i) => ({ '@type': 'HowToStep', text: p, url: enderecoReceita(r) + '#passo-' + i }))
  });

  const montarReceita = () => {
    const alvo = document.getElementById('receita');
    if (!alvo) return;

    // Página própria: o identificador vem do HTML. Endereço antigo (receita.html?r=...): leva à página própria.
    const idFixo = alvo.getAttribute('data-receita');
    const id = idFixo || new URLSearchParams(location.search).get('r');
    const r = id ? porId.get(id) : null;
    if (r && !idFixo && location.protocol !== 'file:') {
      location.replace(paginaReceita(r) + location.hash);
      return;
    }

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

    // Referências das seis fichas novas: dados locais, sem consulta de rede.
    if (ILUSTRACOES_NOVAS[r.id]) {
      const fonte = ILUSTRACOES_NOVAS[r.id];
      blocoPreparo.append(el('section', { classe: 'fontes', 'aria-labelledby': 't-fontes-nova' },
        el('h3', { id: 't-fontes-nova', texto: 'Referências e segurança' }),
        el('p', null, 'Conceito culinário: ', el('a', { href: fonte.referencia, rel: 'noopener', texto: fonte.instituicao + ' — referência culinária' }), '. Formulação e redação próprias; não reproduzem as instruções da fonte.'),
        el('p', null, 'Cuidados de cocção: ', el('a', { href: 'https://www.fao.org/4/a0740e/a0740e02.pdf#page=29', rel: 'noopener', texto: 'FAO — higiene no preparo' }), '. O alvo de 75 °C é uma escolha conservadora desta edição, adaptada de orientação para alimentação coletiva; não uma certificação da receita.'),
        el('p', null, 'Conservação: ', el('a', { href: 'https://www.fao.org/americas/news/news-detail/cinco-consejos-celebraciones/en', rel: 'noopener', texto: 'FAO — cuidados domésticos' }), '; reaquecimento: ', el('a', { href: 'https://www.fao.org/input/download/standards/25/CXP_039e.pdf', rel: 'noopener', texto: 'Codex CXC 39, seção 7.10' }), '.'),
      ));
    }

    if (RECEITAS_REVISADAS.has(r.id)) {
      blocoPreparo.append(el('section', { classe: 'fontes', 'aria-labelledby': 't-fontes-revisao' },
        el('h3', { id: 't-fontes-revisao', texto: 'Conferência e cuidados de preparo' }),
        el('p', { texto: 'Ficha revisada editorialmente. Quantidades, tempo e rendimento são estimativas, sem teste em cozinha. Descansos longos aparecem à parte; quando o ingrediente já é cozido, o tempo começa nesse estado. Confira as instruções antes de começar.' }),
        el('p', null, 'Use utensílios limpos e separe crus e prontos. Refrigere prontamente em recipientes rasos, a 4 °C ou menos; não deixe comida pronta por mais de duas horas na bancada. Fontes: ',
          el('a', { href: 'https://www.fao.org/americas/news/news-detail/cinco-consejos-celebraciones/en', rel: 'noopener', texto: 'FAO — cuidados domésticos' }), ' e ',
          el('a', { href: 'https://www.fao.org/input/download/standards/25/CXP_039e.pdf', rel: 'noopener', texto: 'Codex — preparo e reaquecimento' }), '.'),
        el('p', null, 'Temperaturas de cocção e técnicas estão nas etapas. O alvo de 75 °C usado em algumas fichas é uma adaptação conservadora, sem certificação culinária. Veja o ',
          el('a', { href: 'ciencia.html#cuidados', texto: 'guia de segurança na cozinha' }), '. Para fritas, a referência é ',
          el('a', { href: 'https://www.fao.org/4/i2556e/i2556e.pdf', rel: 'noopener', texto: 'FAO/Codex — redução de acrilamida' }), '.'),
        el('p', { texto: 'Alergênicos dependem dos ingredientes e dos rótulos. As imagens são ilustrativas e não documentam testes da receita.' })
      ));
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
        el('img', { classe: 'icone-batata' + (FOTOS[r.id] ? ' foto-realista' : ''), src: FOTOS[r.id]?.src || ILUSTRACOES_NOVAS[r.id]?.src || cat.icone, alt: FOTOS[r.id]?.alt || ILUSTRACOES_NOVAS[r.id]?.alt || 'Ilustração da categoria ' + cat.nome, width: 600, height: 450 }),
        el('div', null,
          el('h1', { texto: r.titulo }),
          el('p', { classe: 'lead', texto: r.resumo }),

          el('div', { classe: 'etiquetas' },
            el('span', { classe: 'etiqueta ' + r.nivel, texto: NIVEIS[r.nivel] }),
            el('span', { classe: 'etiqueta', texto: cat.nome }),
            ...(r.origem ? [el('span', { classe: 'etiqueta', texto: 'Origem: ' + r.origem })] : [])
          )
        )
      ),
      el('ul', { classe: 'ficha' },
        el('li', null, el('span', { texto: 'Tempo estimado' }), el('strong', { texto: formatarTempo(r.tempo) })),
        r.espera ? el('li', null, el('span', { texto: 'Descanso' }), el('strong', { texto: r.espera })) : null,
        el('li', null, el('span', { texto: 'Rendimento estimado' }), el('strong', { texto: r.rende })),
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
    // Nas páginas próprias eles já vêm prontos no HTML; aqui só entram se faltarem.
    if (!document.querySelector('script[type="application/ld+json"]')) {
      const ld = el('script', { type: 'application/ld+json' });
      ld.textContent = JSON.stringify(dadosEstruturados(r));
      document.head.append(ld);
    }
  };

  // Usado só por ferramentas/gerar-receitas.mjs, para as páginas geradas saírem dos mesmos dados.
  window.SO_BATATAS = {
    receitas: RECEITAS,
    ficha: (r) => ({
      endereco: enderecoReceita(r),
      pagina: paginaReceita(r),
      imagem: FOTOS[r.id]?.src || ILUSTRACOES_NOVAS[r.id]?.src || categoria(r).icone,
      alt: FOTOS[r.id]?.alt || ILUSTRACOES_NOVAS[r.id]?.alt || 'Ilustração da categoria ' + categoria(r).nome,
      foto: Boolean(FOTOS[r.id]),
      categoria: categoria(r).nome,
      nivel: NIVEIS[r.nivel],
      dificuldade: DIFICULDADES[r.dificuldade],
      tempo: formatarTempo(r.tempo),
      dados: dadosEstruturados(r)
    })
  };

  montarDestaques();
    montarDoDia();
  montarLista();
  montarReceita();
})();
