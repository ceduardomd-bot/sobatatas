/* Só Batatas — receitas e assistente do Atlas
   Lê os dados de window.RECEITAS (arquivos em js/dados/) e monta:
   - a lista com busca, filtros rápidos, favoritas e sorteio (receitas.html)
   - a página de uma receita com ajuste de porções, temporizadores, favorita e marcações salvas (receita/<id>.html)
   - os destaques, as receitas do dia e a curiosidade do dia da página inicial (index.html)
   - o assistente "Qual batata e qual receita?" (variedades.html)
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
    },
    "salada-batata-cara-iogurte": {
      "src": "img/receita-ia-salada-batata-cara-iogurte-2026-12.webp",
      "alt": "Cubos cozidos de batata, cará, batata-doce e mandioquinha com molho claro de iogurte e ervas em tigela de cerâmica."
    },
    "batata-ralada-cremosa-forno": {
      "src": "img/receita-ia-batata-ralada-cremosa-forno-2026-12.webp",
      "alt": "Refratário claro de cerâmica com batata ralada cremosa gratinada com queijo dourado-claro."
    },
    "guisado-batata-agriao": {
      "src": "img/receita-ia-guisado-batata-agriao-2026-12.webp",
      "alt": "Cubos de batata cozidos em molho rústico de tomate com folhas de agrião em tigela clara."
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

  const grupoDaCategoria = (chave) => Object.keys(GRUPOS).find((id) => GRUPOS[id].categorias.includes(chave));

  const NIVEIS = { pratica: 'Prática', complexa: 'Complexa' };
  const DIFICULDADES = { 1: 'Fácil', 2: 'Média', 3: 'Difícil' };

  /* ---------- armazenamento local (só no próprio aparelho) ---------- */

  const CHAVE_FAVORITAS = 'sobatatas:favoritas';
  const PREFIXO_MARCACOES = 'sobatatas:marcacoes:';

  const lerFavoritas = () => {
    try {
      const bruto = typeof localStorage !== 'undefined' ? localStorage.getItem(CHAVE_FAVORITAS) : null;
      const lista = JSON.parse(bruto || '[]');
      return new Set(Array.isArray(lista) ? lista.filter((x) => typeof x === 'string') : []);
    } catch (erro) {
      return new Set();
    }
  };

  const salvarFavoritas = (conjunto) => {
    try {
      if (typeof localStorage !== 'undefined') {
        if (conjunto.size) localStorage.setItem(CHAVE_FAVORITAS, JSON.stringify(Array.from(conjunto)));
        else localStorage.removeItem(CHAVE_FAVORITAS);
      }
    } catch (erro) { /* navegador sem armazenamento */ }
  };

  const alternarFavorita = (id) => {
    const favs = lerFavoritas();
    if (favs.has(id)) favs.delete(id);
    else favs.add(id);
    salvarFavoritas(favs);
    return favs.has(id);
  };

  const lerMarcacoes = (id) => {
    try {
      const bruto = typeof localStorage !== 'undefined' ? localStorage.getItem(PREFIXO_MARCACOES + id) : null;
      const lista = JSON.parse(bruto || '[]');
      return new Set(Array.isArray(lista) ? lista.filter((x) => typeof x === 'string') : []);
    } catch (erro) {
      return new Set();
    }
  };

  const salvarMarcacoes = (id, conjunto) => {
    try {
      if (typeof localStorage !== 'undefined') {
        if (conjunto.size) localStorage.setItem(PREFIXO_MARCACOES + id, JSON.stringify(Array.from(conjunto)));
        else localStorage.removeItem(PREFIXO_MARCACOES + id);
      }
    } catch (erro) { /* navegador sem armazenamento */ }
  };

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

  const listaIngredientes = (receita) =>
    receita.ingredientes.flatMap((item) => (typeof item === 'string' ? [item] : item.itens));

  const categoria = (receita) => {
    const cat = CATEGORIAS[receita.categoria] || CATEGORIAS.basicos;
    const grupo = GRUPOS[grupoDaCategoria(receita.categoria)];
    return { ...cat, nome: grupo ? grupo.nome : cat.nome };
  };

  const porId = new Map(RECEITAS.map((r) => [r.id, r]));
  const paginaReceita = (r) => 'receita/' + encodeURIComponent(r.id) + '.html';

  /* ---------- escala de porções (½×, 1×, 2×) ---------- */

  const lerNumeroPT = (s) => {
    const limpo = s.trim();
    let m = /^(\d+)\s+e\s+(\d+)\/(\d+)$/.exec(limpo);
    if (m) return Number(m[1]) + Number(m[2]) / Number(m[3]);
    m = /^(\d+)\/(\d+)$/.exec(limpo);
    if (m) return Number(m[1]) / Number(m[2]);
    return Number(limpo.replace(',', '.'));
  };

  const FRACOES = [
    [0.25, '1/4'], [1 / 3, '1/3'], [0.5, '1/2'], [2 / 3, '2/3'], [0.75, '3/4']
  ];

  const formatarNumeroPT = (n, usarFracao) => {
    if (usarFracao) {
      const inteiro = Math.floor(n + 1e-6);
      const resto = n - inteiro;
      for (const [val, txt] of FRACOES) {
        if (Math.abs(resto - val) < 0.02) return inteiro > 0 ? inteiro + ' e ' + txt : txt;
      }
    }
    const arred = Math.round(n * 100) / 100;
    if (Number.isInteger(arred)) return String(arred);
    return String(Number(arred.toFixed(2))).replace('.', ',');
  };

  const PADRAO_QTD = /^((?:cerca de\s+|aproximadamente\s+)?)(\d+\s+e\s+\d+\/\d+|\d+\/\d+|\d+(?:,\d+)?)(?:(\s+a\s+)(\d+\s+e\s+\d+\/\d+|\d+\/\d+|\d+(?:,\d+)?))?(\b|\s)/i;

  const escalarTexto = (texto, fator) => {
    if (fator === 1) return texto;
    if (/por litro/i.test(texto)) return texto;
    const m = PADRAO_QTD.exec(texto);
    if (!m) return texto;
    const [tudo, prefixo, n1, sep, n2, pos] = m;
    const usaFrac = n1.includes('/') || /\b(xícara|xícaras|colher|colheres)\b/i.test(texto.slice(0, 45));
    const v1 = formatarNumeroPT(lerNumeroPT(n1) * fator, usaFrac);
    const v2 = n2 ? formatarNumeroPT(lerNumeroPT(n2) * fator, usaFrac) : '';
    let resto = texto.slice(tudo.length - pos.length);
    const numFinal = n2 ? lerNumeroPT(n2) * fator : lerNumeroPT(n1) * fator;
    if (numFinal > 1) {
      resto = resto
        .replace(/^\s+colher\b/, ' colheres')
        .replace(/^\s+xícara\b/, ' xícaras')
        .replace(/^\s+dente\b/, ' dentes')
        .replace(/^\s+porção\b/, ' porções')
        .replace(/^\s+unidade\b/, ' unidades')
        .replace(/^\s+fatia\b/, ' fatias');
    } else if (numFinal <= 1) {
      resto = resto
        .replace(/^\s+colheres\b/, ' colher')
        .replace(/^\s+xícaras\b/, ' xícara')
        .replace(/^\s+dentes\b/, ' dente')
        .replace(/^\s+porções\b/, ' porção')
        .replace(/^\s+unidades\b/, ' unidade')
        .replace(/^\s+fatias\b/, ' fatia');
    }
    return prefixo + v1 + (sep ? sep + v2 : '') + resto;
  };

  /* ---------- temporizador de cozinha nos passos ---------- */

  let audioTimer = null;
  const tocarAlarme = () => {
    try {
      const Construtor = window.AudioContext || window.webkitAudioContext;
      if (!Construtor) return;
      if (!audioTimer) audioTimer = new Construtor();
      if (audioTimer.state === 'suspended') audioTimer.resume().catch(() => {});
      [660, 880, 1046.5, 1318.5].forEach((freq, i) => {
        const t = audioTimer.currentTime + i * 0.16;
        const osc = audioTimer.createOscillator();
        const g = audioTimer.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.22, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        osc.connect(g);
        g.connect(audioTimer.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      });
    } catch (erro) { /* som opcional */ }
  };

  const extrairSegundosPasso = (passo) => {
    if (/não deixe comida pronta|fora da geladeira|prensando na geladeira/i.test(passo)) return 0;
    let m = /(\d+)\s*h\s*(\d{1,2})\b/i.exec(passo);
    if (m) {
      const s = (Number(m[1]) * 60 + Number(m[2])) * 60;
      return s >= 15 && s <= 10800 ? s : 0;
    }
    m = /(\d+)(?:\s*a\s*\d+)?\s*(?:horas?|h)\b/i.exec(passo);
    if (m) {
      const s = Number(m[1]) * 3600;
      return s >= 15 && s <= 10800 ? s : 0;
    }
    m = /(\d+)(?:\s*a\s*\d+)?\s*(?:minutos?|min)\b/i.exec(passo);
    if (m) {
      const s = Number(m[1]) * 60;
      return s >= 15 && s <= 10800 ? s : 0;
    }
    m = /(\d+)(?:\s*a\s*\d+)?\s*segundos?\b/i.exec(passo);
    if (m) {
      const s = Number(m[1]);
      return s >= 15 && s <= 10800 ? s : 0;
    }
    return 0;
  };

  const rotuloDuracaoCurta = (seg) => {
    if (seg < 60) return seg + ' s';
    const min = Math.round(seg / 60);
    if (min < 60) return min + ' min';
    const h = Math.floor(min / 60);
    const m = min % 60;
    return m ? h + ' h ' + m + ' min' : h + ' h';
  };

  const formatarRelogio = (seg) => {
    const h = Math.floor(seg / 3600);
    const m = Math.floor((seg % 3600) / 60);
    const s = seg % 60;
    if (h > 0) return h + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  };

  const criarBlocoTimer = (segundosIniciais, numeroPasso) => {
    let restante = segundosIniciais;
    let intervalo = null;
    let estado = 'parado'; // parado | rodando | pausado | fim
    const rotuloPadrao = '⏱ ' + rotuloDuracaoCurta(segundosIniciais);

    const bPrincipal = el('button', {
      type: 'button',
      classe: 'botao-timer',
      'aria-label': 'Temporizador de ' + rotuloDuracaoCurta(segundosIniciais) + ' para o passo ' + (numeroPasso + 1),
      texto: rotuloPadrao
    });
    const bReiniciar = el('button', {
      type: 'button',
      classe: 'botao-timer botao-timer-limpar',
      hidden: true,
      'aria-label': 'Zerar temporizador do passo ' + (numeroPasso + 1),
      texto: 'Zerar'
    });
    const avisoVivo = el('span', { classe: 'sr-apenas', role: 'status', 'aria-live': 'assertive' });
    const caixa = el('span', { classe: 'timer-passo nao-imprimir' }, bPrincipal, bReiniciar, avisoVivo);

    const pararIntervalo = () => {
      if (intervalo) clearInterval(intervalo);
      intervalo = null;
    };

    const atualizarBotao = () => {
      bPrincipal.classList.toggle('ativo', estado === 'rodando');
      bPrincipal.classList.toggle('concluido', estado === 'fim');
      bReiniciar.hidden = estado === 'parado';
      if (estado === 'parado') {
        bPrincipal.textContent = rotuloPadrao;
      } else if (estado === 'rodando') {
        bPrincipal.textContent = '⏱ ' + formatarRelogio(restante) + ' · Pausar';
      } else if (estado === 'pausado') {
        bPrincipal.textContent = '⏱ ' + formatarRelogio(restante) + ' · Retomar';
      } else {
        bPrincipal.textContent = '⏰ Tempo concluído!';
      }
    };

    bPrincipal.addEventListener('click', () => {
      if (estado === 'parado' || estado === 'pausado') {
        if (estado === 'parado') restante = segundosIniciais;
        estado = 'rodando';
        avisoVivo.textContent = '';
        const alvo = Date.now() + restante * 1000;
        pararIntervalo();
        intervalo = setInterval(() => {
          restante = Math.max(0, Math.round((alvo - Date.now()) / 1000));
          if (restante <= 0) {
            pararIntervalo();
            estado = 'fim';
            tocarAlarme();
            avisoVivo.textContent = 'Temporizador do passo ' + (numeroPasso + 1) + ' concluído.';
          }
          atualizarBotao();
        }, 500);
      } else if (estado === 'rodando') {
        pararIntervalo();
        estado = 'pausado';
      } else {
        estado = 'parado';
        restante = segundosIniciais;
        avisoVivo.textContent = '';
      }
      atualizarBotao();
    });

    bReiniciar.addEventListener('click', () => {
      pararIntervalo();
      estado = 'parado';
      restante = segundosIniciais;
      avisoVivo.textContent = '';
      atualizarBotao();
    });

    return caixa;
  };

  /* ---------- receitas relacionadas (pontuação por afinidade) ---------- */

  const hashTexto = (s) => {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  };

  const receitasRelacionadas = (r, quantas = 3) => {
    const grupoR = grupoDaCategoria(r.categoria);
    const tagsR = new Set(r.tags || []);
    return RECEITAS
      .filter((x) => x.id !== r.id)
      .map((x) => {
        let pontos = 0;
        if (x.categoria === r.categoria) pontos += 6;
        else if (grupoDaCategoria(x.categoria) === grupoR) pontos += 3;
        for (const t of (x.tags || [])) {
          if (tagsR.has(t)) pontos += (t === 'sem glúten' || t === 'vegetariana') ? 0.5 : 2;
        }
        if (x.nivel === r.nivel) pontos += 0.5;
        return { receita: x, pontos, desempate: hashTexto(r.id + ':' + x.id) };
      })
      .sort((a, b) => (b.pontos - a.pontos) || (a.desempate - b.desempate))
      .slice(0, quantas)
      .map((item) => item.receita);
  };

  /* ---------- cartão de receita (lista, destaques e assistente) ---------- */

  const cartaoReceita = (receita, indice, tituloTag = 'h3', favs = null) => {
    const cat = categoria(receita);
    const ehFav = favs ? favs.has(receita.id) : false;
    return el('a', { classe: 'cartao', href: paginaReceita(receita) },
      el('img', { classe: 'icone-batata' + (FOTOS[receita.id] ? ' foto-realista' : ''), src: FOTOS[receita.id]?.src || ILUSTRACOES_NOVAS[receita.id]?.src || cat.icone, alt: FOTOS[receita.id]?.alt || ILUSTRACOES_NOVAS[receita.id]?.alt || 'Ilustração da categoria ' + cat.nome, width: 600, height: 450, loading: 'lazy' }),
      el(tituloTag, { texto: receita.titulo }),
      el('p', { texto: receita.resumo }),
      el('div', { classe: 'etiquetas' },
        ehFav ? el('span', { classe: 'etiqueta favorita', texto: '★ Favorita' }) : null,
        el('span', { classe: 'etiqueta ' + receita.nivel, texto: NIVEIS[receita.nivel] }),
        el('span', { classe: 'etiqueta', texto: formatarTempo(receita.tempo) }),
        el('span', { classe: 'etiqueta', texto: cat.nome })
      )
    );
  };

  /* ---------- página inicial: destaques ---------- */

  const montarDestaques = () => {
    const favs = lerFavoritas();
    for (const alvo of document.querySelectorAll('[data-destaques]')) {
      const ids = alvo.getAttribute('data-destaques').split(',').map((s) => s.trim());
      alvo.replaceChildren(...ids.map((id) => porId.get(id)).filter(Boolean).map((r) => cartaoReceita(r, 0, 'h3', favs)));
    }
    for (const alvo of document.querySelectorAll('[data-total-receitas]')) {
      alvo.textContent = String(RECEITAS.length);
    }
  };

  /* ---------- página inicial: receitas e curiosidade do dia ---------- */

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
    const favs = lerFavoritas();

    const alvoReceitas = document.querySelector('[data-receitas-do-dia]');
    if (alvoReceitas && RECEITAS.length) {
      const quantas = Math.min(Number(alvoReceitas.getAttribute('data-receitas-do-dia')) || 3, RECEITAS.length);
      const ordem = embaralhar(RECEITAS.map((r) => r.id).sort(), 2026);
      const escolhidas = [];
      for (let i = 0; i < quantas; i++) escolhidas.push(porId.get(ordem[(dia * quantas + i) % ordem.length]));
      alvoReceitas.replaceChildren(...escolhidas.map((r) => cartaoReceita(r, 0, 'h3', favs)));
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

  /* ---------- lista com filtros, atalhos rápidos e sorteio ---------- */

  const CHIPS_VALIDOS = new Set(['favoritas', 'vegana', 'vegetariana', 'sem-gluten', 'forno', 'air-fryer']);

  const combinaChip = (receita, tagsNorm, chip, favs) => {
    switch (chip) {
      case 'favoritas': return favs.has(receita.id);
      case 'vegana': return tagsNorm.has('vegana');
      case 'vegetariana': return tagsNorm.has('vegetariana') || tagsNorm.has('vegana');
      case 'sem-gluten': return tagsNorm.has('sem gluten');
      case 'forno': return tagsNorm.has('forno');
      case 'air-fryer': return tagsNorm.has('air fryer');
      default: return true;
    }
  };

  const montarLista = () => {
    const lista = document.getElementById('lista-receitas');
    if (!lista) return;

    const busca = document.getElementById('busca');
    const fNivel = document.getElementById('filtro-nivel');
    const fCategoria = document.getElementById('filtro-categoria');
    const fTempo = document.getElementById('filtro-tempo');
    const contagem = document.getElementById('contagem');
    const bLimpar = document.getElementById('limpar-filtros');
    const bSurpreenda = document.getElementById('botao-surpreenda');
    const botoesChip = Array.from(document.querySelectorAll('[data-chip]'));

    for (const [chave, cat] of Object.entries(GRUPOS)) {
      fCategoria.append(el('option', { value: chave, texto: cat.nome }));
    }

    const selecionar = (campo, valor) => {
      if (valor && Array.from(campo.options).some((o) => o.value === valor)) campo.value = valor;
    };
    const params = new URLSearchParams(location.search);
    busca.value = params.get('q') || '';
    selecionar(fNivel, params.get('nivel'));
    let categoriaLegada = CATEGORIAS[params.get('categoria')] ? params.get('categoria') : '';
    selecionar(fCategoria, categoriaLegada ? grupoDaCategoria(categoriaLegada) : params.get('categoria'));
    selecionar(fTempo, params.get('tempo'));

    const chipsAtivos = new Set(
      (params.get('filtro') || '')
        .split(',')
        .map((s) => s.trim())
        .filter((s) => CHIPS_VALIDOS.has(s))
    );

    const indice = RECEITAS.map((r) => {
      const tags = r.tags || [];
      const tagsNorm = new Set(tags.map(normalizar));
      const extras = tagsNorm.has('vegana') && !tagsNorm.has('vegetariana') ? ['vegetariana'] : [];
      return {
        receita: r,
        tagsNorm,
        texto: normalizar([r.titulo, r.resumo, r.batata, ...tags, ...extras, ...listaIngredientes(r)].join(' '))
      };
    });

    let ultimoResultado = RECEITAS.slice();

    const sincronizarChips = (favs) => {
      for (const b of botoesChip) {
        const chave = b.getAttribute('data-chip');
        const ativo = chipsAtivos.has(chave);
        b.setAttribute('aria-pressed', String(ativo));
        if (chave === 'favoritas') {
          b.textContent = favs.size ? '★ Favoritas (' + favs.size + ')' : '☆ Favoritas';
        }
      }
    };

    const atualizar = () => {
      const favs = lerFavoritas();
      sincronizarChips(favs);

      const termos = normalizar(busca.value).split(/\s+/).filter(Boolean);
      const nivel = fNivel.value;
      const cat = fCategoria.value;
      const tempoMax = Number(fTempo.value) || Infinity;

      const resultado = indice
        .filter(({ receita, tagsNorm, texto }) =>
          (!nivel || receita.nivel === nivel) &&
          (!cat || (categoriaLegada ? receita.categoria === categoriaLegada : GRUPOS[cat]?.categorias.includes(receita.categoria))) &&
          receita.tempo <= tempoMax &&
          Array.from(chipsAtivos).every((c) => combinaChip(receita, tagsNorm, c, favs)) &&
          termos.every((t) => texto.includes(t)))
        .map(({ receita }) => receita)
        .sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));

      ultimoResultado = resultado;

      if (resultado.length) {
        lista.replaceChildren(...resultado.map((r) => cartaoReceita(r, 0, 'h2', favs)));
      } else if (chipsAtivos.has('favoritas') && !favs.size) {
        lista.replaceChildren(el('p', { classe: 'vazio', texto: 'Você ainda não salvou receitas favoritas. Abra qualquer receita e toque em “☆ Favoritar” para guardá-la neste aparelho.' }));
      } else {
        lista.replaceChildren(el('p', { classe: 'vazio', texto: 'Nenhuma receita com esses filtros. Tente tirar um filtro ou buscar por outra palavra.' }));
      }

      contagem.textContent = resultado.length === 1
        ? '1 receita encontrada'
        : resultado.length + ' receitas encontradas';

      const temFiltro = Boolean(busca.value.trim() || nivel || cat || fTempo.value || chipsAtivos.size);
      if (bLimpar) bLimpar.hidden = !temFiltro;

      const novos = new URLSearchParams();
      if (busca.value.trim()) novos.set('q', busca.value.trim());
      if (nivel) novos.set('nivel', nivel);
      if (cat) novos.set('categoria', categoriaLegada || cat);
      if (fTempo.value) novos.set('tempo', fTempo.value);
      if (chipsAtivos.size) novos.set('filtro', Array.from(chipsAtivos).join(','));
      const consulta = novos.toString();
      if (location.protocol !== 'file:') {
        history.replaceState(null, '', consulta ? '?' + consulta : location.pathname);
      }
    };

    for (const b of botoesChip) {
      b.addEventListener('click', () => {
        const chave = b.getAttribute('data-chip');
        if (chipsAtivos.has(chave)) chipsAtivos.delete(chave);
        else chipsAtivos.add(chave);
        atualizar();
      });
    }

    if (bLimpar) {
      bLimpar.addEventListener('click', () => {
        busca.value = '';
        fNivel.value = '';
        fCategoria.value = '';
        fTempo.value = '';
        categoriaLegada = '';
        chipsAtivos.clear();
        atualizar();
        busca.focus();
      });
    }

    if (bSurpreenda) {
      bSurpreenda.addEventListener('click', () => {
        const base = ultimoResultado.length ? ultimoResultado : RECEITAS;
        if (!base.length) return;
        const escolhida = base[Math.floor(Math.random() * base.length)];
        location.href = paginaReceita(escolhida);
      });
    }

    busca.addEventListener('input', atualizar);
    for (const campo of [fNivel, fTempo]) campo.addEventListener('change', atualizar);
    fCategoria.addEventListener('change', () => { categoriaLegada = ''; atualizar(); });
    atualizar();
  };

  /* ---------- assistente do Atlas ("Qual batata e qual receita?") ---------- */

  const montarAssistente = () => {
    const caixa = document.getElementById('assistente-receitas');
    if (!caixa || !RECEITAS.length) return;

    const selBatata = document.getElementById('ass-batata');
    const selMetodo = document.getElementById('ass-metodo');
    const selTempo = document.getElementById('ass-tempo');
    const grade = document.getElementById('ass-resultado');
    const resumo = document.getElementById('ass-resumo');
    const linkMais = document.getElementById('ass-ver-todas');
    if (!selBatata || !selMetodo || !selTempo || !grade || !resumo) return;

    const combinaBatata = (r, tipo) => {
      if (!tipo) return true;
      const b = normalizar(r.batata);
      if (tipo === 'farinhenta') return b.includes('farinhenta') || b.includes('qualquer') || b.includes('pure');
      if (tipo === 'cerosa') return b.includes('cerosa') || b.includes('firme') || b.includes('mantem o formato') || b.includes('qualquer');
      if (tipo === 'pequena') return b.includes('pequena') || b.includes('bolinha') || b.includes('qualquer');
      return true;
    };

    const combinaMetodo = (r, metodo) => {
      if (!metodo) return true;
      const tags = new Set((r.tags || []).map(normalizar));
      if (metodo === 'forno') return tags.has('forno');
      if (metodo === 'frigideira') return tags.has('frigideira');
      if (metodo === 'air-fryer') return tags.has('air fryer');
      if (metodo === 'fritura') return tags.has('fritura') || r.categoria === 'fritas';
      if (metodo === 'panela') return r.categoria === 'basicos' || r.categoria === 'sopas' || r.categoria === 'pures' || r.categoria === 'saladas' || tags.has('panela') || tags.has('cozida');
      return true;
    };

    const atualizarAssistente = () => {
      const favs = lerFavoritas();
      const tipo = selBatata.value;
      const metodo = selMetodo.value;
      const tempoMax = Number(selTempo.value) || Infinity;

      const achadas = RECEITAS
        .filter((r) => combinaBatata(r, tipo) && combinaMetodo(r, metodo) && r.tempo <= tempoMax)
        .sort((a, b) => a.tempo - b.tempo || a.titulo.localeCompare(b.titulo, 'pt-BR'));

      if (achadas.length) {
        grade.replaceChildren(...achadas.slice(0, 6).map((r) => cartaoReceita(r, 0, 'h3', favs)));
        resumo.textContent = achadas.length <= 6
          ? achadas.length + (achadas.length === 1 ? ' receita combina com a sua escolha:' : ' receitas combinam com a sua escolha:')
          : 'Mostrando 6 das ' + achadas.length + ' receitas que combinam com a sua escolha (ordenadas pelas mais rápidas):';
      } else {
        grade.replaceChildren(el('p', { classe: 'vazio', texto: 'Nenhuma receita exata para essa combinação. Experimente liberar o tempo ou o modo de preparo.' }));
        resumo.textContent = '0 receitas nessa combinação';
      }

      if (linkMais) {
        const p = new URLSearchParams();
        if (metodo === 'forno' || metodo === 'air-fryer') p.set('filtro', metodo);
        else if (metodo === 'frigideira') p.set('q', 'frigideira');
        else if (metodo === 'fritura') p.set('q', 'fritura');
        if (selTempo.value) p.set('tempo', selTempo.value);
        const q = p.toString();
        linkMais.setAttribute('href', 'receitas.html' + (q ? '?' + q : ''));
      }
    };

    for (const c of [selBatata, selMetodo, selTempo]) c.addEventListener('change', atualizarAssistente);
    atualizarAssistente();
  };

  /* ---------- página de uma receita ---------- */

  const SITE = 'https://sobatatas.com.br/';
  const enderecoReceita = (r) => SITE + paginaReceita(r);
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
    ...(r.tempoEspera
      ? { prepTime: 'PT' + r.tempo + 'M', totalTime: 'PT' + (r.tempo + r.tempoEspera) + 'M' }
      : (r.espera ? {} : { totalTime: 'PT' + r.tempo + 'M' })),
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

    const marcadas = lerMarcacoes(r.id);
    const spansIngredientes = [];

    const criarItemMarcavel = (textoOriginal, prefixo, i, escalavel = false, segundosTimer = 0) => {
      const chave = prefixo + '-' + i;
      const caixaCheck = el('input', { type: 'checkbox', id: chave });
      if (marcadas.has(chave)) caixaCheck.checked = true;
      caixaCheck.addEventListener('change', () => {
        if (caixaCheck.checked) marcadas.add(chave);
        else marcadas.delete(chave);
        salvarMarcacoes(r.id, marcadas);
      });
      const spanTexto = el('span', { texto: textoOriginal });
      if (escalavel) spansIngredientes.push({ no: spanTexto, original: textoOriginal });
      const li = el('li', prefixo === 'passo' ? { id: chave + '-item' } : null,
        el('label', { classe: 'marcavel', for: chave }, caixaCheck, spanTexto)
      );
      if (prefixo === 'passo') li.id = 'passo-' + i;
      if (segundosTimer > 0) li.append(criarBlocoTimer(segundosTimer, i));
      return li;
    };

    // Controle de escala de porções
    const valorRendimento = el('strong', { texto: r.rende });
    const botoesEscala = [];
    const aplicarEscala = (fator) => {
      for (const item of spansIngredientes) {
        item.no.textContent = escalarTexto(item.original, fator);
      }
      valorRendimento.textContent = escalarTexto(r.rende, fator);
      for (const b of botoesEscala) {
        b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-fator')) === fator));
      }
    };
    const seletorPorcoes = el('div', { classe: 'escala-porcoes nao-imprimir', role: 'group', 'aria-label': 'Ajustar porções da receita' },
      el('span', { classe: 'rotulo-escala', texto: 'Quantidade:' })
    );
    for (const [fator, rotulo] of [[0.5, '½×'], [1, '1×'], [2, '2×']]) {
      const b = el('button', {
        type: 'button',
        classe: 'botao-escala',
        'data-fator': String(fator),
        'aria-pressed': String(fator === 1),
        texto: rotulo
      });
      b.addEventListener('click', () => aplicarEscala(fator));
      botoesEscala.push(b);
      seletorPorcoes.append(b);
    }

    // Ingredientes
    const blocoIngredientes = el('section', { classe: 'ingredientes', 'aria-labelledby': 't-ingredientes' },
      el('h2', { id: 't-ingredientes', texto: 'Ingredientes' }),
      seletorPorcoes
    );
    let contador = 0;
    let listaSolta = null;
    for (const item of r.ingredientes) {
      if (typeof item === 'string') {
        if (!listaSolta) { listaSolta = el('ul'); blocoIngredientes.append(listaSolta); }
        listaSolta.append(criarItemMarcavel(item, 'ing', contador++, true));
      } else {
        listaSolta = null;
        blocoIngredientes.append(
          el('h3', { texto: item.grupo }),
          el('ul', null, ...item.itens.map((t) => criarItemMarcavel(t, 'ing', contador++, true)))
        );
      }
    }

    // Preparo
    const blocoPreparo = el('section', { 'aria-labelledby': 't-preparo' },
      el('h2', { id: 't-preparo', texto: 'Modo de preparo' }),
      el('ol', { classe: 'passos' }, ...r.preparo.map((p, i) => criarItemMarcavel(p, 'passo', i, false, extrairSegundosPasso(p))))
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

    if (ILUSTRACOES_NOVAS[r.id]) {
      const fonte = ILUSTRACOES_NOVAS[r.id];
      blocoPreparo.append(el('section', { classe: 'fontes', 'aria-labelledby': 't-fontes-nova' },
        el('h3', { id: 't-fontes-nova', texto: 'Referências e segurança' }),
        el('p', null, 'Conceito culinário: ', el('a', { href: fonte.referencia, rel: 'noopener', texto: fonte.instituicao + ' — referência culinária' }), '. Formulação e redação próprias; não reproduzem as instruções da fonte.'),
        el('p', null, 'Cuidados de cocção: ', el('a', { href: 'https://www.fao.org/4/a0740e/a0740e02.pdf#page=29', rel: 'noopener', texto: 'FAO — higiene no preparo' }), '. O alvo de 75 °C é uma escolha conservadora desta edição, adaptada de orientação para alimentação coletiva; não uma certificação da receita.'),
        el('p', null, 'Conservação: ', el('a', { href: 'https://www.fao.org/americas/news/news-detail/cinco-consejos-celebraciones/en', rel: 'noopener', texto: 'FAO — cuidados domésticos' }), '; reaquecimento: ', el('a', { href: 'https://www.fao.org/input/download/standards/25/CXP_039e.pdf', rel: 'noopener', texto: 'Codex CXC 39, seção 7.10' }), '.')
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

    // Ações: favoritar, imprimir, limpar marcações, manter tela ligada
    const acoes = el('div', { classe: 'acoes-receita' });

    const ehFavInicial = lerFavoritas().has(r.id);
    const bFavorita = el('button', {
      type: 'button',
      classe: 'botao secundario botao-favorita',
      'aria-pressed': String(ehFavInicial),
      texto: ehFavInicial ? '★ Favorita' : '☆ Favoritar'
    });
    bFavorita.addEventListener('click', () => {
      const ativa = alternarFavorita(r.id);
      bFavorita.setAttribute('aria-pressed', String(ativa));
      bFavorita.textContent = ativa ? '★ Favorita' : '☆ Favoritar';
    });

    const bImprimir = el('button', { type: 'button', texto: 'Imprimir' });
    bImprimir.addEventListener('click', () => window.print());

    const bLimpar = el('button', { type: 'button', classe: 'botao secundario', texto: 'Desmarcar tudo' });
    bLimpar.addEventListener('click', () => {
      for (const c of alvo.querySelectorAll('input[type="checkbox"]')) c.checked = false;
      marcadas.clear();
      salvarMarcacoes(r.id, marcadas);
    });
    acoes.append(bFavorita, bImprimir, bLimpar);

    if (typeof navigator !== 'undefined' && 'wakeLock' in navigator) {
      let trava = null;
      let desejada = false;
      const bTela = el('button', { type: 'button', classe: 'botao secundario', 'aria-pressed': 'false', texto: 'Manter tela ligada' });
      const sincronizarTela = () => {
        const ativa = Boolean(trava);
        bTela.setAttribute('aria-pressed', String(ativa));
        bTela.textContent = ativa ? 'Tela ficará ligada ✓' : 'Manter tela ligada';
      };
      const pedirTrava = async () => {
        try {
          trava = await navigator.wakeLock.request('screen');
          trava.addEventListener('release', () => {
            trava = null;
            sincronizarTela();
          });
          sincronizarTela();
        } catch (erro) {
          desejada = false;
          bTela.textContent = 'Não foi possível manter a tela ligada';
        }
      };
      bTela.addEventListener('click', async () => {
        if (trava) {
          desejada = false;
          await trava.release();
          trava = null;
          sincronizarTela();
        } else {
          desejada = true;
          await pedirTrava();
        }
      });
      document.addEventListener('visibilitychange', () => {
        if (desejada && !trava && document.visibilityState === 'visible') pedirTrava();
      });
      acoes.append(bTela);
    }

    const favsAtuais = lerFavoritas();
    const relacionadas = receitasRelacionadas(r, 3);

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
        el('li', null, el('span', { texto: 'Rendimento estimado' }), valorRendimento),
        el('li', null, el('span', { texto: 'Dificuldade' }), el('strong', { texto: DIFICULDADES[r.dificuldade] })),
        el('li', null, el('span', { texto: 'Batata ideal' }), el('strong', { texto: r.batata }))
      ),
      acoes,
      el('div', { classe: 'receita-corpo' }, blocoIngredientes, blocoPreparo),
      ...(relacionadas.length
        ? [el('section', { classe: 'nao-imprimir', 'aria-labelledby': 't-rel' },
            el('h2', { id: 't-rel', texto: 'Mais batatas parecidas' }),
            el('div', { classe: 'grade' }, ...relacionadas.map((rel) => cartaoReceita(rel, 0, 'h3', favsAtuais))))]
        : [])
    );

    if (!document.querySelector('script[type="application/ld+json"]')) {
      const ld = el('script', { type: 'application/ld+json' });
      ld.textContent = JSON.stringify(dadosEstruturados(r));
      document.head.append(ld);
    }
  };

  // Usado por ferramentas/gerar-receitas.mjs para que as páginas estáticas saiam dos mesmos dados.
  window.SO_BATATAS = {
    receitas: RECEITAS,
    relacionadas: receitasRelacionadas,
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
  montarAssistente();
  montarReceita();
})();
