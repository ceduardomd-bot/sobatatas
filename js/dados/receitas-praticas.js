/* Só Batatas — receitas PRÁTICAS
   Formato de cada receita (ver README.md, seção "Como adicionar receitas"):
   id, titulo, resumo, nivel ('pratica' | 'complexa'), dificuldade (1 a 3),
   categoria (chave de CATEGORIAS em js/receitas-app.js), tempo (minutos, sem descansos longos),
   espera (texto opcional com descansos), rende, batata, origem (opcional), tags,
   ingredientes (strings ou { grupo, itens }), preparo, dicas (opcional), ciencia (opcional).
   Textos originais do projeto. */
'use strict';
window.RECEITAS = window.RECEITAS || [];

window.RECEITAS.push(
  {
    id: 'batata-cozida-perfeita',
    titulo: 'Batata cozida perfeita',
    resumo: 'A base de tudo: macia por inteiro, sem desmanchar por fora e sem ficar crua no meio.',
    nivel: 'pratica', dificuldade: 1, categoria: 'basicos', tempo: 40,
    rende: '4 porções', batata: 'Qualquer (cerosa para saladas)',
    tags: ['básico', 'cozida', 'sem glúten', 'vegana'],
    ingredientes: [
      '1 kg de batatas',
      'Água fria suficiente para cobrir com 2 cm de folga',
      '2 colheres (chá) de sal para cada litro de água (cerca de 10 g/L)'
    ],
    preparo: [
      'Lave bem as batatas. Para preservar sabor e nutrientes, cozinhe com casca; descasque depois, se quiser.',
      'Se for cortar, faça pedaços do mesmo tamanho (cerca de 4 cm). Batatas pequenas podem ir inteiras.',
      'Coloque as batatas na panela e cubra com água fria. Junte o sal.',
      'Leve ao fogo alto até ferver e baixe para uma fervura suave, só com borbulhas pequenas.',
      'Cozinhe de 12 a 20 minutos (pedaços) ou de 20 a 30 minutos (inteiras médias), até a ponta de uma faca entrar sem resistência.',
      'Escorra e deixe as batatas 2 a 3 minutos na panela destampada, em fogo desligado, para o excesso de umidade evaporar.'
    ],
    dicas: [
      'Fervura violenta bate as batatas umas nas outras e desmancha a parte de fora antes de o centro cozinhar.',
      'Para salada, tire do fogo quando a faca entrar com uma leve resistência: elas terminam de cozinhar no próprio calor.',
      'Corte fora brotos e partes verdes com folga antes de cozinhar. Batata muito verde, ou que amarga na boca, vai para o lixo: o cozimento não elimina a solanina.'
    ],
    ciencia: 'Começando na água fria, o calor chega ao centro aos poucos, junto com a parte de fora. Na água já fervendo, a superfície cozinha demais (e se desfaz) enquanto o miolo ainda está duro.'
  },
  {
    id: 'pure-classico',
    titulo: 'Purê de batata clássico',
    resumo: 'Cremoso, amanteigado e sem grude: o purê de domingo, feito do jeito certo.',
    nivel: 'pratica', dificuldade: 1, categoria: 'pures', tempo: 45,
    rende: '4 porções', batata: 'Farinhenta (ex.: Asterix)',
    tags: ['purê', 'acompanhamento', 'sem glúten', 'vegetariana'],
    ingredientes: [
      '1 kg de batatas farinhentas',
      '100 g de manteiga em cubos',
      '150 a 200 ml de leite integral quente',
      'Sal a gosto',
      'Noz-moscada ralada na hora (opcional)',
      'Pimenta-do-reino branca (opcional)'
    ],
    preparo: [
      'Descasque e corte as batatas em pedaços iguais. Cozinhe partindo de água fria com sal até ficarem bem macias (15 a 20 minutos depois de ferver).',
      'Escorra e devolva à panela por 1 a 2 minutos em fogo baixo, mexendo, para secar.',
      'Passe as batatas ainda quentes pelo espremedor.',
      'Incorpore a manteiga com uma espátula até derreter por completo.',
      'Acrescente o leite quente aos poucos, mexendo, até chegar à cremosidade desejada.',
      'Acerte o sal e finalize com noz-moscada e pimenta, se quiser. Sirva quente.'
    ],
    dicas: [
      'Leite frio esfria e endurece o purê; aqueça antes.',
      'Para um purê mais liso, passe pelo espremedor e depois por uma peneira.',
      'Para versão vegana, use azeite e bebida vegetal sem açúcar.'
    ],
    ciencia: 'Liquidificador e mixer rompem as células da batata e liberam o amido gelatinizado, deixando o purê elástico como cola. O espremedor separa as células sem rasgá-las.'
  },
  {
    id: 'batata-assada-alecrim',
    titulo: 'Batata assada com alho e alecrim',
    resumo: 'Por fora dourada e crocante, por dentro macia. O acompanhamento que combina com tudo.',
    nivel: 'pratica', dificuldade: 1, categoria: 'assadas', tempo: 60,
    rende: '4 porções', batata: 'Farinhenta ou intermediária',
    tags: ['forno', 'acompanhamento', 'sem glúten', 'vegana'],
    ingredientes: [
      '1 kg de batatas em gomos ou cubos grandes',
      '3 colheres (sopa) de azeite',
      '4 dentes de alho com casca, levemente amassados',
      '2 ramos de alecrim fresco',
      'Sal grosso e pimenta-do-reino a gosto'
    ],
    preparo: [
      'Preaqueça o forno a 220 °C com a assadeira dentro.',
      'Opcional, para mais crocância: cozinhe os pedaços por 8 minutos em água fervente com sal, escorra e chacoalhe na panela para arranhar a superfície.',
      'Misture as batatas com azeite, sal, pimenta e os dentes de alho.',
      'Espalhe na assadeira quente em uma única camada, sem amontoar.',
      'Asse por 20 minutos, vire os pedaços, junte o alecrim e asse mais 20 a 25 minutos, até dourar, sem deixar escurecer.',
      'Esprema o alho assado sobre as batatas na hora de servir.'
    ],
    dicas: [
      'Batata amontoada cozinha no vapor e não doura. Se precisar, use duas assadeiras.',
      'Alecrim fresco queima se for ao forno desde o início; por isso entra na metade.'
    ]
  },
  {
    id: 'batata-smash',
    titulo: 'Batata smash (amassada e assada)',
    resumo: 'Batatinhas cozidas, esmagadas e assadas até as bordas virarem renda crocante.',
    nivel: 'pratica', dificuldade: 1, categoria: 'assadas', tempo: 65,
    rende: '4 porções', batata: 'Pequenas (batata-bolinha), de preferência cerosas',
    tags: ['forno', 'petisco', 'sem glúten', 'vegetariana'],
    ingredientes: [
      '800 g de batatas pequenas com casca',
      '4 colheres (sopa) de azeite',
      '2 dentes de alho bem picados',
      '2 colheres (sopa) de salsinha picada',
      'Sal e pimenta-do-reino a gosto',
      '30 g de parmesão ralado (opcional)'
    ],
    preparo: [
      'Cozinhe as batatas inteiras em água com sal, partindo da água fria, até ficarem macias (15 a 20 minutos).',
      'Escorra e deixe secar por 5 minutos. Preaqueça o forno a 230 °C.',
      'Unte uma assadeira com metade do azeite e distribua as batatas com espaço entre elas.',
      'Com o fundo de um copo, amasse cada batata até ficar com cerca de 1,5 cm de altura.',
      'Regue com o restante do azeite, tempere com sal e pimenta e asse por 25 a 30 minutos, até as bordas ficarem bem douradas.',
      'Misture o alho e a salsinha com um fio de azeite e espalhe por cima ao tirar do forno. Se usar parmesão, polvilhe nos últimos 5 minutos de forno.'
    ]
  },
  {
    id: 'batata-frita-caseira',
    titulo: 'Batata frita caseira (fritura dupla)',
    resumo: 'O método de duas temperaturas que entrega batata frita sequinha, dourada e macia por dentro.',
    nivel: 'pratica', dificuldade: 2, categoria: 'fritas', tempo: 60, espera: '15 min entre as duas frituras (mais 30 min se deixar de molho)',
    rende: '4 porções', batata: 'Farinhenta (ex.: Asterix, Bintje)',
    tags: ['fritura', 'petisco', 'sem glúten', 'vegana'],
    ingredientes: [
      '1 kg de batatas farinhentas',
      'Óleo para fritar (girassol, canola ou amendoim), cerca de 1,5 L',
      'Sal fino a gosto'
    ],
    preparo: [
      'Descasque e corte as batatas em palitos de cerca de 1 cm de espessura.',
      'Lave os palitos em água fria até a água sair limpa. Se tiver tempo, deixe de molho por 30 minutos.',
      'Seque muito bem com um pano limpo. Água no óleo quente espirra e impede a crocância.',
      'Primeira fritura: aqueça o óleo a 150–160 °C e frite em porções pequenas por 5 a 7 minutos, sem deixar dourar, até ficarem macias. Escorra.',
      'Deixe os palitos esfriarem por pelo menos 15 minutos (podem ficar até algumas horas na geladeira).',
      'Segunda fritura: aqueça o óleo a 175–180 °C e frite por 2 a 4 minutos, até dourar.',
      'Escorra sobre uma grade ou papel absorvente e salgue na hora.'
    ],
    dicas: [
      'Use panela funda e não encha mais de 1/3 com óleo.',
      'Nunca jogue água em óleo pegando fogo: desligue o fogo e abafe com uma tampa.',
      'Sem termômetro: na primeira fritura o óleo borbulha suave em volta do palito; na segunda, borbulha forte na hora.',
      'Frite até ficar dourado-claro, não marrom (ver "acrilamida" na página Ciência).'
    ],
    ciencia: 'A primeira fritura, mais fria, cozinha o interior e gelatiniza o amido da superfície. No descanso, essa camada firma. A segunda, mais quente, desidrata rápido a camada e a transforma em crosta crocante, enquanto o miolo segue macio. Boa parte do óleo entra quando a batata esfria fora da panela, por isso escorrer bem logo ao tirar faz diferença.'
  },
  {
    id: 'batata-air-fryer',
    titulo: 'Batata frita na air fryer',
    resumo: 'Crocante com uma colher de óleo. Com um truque opcional para ficar ainda melhor.',
    nivel: 'pratica', dificuldade: 1, categoria: 'fritas', tempo: 35,
    rende: '2 porções', batata: 'Farinhenta',
    tags: ['air fryer', 'rápida', 'sem glúten', 'vegana'],
    ingredientes: [
      '500 g de batatas em palitos de 1 cm',
      '1 colher (sopa) de óleo ou azeite',
      'Sal a gosto',
      'Páprica ou alho em pó (opcional)',
      '1 colher (sopa) de vinagre (opcional, para o pré-cozimento)'
    ],
    preparo: [
      'Lave os palitos em água fria e seque muito bem.',
      'Opcional: cozinhe por 4 minutos em água fervente com 1 colher (sopa) de vinagre, escorra e seque. Isso deixa o interior cremoso e o exterior mais firme.',
      'Envolva os palitos no óleo.',
      'Preaqueça a air fryer a 200 °C.',
      'Asse por 18 a 25 minutos, chacoalhando o cesto a cada 6 a 8 minutos, sem lotar o cesto, até dourar sem escurecer.',
      'Tempere com sal (e páprica ou alho em pó, se usar) assim que sair.'
    ],
    dicas: ['Faça em levas. Cesto cheio demais produz batata cozida no vapor, não frita.']
  },
  {
    id: 'batata-saute',
    titulo: 'Batata sauté na manteiga',
    resumo: 'Pré-cozida e dourada na frigideira com manteiga e salsinha. Rápida e elegante.',
    nivel: 'pratica', dificuldade: 1, categoria: 'assadas', tempo: 35,
    rende: '4 porções', batata: 'Cerosa (ex.: Ágata, Monalisa)',
    tags: ['frigideira', 'acompanhamento', 'sem glúten', 'vegetariana'],
    ingredientes: [
      '800 g de batatas em cubos ou rodelas grossas',
      '2 colheres (sopa) de manteiga',
      '1 colher (sopa) de azeite',
      '2 colheres (sopa) de salsinha picada',
      'Sal e pimenta-do-reino a gosto'
    ],
    preparo: [
      'Cozinhe as batatas em água com sal até quase macias (6 a 8 minutos depois de ferver). Escorra e seque bem.',
      'Aqueça a manteiga com o azeite em uma frigideira grande, em fogo médio-alto.',
      'Junte as batatas em uma camada e deixe dourar sem mexer por 3 a 4 minutos.',
      'Vire e doure os outros lados, no total de 8 a 10 minutos.',
      'Tempere com sal, pimenta e salsinha e sirva.'
    ],
    dicas: ['O azeite não impede a manteiga de queimar: quem queima são os sólidos do leite, na mesma temperatura. Use fogo médio-alto, não alto. Para fogo mais forte, troque a manteiga por manteiga clarificada (ghee).']
  },
  {
    id: 'salada-batata-maionese',
    titulo: 'Salada de batata com maionese',
    resumo: 'A clássica das festas brasileiras, com batata no ponto certo e tempero que penetra.',
    nivel: 'pratica', dificuldade: 1, categoria: 'saladas', tempo: 45, espera: '30 a 40 min para esfriar e 1 h na geladeira',
    rende: '6 porções', batata: 'Cerosa (ex.: Ágata)',
    tags: ['salada', 'festa', 'sem glúten', 'vegetariana'],
    ingredientes: [
      '1 kg de batatas em cubos de 2 cm',
      '2 cenouras em cubos pequenos',
      '1 xícara de ervilhas frescas ou congeladas',
      '3 ovos cozidos picados',
      '1/2 cebola roxa bem picada',
      '1 xícara (cerca de 200 g) de maionese',
      '1 colher (sopa) de vinagre para a água do cozimento',
      '1 colher (sopa) de vinagre ou suco de limão para temperar',
      '2 colheres (sopa) de salsinha ou cebolinha',
      'Sal e pimenta-do-reino a gosto',
      '1 maçã verde em cubos (opcional)'
    ],
    preparo: [
      'Cozinhe batatas e cenouras em água fria com sal e 1 colher (sopa) de vinagre até ficarem macias, mas firmes (10 a 12 minutos depois de ferver). Nos últimos 2 minutos, junte as ervilhas.',
      'Escorra e, ainda mornas, tempere com o vinagre (ou limão) e um pouco de sal.',
      'Espalhe em uma assadeira para esfriar mais rápido e leve à geladeira assim que estiver fria (no máximo 2 horas fora dela).',
      'Misture a maionese, a cebola, os ovos, as ervas e a maçã, se usar.',
      'Acerte o sal e a pimenta e leve à geladeira por 1 hora antes de servir.'
    ],
    dicas: [
      'Mantenha refrigerada e não deixe fora da geladeira por mais de 2 horas (1 hora em dias muito quentes).',
      'Maionese caseira com ovo cru aumenta o risco de salmonela; prefira maionese industrializada (feita com ovo pasteurizado) para crianças, gestantes, idosos e pessoas com imunidade baixa.'
    ],
    ciencia: 'O vinagre na água de cozimento ajuda a pectina das paredes celulares a resistir, e os cubos não se desmancham. Batata morna absorve tempero melhor do que fria.'
  },
  {
    id: 'batata-palha-caseira',
    titulo: 'Batata palha caseira',
    resumo: 'Fininha, crocante e sem gosto de pacote. Dura dias em pote fechado.',
    nivel: 'pratica', dificuldade: 2, categoria: 'fritas', tempo: 45,
    rende: '4 xícaras', batata: 'Farinhenta',
    tags: ['fritura', 'estrogonofe', 'sem glúten', 'vegana'],
    ingredientes: [
      '500 g de batatas',
      'Óleo para fritar',
      'Sal fino a gosto'
    ],
    preparo: [
      'Descasque e rale as batatas no ralo grosso ou corte em tiras bem finas no fatiador (mandolina) com lâmina de juliana.',
      'Lave em várias águas até a água sair limpa.',
      'Seque com extremo cuidado: centrífuga de salada e depois um pano limpo.',
      'Aqueça o óleo a 170–175 °C e frite em pequenas porções, mexendo, por 2 a 4 minutos, até ficar dourado-claro (fios escuros amargam).',
      'Escorra sobre papel absorvente e salgue enquanto quente.',
      'Depois de fria, guarde em pote hermético por até 5 dias.'
    ],
    dicas: [
      'Use luvas de corte ou o protetor da mandolina: a lâmina é muito afiada.',
      'Porções pequenas mantêm a temperatura do óleo e evitam que os fios grudem.'
    ]
  },
  {
    id: 'batata-assada-recheada',
    titulo: 'Batata assada recheada',
    resumo: 'Batata grande assada inteira até a casca estalar, aberta e recheada. Refeição completa.',
    nivel: 'pratica', dificuldade: 1, categoria: 'principais', tempo: 90,
    rende: '4 porções', batata: 'Farinhenta, grande (cerca de 300 g)',
    tags: ['forno', 'prato único', 'sem glúten'],
    ingredientes: [
      { grupo: 'Batatas', itens: [
        '4 batatas grandes',
        '1 colher (sopa) de azeite',
        'Sal grosso'
      ] },
      { grupo: 'Recheio', itens: [
        '200 g de requeijão cremoso ou cream cheese',
        '150 g de bacon em cubos, frito (ou 2 xícaras de frango desfiado)',
        '100 g de muçarela ralada',
        '2 colheres (sopa) de manteiga',
        'Cebolinha picada'
      ] }
    ],
    preparo: [
      'Preaqueça o forno a 200 °C. Lave e seque bem as batatas.',
      'Fure cada batata algumas vezes com um garfo, esfregue azeite e sal grosso.',
      'Asse diretamente na grade do forno (com uma assadeira na grade de baixo) por 60 a 75 minutos, até a casca ficar firme e uma faca entrar sem resistência.',
      'Faça um corte em cruz no topo e aperte a base para abrir.',
      'Afofe o miolo com um garfo, junte manteiga, requeijão, bacon (ou frango) e cubra com muçarela.',
      'Volte ao forno por 5 a 8 minutos para gratinar. Finalize com cebolinha.'
    ],
    dicas: [
      'Não embrulhe em papel-alumínio se quiser casca crocante: o papel retém vapor.',
      'Atalho: micro-ondas em potência alta, cerca de 5 minutos por batata grande (4 batatas: 18 a 20 minutos, virando na metade), e depois 15 minutos no forno quente para firmar a casca.',
      'Sobras vão para a geladeira em até 2 horas, sem papel-alumínio. Batata assada esquecida morna e embrulhada já causou surto de botulismo.'
    ]
  },
  {
    id: 'batata-ao-murro',
    titulo: 'Batatas ao murro',
    resumo: 'Batatinhas assadas com casca, abertas com um “murro” e regadas com azeite e alho.',
    nivel: 'pratica', dificuldade: 1, categoria: 'assadas', tempo: 70,
    rende: '4 porções', batata: 'Pequenas ou médias, com casca', origem: 'Portugal',
    tags: ['forno', 'bacalhau', 'sem glúten', 'vegana'],
    ingredientes: [
      '1 kg de batatas pequenas com casca',
      'Sal grosso para forrar a assadeira',
      '1/2 xícara de azeite',
      '6 dentes de alho fatiados',
      '2 folhas de louro ou 1 ramo de alecrim'
    ],
    preparo: [
      'Preaqueça o forno a 200 °C. Lave bem as batatas e seque.',
      'Forre uma assadeira com uma camada de sal grosso e coloque as batatas por cima.',
      'Asse por 40 a 50 minutos, até ficarem macias.',
      'Com a mão protegida por um pano dobrado, dê um soco leve em cada batata para abri-la, sem esmagar.',
      'Aqueça o azeite com o alho e o louro (ou alecrim) em fogo baixo até o alho perfumar, sem dourar demais.',
      'Regue as batatas com esse azeite e volte ao forno por 10 minutos.'
    ],
    dicas: ['Em Portugal, é o par clássico do bacalhau assado e do polvo à lagareiro.']
  },
  {
    id: 'sopa-creme-batata-alho-poro',
    titulo: 'Creme de batata com alho-poró',
    resumo: 'Sopa aveludada e reconfortante. Fria, vira a clássica vichyssoise.',
    nivel: 'pratica', dificuldade: 1, categoria: 'sopas', tempo: 50,
    rende: '4 a 6 porções', batata: 'Farinhenta',
    tags: ['sopa', 'inverno', 'sem glúten', 'vegetariana'],
    ingredientes: [
      '3 colheres (sopa) de manteiga',
      '2 alhos-porós (parte branca e verde-clara) fatiados',
      '1 cebola picada',
      '2 dentes de alho',
      '800 g de batatas em cubos',
      '1,2 L de caldo de legumes (ou de frango, se não precisar ser vegetariana)',
      '200 ml de creme de leite ou leite',
      'Sal, pimenta-do-reino e noz-moscada a gosto',
      'Cebolinha e azeite para servir'
    ],
    preparo: [
      'Lave bem o alho-poró fatiado em uma tigela com água: terra costuma ficar entre as camadas.',
      'Derreta a manteiga e refogue alho-poró, cebola e alho em fogo baixo por 8 a 10 minutos, sem dourar.',
      'Junte as batatas e o caldo. Ferva em fogo brando por 20 minutos, até as batatas ficarem bem macias.',
      'Bata com mixer ou no liquidificador só até ficar liso. Cuidado com líquidos quentes no liquidificador: encha até a metade e segure a tampa com um pano.',
      'Volte ao fogo, junte o creme de leite e ajuste sal, pimenta e noz-moscada.',
      'Sirva com cebolinha e um fio de azeite.'
    ],
    dicas: [
      'Para a versão fria (vichyssoise), use creme de leite fresco, esfrie a panela rápido (dentro de uma bacia com água e gelo), gele por algumas horas e sirva com cebolinha.',
      'Bater demais deixa a sopa elástica. Pare assim que ficar lisa.'
    ]
  },
  {
    id: 'bolinho-batata-queijo',
    titulo: 'Bolinho de batata com queijo',
    resumo: 'Purê firme, recheio de queijo derretido e casquinha crocante. Frito ou na air fryer.',
    nivel: 'pratica', dificuldade: 2, categoria: 'petiscos', tempo: 60, espera: 'Cozinhar e esfriar as batatas antes (de preferência na véspera, guardadas na geladeira)',
    rende: 'cerca de 20 bolinhos', batata: 'Farinhenta',
    tags: ['salgado', 'festa', 'vegetariana', 'air fryer'],
    ingredientes: [
      { grupo: 'Massa', itens: [
        '500 g de batatas cozidas e espremidas, já frias',
        '1 ovo',
        'Cerca de 1/2 xícara de farinha de trigo (até dar liga)',
        '1 colher (sopa) de salsinha picada',
        'Sal e noz-moscada a gosto'
      ] },
      { grupo: 'Recheio e empanamento', itens: [
        '150 g de muçarela em cubinhos',
        '2 ovos batidos',
        'Farinha de rosca ou panko',
        'Óleo para fritar (ou spray de óleo para air fryer)'
      ] }
    ],
    preparo: [
      'Misture o purê frio, o ovo, a salsinha, sal e noz-moscada.',
      'Acrescente farinha aos poucos até a massa ficar moldável sem grudar nas mãos.',
      'Pegue porções de 1 colher (sopa), achate, coloque um cubo de queijo no centro e feche bem, formando bolinhas.',
      'Passe nos ovos batidos e depois na farinha de rosca.',
      'Frite em óleo a 175 °C por cerca de 3 minutos, até dourar. Ou asse na air fryer a 200 °C por 12 a 15 minutos, borrifando óleo.',
      'Escorra e sirva quente.'
    ],
    dicas: [
      'A massa deve estar fria: purê quente fica mole e absorve mais farinha.',
      'Se rachar ao moldar, falta umidade (um pouco de ovo resolve); se grudar, falta farinha.'
    ]
  },
  {
    id: 'batata-micro-ondas',
    titulo: 'Batata no micro-ondas',
    resumo: 'Batata “assada” em menos de 10 minutos. Para dias de pressa.',
    nivel: 'pratica', dificuldade: 1, categoria: 'basicos', tempo: 12,
    rende: '1 porção', batata: 'Média (200 a 250 g), qualquer tipo',
    tags: ['rápida', 'micro-ondas', 'sem glúten', 'vegana'],
    ingredientes: [
      '1 batata média',
      'Sal, manteiga ou azeite a gosto'
    ],
    preparo: [
      'Lave e seque a batata. Fure 6 a 8 vezes com um garfo: isso deixa o vapor escapar e evita que ela estoure.',
      'Coloque em um prato próprio para micro-ondas, coberta com papel-toalha.',
      'Aqueça por 4 minutos em potência alta, vire e aqueça mais 3 a 4 minutos, até uma faca entrar com facilidade (o tempo varia conforme o aparelho).',
      'Deixe descansar 2 minutos, abra e tempere.'
    ],
    dicas: ['Quer casca crocante? Termine por 10 minutos no forno ou na air fryer bem quentes.']
  },
  {
    id: 'rosti',
    titulo: 'Rösti',
    resumo: 'Disco de batata ralada dourado na frigideira, crocante por fora e macio por dentro.',
    nivel: 'pratica', dificuldade: 2, categoria: 'assadas', tempo: 45, espera: 'Algumas horas (ou uma noite) para a batata pré-cozida esfriar',
    rende: '2 a 3 porções', batata: 'Cerosa ou intermediária (ex.: Ágata, Monalisa)', origem: 'Suíça',
    tags: ['frigideira', 'café da manhã', 'sem glúten', 'vegetariana'],
    ingredientes: [
      '600 g de batatas',
      '3 colheres (sopa) de manteiga (ou metade manteiga, metade óleo)',
      'Sal e pimenta-do-reino a gosto'
    ],
    preparo: [
      'Cozinhe as batatas com casca até ficarem quase macias (cerca de 12 minutos depois de ferver). Esfrie e, de preferência, deixe na geladeira por algumas horas ou de um dia para o outro.',
      'Descasque e rale no ralo grosso. Tempere com sal e pimenta.',
      'Aqueça 2 colheres (sopa) da gordura em uma frigideira antiaderente de 24 cm em fogo médio.',
      'Espalhe a batata, pressione levemente para formar um disco e cozinhe por 10 a 12 minutos, chacoalhando de vez em quando, até dourar embaixo.',
      'Deslize o rösti para um prato, cubra com a frigideira virada e vire tudo de uma vez.',
      'Junte o restante da gordura pela borda e doure o outro lado por 8 a 10 minutos.'
    ],
    ciencia: 'Na batata cozida e resfriada, parte do amido se reorganiza (retrogradação). Os fios ralados ficam firmes e soltos, e grudam só o suficiente para formar o disco, sem virar papa.'
  },
  {
    id: 'caldo-verde',
    titulo: 'Caldo verde',
    resumo: 'Creme de batata com couve fininha, azeite e rodelas de linguiça.',
    nivel: 'pratica', dificuldade: 1, categoria: 'sopas', tempo: 50,
    rende: '6 porções', batata: 'Farinhenta', origem: 'Portugal (Minho)',
    tags: ['sopa', 'inverno', 'festa junina', 'sem glúten'],
    ingredientes: [
      '1 kg de batatas farinhentas em pedaços',
      '1 cebola',
      '3 dentes de alho',
      '2 L de água',
      '1/3 de xícara de azeite, mais um pouco para servir',
      '1 maço de couve-manteiga (cerca de 250 g) em tiras finíssimas',
      '1 linguiça calabresa ou paio em rodelas',
      'Sal a gosto'
    ],
    preparo: [
      'Cozinhe batatas, cebola e alho na água com sal por cerca de 25 minutos, até desmancharem.',
      'Bata com mixer até virar um creme liso e junte o azeite. No liquidificador, bata em partes, enchendo até a metade e segurando a tampa com um pano.',
      'Doure a linguiça em uma frigideira, sem óleo, e reserve.',
      'Com o caldo fervendo, junte a couve e cozinhe só 3 a 5 minutos, para ela ficar verde viva.',
      'Sirva com rodelas de linguiça e um fio de azeite.'
    ],
    dicas: ['Para cortar a couve bem fina, enrole as folhas como um charuto e fatie com faca bem afiada.']
  },
  {
    id: 'batata-acebolada',
    titulo: 'Batata acebolada na frigideira',
    resumo: 'Rodelas de batata crua cozidas e douradas na mesma frigideira, com cebola.',
    nivel: 'pratica', dificuldade: 1, categoria: 'assadas', tempo: 35,
    rende: '4 porções', batata: 'Cerosa ou intermediária',
    tags: ['frigideira', 'acompanhamento', 'sem glúten', 'vegana'],
    ingredientes: [
      '800 g de batatas em rodelas de 3 a 4 mm',
      '2 cebolas em meias-luas',
      '4 colheres (sopa) de azeite',
      'Sal, pimenta-do-reino e tomilho ou orégano a gosto'
    ],
    preparo: [
      'Aqueça o azeite em uma frigideira grande, em fogo médio.',
      'Junte as batatas, tampe e cozinhe por 10 a 12 minutos, virando de vez em quando, até amaciarem.',
      'Destampe, aumente o fogo e deixe dourar por 8 a 10 minutos.',
      'Acrescente a cebola nos últimos 8 minutos e mexa até murchar e dourar.',
      'Tempere e sirva.'
    ],
    ciencia: 'Com tampa, o vapor cozinha o interior; sem tampa, a superfície seca e doura. Duas fases, uma só frigideira.'
  },
  {
    id: 'salada-batata-alema',
    titulo: 'Salada de batata alemã',
    resumo: 'Sem maionese: batata morna com vinagrete quente de bacon, cebola e mostarda.',
    nivel: 'pratica', dificuldade: 1, categoria: 'saladas', tempo: 50, espera: '20 min para absorver o tempero',
    rende: '4 a 6 porções', batata: 'Cerosa', origem: 'Alemanha (sul)',
    tags: ['salada', 'churrasco', 'sem glúten'],
    ingredientes: [
      '1 kg de batatas cerosas',
      '150 g de bacon em cubos',
      '1 cebola picada',
      '150 ml de caldo quente (frango ou legumes)',
      '4 colheres (sopa) de vinagre de vinho branco ou de maçã',
      '1 colher (sopa) de mostarda',
      '1 colher (chá) de açúcar',
      '3 colheres (sopa) de óleo',
      'Sal, pimenta-do-reino e cebolinha a gosto'
    ],
    preparo: [
      'Cozinhe as batatas com casca até ficarem macias (20 a 25 minutos). Descasque ainda quentes e corte em fatias de 5 mm.',
      'Doure o bacon em uma frigideira e reserve. Na gordura que sobrar, refogue a cebola até ficar macia.',
      'Junte o caldo, o vinagre, a mostarda, o açúcar e o óleo. Ferva por 1 minuto.',
      'Despeje o molho quente sobre as batatas mornas e misture com delicadeza.',
      'Deixe descansar 20 minutos, acerte o sal e finalize com bacon e cebolinha. Sirva morna ou em temperatura ambiente.'
    ],
    ciencia: 'Batata ainda morna absorve o líquido como uma esponja; fria, o tempero só fica na superfície.'
  },
  {
    id: 'chips-forno',
    titulo: 'Chips de batata no forno',
    resumo: 'Lâminas finas, pouco óleo e crocância de pacote.',
    nivel: 'pratica', dificuldade: 1, categoria: 'fritas', tempo: 40,
    rende: '2 a 3 porções', batata: 'Farinhenta',
    tags: ['forno', 'petisco', 'sem glúten', 'vegana'],
    ingredientes: [
      '2 batatas médias (cerca de 400 g)',
      '1 colher (sopa) de azeite',
      'Sal e ervas secas a gosto'
    ],
    preparo: [
      'Preaqueça o forno a 180 °C.',
      'Fatie as batatas com 1 a 2 mm de espessura (o fatiador ajuda muito).',
      'Lave as fatias em água fria e seque muito bem.',
      'Envolva com o azeite e espalhe sem sobrepor em assadeiras forradas com papel-manteiga.',
      'Asse por 15 a 25 minutos, virando na metade. Fique de olho no final: retire as fatias que dourarem primeiro.',
      'Tempere com sal e ervas.'
    ],
    dicas: ['Versão micro-ondas: fatias sobre papel-manteiga, 3 a 5 minutos em potência alta, até secarem e firmarem.']
  },
  {
    id: 'escondidinho-carne-moida',
    titulo: 'Escondidinho de batata com carne moída',
    resumo: 'Carne moída refogada coberta por purê e queijo gratinado.',
    nivel: 'pratica', dificuldade: 1, categoria: 'principais', tempo: 70,
    rende: '6 porções', batata: 'Farinhenta',
    tags: ['forno', 'prato único', 'sem glúten'],
    ingredientes: [
      { grupo: 'Purê', itens: [
        '1 kg de batatas',
        '3 colheres (sopa) de manteiga',
        '150 ml de leite quente',
        'Sal e noz-moscada'
      ] },
      { grupo: 'Recheio', itens: [
        '500 g de carne moída',
        '1 cebola picada',
        '2 dentes de alho picados',
        '2 tomates picados (ou 1/2 xícara de molho de tomate)',
        '2 colheres (sopa) de cheiro-verde',
        'Sal e pimenta-do-reino'
      ] },
      { grupo: 'Cobertura', itens: ['150 g de muçarela ou parmesão ralado'] }
    ],
    preparo: [
      'Prepare um purê com batatas, manteiga, leite, sal e noz-moscada (veja a receita “Purê de batata clássico”).',
      'Refogue cebola e alho, junte a carne e cozinhe em fogo alto, soltando os grumos, até dourar e não restar nenhuma parte rosada.',
      'Acrescente o tomate e cozinhe por 10 minutos. Tempere e finalize com cheiro-verde.',
      'Em um refratário, espalhe a carne e cubra com o purê.',
      'Cubra com queijo e leve ao forno a 200 °C por cerca de 20 minutos, até gratinar.'
    ],
    dicas: ['O escondidinho clássico nordestino leva carne-seca dessalgada e desfiada sob purê de macaxeira (mandioca). A carne-seca também funciona com este purê de batata.']
  },
  {
    id: 'latkes',
    titulo: 'Latkes (panquecas de batata ralada)',
    resumo: 'Panquequinhas de batata e cebola fritas até as bordas ficarem rendadas.',
    nivel: 'pratica', dificuldade: 2, categoria: 'petiscos', tempo: 40,
    rende: 'cerca de 12 unidades', batata: 'Farinhenta', origem: 'Culinária judaica do Leste Europeu',
    tags: ['frigideira', 'petisco', 'vegetariana'],
    ingredientes: [
      '600 g de batatas',
      '1 cebola',
      '2 ovos',
      '3 colheres (sopa) de farinha de trigo ou de matsá',
      '1 colher (chá) de sal',
      'Pimenta-do-reino a gosto',
      'Óleo para fritura rasa'
    ],
    preparo: [
      'Rale batatas e cebola no ralo grosso.',
      'Coloque em um pano limpo e torça com força sobre uma tigela para retirar o líquido.',
      'Deixe o líquido descansar 5 minutos: o amido se deposita no fundo. Descarte a água e guarde o amido.',
      'Misture batata, cebola, ovos, farinha, o amido reservado, sal e pimenta.',
      'Aqueça 1 cm de óleo a cerca de 180 °C. Frite colheradas achatadas por 3 a 4 minutos de cada lado, até dourar sem escurecer.',
      'Escorra sobre uma grade e sirva com creme azedo ou compota de maçã.'
    ],
    ciencia: 'O amido recuperado do líquido funciona como cola natural, ajudando a massa a ficar unida mesmo com pouca farinha.'
  },
  {
    id: 'gratinado-batata-creme',
    titulo: 'Gratinado de batata no creme',
    resumo: 'Lâminas de batata cozidas lentamente no creme com alho e noz-moscada.',
    nivel: 'pratica', dificuldade: 2, categoria: 'assadas', tempo: 90, espera: '10 a 15 min de descanso antes de servir',
    rende: '6 porções', batata: 'Cerosa ou intermediária', origem: 'França (região do Dauphiné)',
    tags: ['forno', 'festa', 'sem glúten', 'vegetariana'],
    ingredientes: [
      '1,2 kg de batatas',
      '500 ml de creme de leite fresco',
      '250 ml de leite',
      '2 dentes de alho',
      '1 colher (sopa) de manteiga',
      'Sal, pimenta-do-reino e noz-moscada',
      '100 g de queijo gruyère ou parmesão (opcional; a versão tradicional não leva)'
    ],
    preparo: [
      'Preaqueça o forno a 160–170 °C. Esfregue um refratário com um dente de alho cortado e unte com manteiga.',
      'Fatie as batatas com 3 mm. Não lave as fatias: o amido da superfície vai engrossar o creme.',
      'Em uma panela, aqueça creme, leite, o outro dente de alho amassado, sal, pimenta e noz-moscada.',
      'Junte as batatas e cozinhe por 10 minutos em fogo baixo, mexendo com cuidado para não grudar.',
      'Transfira para o refratário, nivele e, se quiser, cubra com queijo.',
      'Asse por 50 a 60 minutos, até dourar e uma faca atravessar sem resistência. Descanse antes de servir.'
    ]
  },
  {
    id: 'batata-hasselback',
    titulo: 'Batata hasselback (sanfona)',
    resumo: 'Batata cortada em lâminas sem separar, que se abre no forno como uma sanfona dourada.',
    nivel: 'pratica', dificuldade: 2, categoria: 'assadas', tempo: 80,
    rende: '4 porções', batata: 'Média e alongada, farinhenta ou intermediária', origem: 'Suécia',
    tags: ['forno', 'festa', 'sem glúten', 'vegetariana'],
    ingredientes: [
      '8 batatas médias',
      '4 colheres (sopa) de manteiga derretida',
      '2 colheres (sopa) de azeite',
      '2 dentes de alho ralados',
      'Tomilho ou alecrim',
      'Sal e pimenta-do-reino',
      '30 g de parmesão (opcional)'
    ],
    preparo: [
      'Preaqueça o forno a 220 °C. Descasque as batatas (ou mantenha a casca bem lavada).',
      'Coloque cada batata entre dois palitos de churrasco ou cabos de colher de pau: eles fazem a faca parar antes do fim.',
      'Faça cortes a cada 3 mm, sem atravessar. Lave em água corrente abrindo levemente as lâminas e seque.',
      'Misture a manteiga e o azeite. Pincele as batatas com metade da mistura e tempere com sal e pimenta.',
      'Asse por 30 minutos. Junte o alho ao restante da gordura e pincele de novo, deixando escorrer entre as lâminas. (Alho desde o início queima e amarga.)',
      'Asse mais 25 a 35 minutos, até dourar e as lâminas se abrirem. Polvilhe parmesão e ervas nos últimos 5 minutos.'
    ]
  },
  {
    id: 'batatas-bravas',
    titulo: 'Batatas bravas',
    resumo: 'Cubos crocantes com molho picante de páprica. Petisco de bar espanhol.',
    nivel: 'pratica', dificuldade: 2, categoria: 'petiscos', tempo: 50,
    rende: '4 porções', batata: 'Farinhenta', origem: 'Espanha (Madri)',
    tags: ['petisco', 'picante', 'vegana'],
    ingredientes: [
      { grupo: 'Batatas', itens: [
        '1 kg de batatas em cubos de 2 a 3 cm',
        'Óleo para fritar (ou 3 colheres (sopa) de azeite para o forno)',
        'Sal'
      ] },
      { grupo: 'Molho bravo', itens: [
        '2 colheres (sopa) de azeite',
        '1 colher (sopa) de farinha de trigo',
        '1 colher (sopa) de páprica doce',
        '1 colher (chá) de páprica picante ou pimenta-caiena',
        '250 ml de caldo de legumes',
        '1 colher (sopa) de vinagre de vinho ou de xerez',
        'Sal'
      ] }
    ],
    preparo: [
      'Cozinhe os cubos por 5 minutos em água fervente com sal. Escorra e seque bem.',
      'Frite em duas etapas: 6 a 8 minutos a 150 °C, escorra, e depois a 175–180 °C até dourar, sem escurecer. (Ou asse com azeite a 220 °C por 35 minutos, virando.)',
      'Molho: aqueça o azeite, junte a farinha e mexa por 1 minuto.',
      'Abaixe o fogo, junte a páprica doce e a picante e mexa por 20 segundos (páprica queimada amarga).',
      'Acrescente o caldo aos poucos, mexendo, e cozinhe 3 a 5 minutos até engrossar. Junte o vinagre e acerte o sal.',
      'Sirva as batatas quentes com o molho por cima.'
    ],
    dicas: ['Muitos bares servem também um aioli (maionese de alho) junto do molho vermelho.']
  },
  {
    id: 'papas-arrugadas',
    titulo: 'Papas arrugadas com mojo',
    resumo: 'Batatinhas cozidas em água muito salgada até a casca enrugar, com molho de pimentão.',
    nivel: 'pratica', dificuldade: 1, categoria: 'assadas', tempo: 45,
    rende: '4 porções', batata: 'Pequenas, com casca', origem: 'Ilhas Canárias (Espanha)',
    tags: ['acompanhamento', 'sem glúten', 'vegana'],
    ingredientes: [
      { grupo: 'Batatas', itens: [
        '1 kg de batatas pequenas com casca',
        '1 L de água',
        '120 g de sal grosso (sim, bastante)'
      ] },
      { grupo: 'Mojo vermelho', itens: [
        '1 pimentão vermelho assado e sem pele, ou em conserva (ou 1 colher (sopa) de páprica doce)',
        '4 dentes de alho',
        '1 colher (chá) de cominho',
        '1 pimenta vermelha pequena (opcional)',
        '1/2 xícara de azeite',
        '3 colheres (sopa) de vinagre',
        'Sal'
      ] }
    ],
    preparo: [
      'Coloque as batatas em uma panela com a água e o sal. Cozinhe por 20 a 25 minutos, até ficarem macias.',
      'Escorra quase toda a água e volte a panela ao fogo baixo, destampada, chacoalhando até o restante evaporar.',
      'As cascas vão enrugar e ficar cobertas de uma película branca de sal.',
      'Mojo: bata pimentão, alho, cominho e pimenta; junte o vinagre e o azeite em fio até emulsionar. Acerte o sal.',
      'Sirva as batatas inteiras, com o mojo à parte.'
    ],
    dicas: [
      'Coma com casca: é ela que segura o sal. O miolo fica com tempero na medida.',
      'Sobra de mojo (alho cru no azeite): pote fechado na geladeira e consumo em até 4 dias. Não deixe em temperatura ambiente.'
    ]
  },
  {
    id: 'papa-huancaina',
    titulo: 'Batata à huancaína',
    resumo: 'Fatias de batata cobertas por um creme de queijo e pimenta amarela.',
    nivel: 'pratica', dificuldade: 1, categoria: 'saladas', tempo: 45,
    rende: '4 porções', batata: 'Amarela e farinhenta', origem: 'Peru',
    tags: ['entrada', 'vegetariana', 'picante'],
    ingredientes: [
      '800 g de batatas',
      '3 colheres (sopa) de pasta de pimenta amarela (ají amarillo) ou 1 pimentão amarelo + 1 pimenta dedo-de-moça sem sementes',
      '1 colher (sopa) de óleo',
      '1/2 cebola',
      '1 dente de alho',
      '200 g de queijo fresco (tipo minas frescal)',
      '150 ml de leite evaporado ou leite comum',
      '4 bolachas tipo cream cracker',
      'Sal',
      'Para servir: folhas de alface, 2 ovos cozidos, azeitonas pretas'
    ],
    preparo: [
      'Cozinhe as batatas com casca, partindo de água fria com sal, até ficarem macias (20 a 25 minutos depois de ferver). Descasque e corte em rodelas grossas.',
      'Enquanto isso, refogue pimenta (ou pimentão), cebola e alho no óleo por 5 minutos.',
      'Bata no liquidificador com o queijo, o leite e as bolachas até virar um creme espesso. Acerte o sal.',
      'Arrume folhas de alface em uma travessa e distribua as fatias de batata.',
      'Cubra com o molho e decore com ovos e azeitonas.'
    ]
  },
  {
    id: 'assadeira-batata-linguica',
    titulo: 'Batata com linguiça na assadeira',
    resumo: 'Jantar de uma assadeira só: batata, linguiça, cebola e pimentão.',
    nivel: 'pratica', dificuldade: 1, categoria: 'principais', tempo: 60,
    rende: '4 porções', batata: 'Farinhenta ou intermediária',
    tags: ['forno', 'prato único', 'sem glúten'],
    ingredientes: [
      '1 kg de batatas em cubos de 3 cm',
      '500 g de linguiça toscana em pedaços',
      '2 cebolas em gomos',
      '1 pimentão em tiras',
      '3 colheres (sopa) de azeite',
      '1 colher (chá) de páprica',
      '3 dentes de alho picados',
      'Sal, pimenta-do-reino e salsinha'
    ],
    preparo: [
      'Preaqueça o forno a 220 °C.',
      'Misture batatas, cebola e pimentão com azeite, páprica, sal e pimenta.',
      'Espalhe em uma assadeira grande e asse por 20 minutos.',
      'Junte a linguiça e o alho, misture e asse mais 25 a 30 minutos, mexendo na metade, até tudo dourar e a linguiça estar cozida por dentro, sem parte rosada.',
      'Finalize com salsinha.'
    ],
    dicas: ['A linguiça entra depois porque cozinha mais rápido que a batata e ressecaria. A gordura que ela solta ainda ajuda a dourar os cubos.']
  },
  {
    id: 'batata-ao-curry',
    titulo: 'Batata ao curry (aloo masala)',
    resumo: 'Batatas em molho perfumado de tomate e especiarias. Vegana e cheia de sabor.',
    nivel: 'pratica', dificuldade: 2, categoria: 'principais', tempo: 45,
    rende: '4 porções', batata: 'Cerosa ou intermediária', origem: 'Índia',
    tags: ['vegana', 'sem glúten', 'especiarias'],
    ingredientes: [
      '700 g de batatas em cubos de 2 cm',
      '3 colheres (sopa) de óleo (ou ghee, se não precisar ser vegana)',
      '1 colher (chá) de cominho em grãos',
      '1 colher (chá) de mostarda em grãos (opcional)',
      '1 cebola picada',
      '1 colher (sopa) de gengibre ralado',
      '3 dentes de alho picados',
      '1 pimenta verde picada',
      '2 tomates picados',
      '1 colher (chá) de cúrcuma',
      '1 colher (chá) de coentro em pó',
      '1/2 colher (chá) de pimenta em pó',
      '1 colher (chá) de garam masala',
      'Sal, coentro fresco e limão'
    ],
    preparo: [
      'Cozinhe as batatas em água com sal por 8 minutos. Escorra.',
      'Aqueça o óleo e frite cominho e mostarda por cerca de 30 segundos, até estalarem.',
      'Junte a cebola e doure por 6 a 8 minutos. Acrescente gengibre, alho e pimenta e mexa por 1 minuto.',
      'Abaixe o fogo, junte cúrcuma, coentro em pó e pimenta em pó e mexa por 30 segundos.',
      'Junte o tomate e cozinhe até desmanchar (cerca de 5 minutos).',
      'Acrescente as batatas, sal e 1/2 xícara de água. Tampe e cozinhe em fogo baixo por 10 minutos.',
      'Finalize com garam masala, coentro fresco e gotas de limão.'
    ]
  }
);
