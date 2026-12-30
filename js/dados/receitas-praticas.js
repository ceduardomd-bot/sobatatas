/* Só Batatas: revisão editorial das 44 fichas incorporada em 25/12/2026.
   Seis fichas novas e nomes atuais preservados. Tempos e rendimentos estimados;
   sem teste culinário. Fontes e diferenças: REVISAO-RECEITAS-ANTIGAS.md. */
'use strict';
window.RECEITAS = window.RECEITAS || [];

window.RECEITAS.push(
  {
    id: 'batata-cozida-perfeita',
    titulo: 'Batata cozida perfeita',
    resumo: 'A base de tudo: macia por inteiro, sem desmanchar por fora e sem ficar crua no meio.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'basicos',
    tempo: 45,
    rende: '4 porções',
    batata: 'Qualquer (cerosa para saladas)',
    tags: [
      'básico',
      'cozida',
      'sem glúten',
      'vegana'
    ],
    ingredientes: [
      '1 kg de batatas',
      'Água fria suficiente para cobrir com 2 cm de folga',
      '10 g de sal por litro de água (opcional; pese, pois colheres variam)'
    ],
    preparo: [
      'Lave as batatas em água corrente potável, esfregando a casca; use apenas tubérculos firmes e sem áreas verdes. Cozinhe com casca ou descasque, conforme o prato.',
      'Se for cortar, faça pedaços do mesmo tamanho (cerca de 4 cm). Batatas pequenas podem ir inteiras.',
      'Coloque as batatas na panela e cubra com água fria. Junte o sal.',
      'Leve ao fogo alto até ferver e baixe para uma fervura suave, só com borbulhas pequenas.',
      'Cozinhe de 12 a 20 minutos (pedaços) ou de 20 a 30 minutos (inteiras médias), até a ponta de uma faca entrar sem resistência.',
      'Escorra e deixe as batatas 2 a 3 minutos na panela destampada, em fogo desligado, para o excesso de umidade evaporar.'
    ],
    dicas: [
      'Mantenha fervura suave para reduzir o desmanche. Para salada, teste um cubo: o centro deve estar cozido e a peça deve manter a forma.',
      'Corte fora brotos e partes verdes com folga antes de cozinhar. Batata muito verde, ou que amarga na boca, vai para o lixo: o cozimento não elimina a solanina.'
    ],
    ciencia: 'Partir da água fria faz o calor avançar gradualmente da superfície ao centro: quando a água ferve, o miolo já aqueceu e gelatiniza o amido quase no mesmo ritmo que a borda, evitando exterior desfeito e centro cru.'
  },
  {
    id: 'pure-classico',
    titulo: 'Purê de batata clássico',
    resumo: 'Cremoso, amanteigado e sem grude: o purê de domingo, feito do jeito certo.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'pures',
    tempo: 45,
    rende: '4 porções',
    batata: 'Farinhenta (ex.: Asterix)',
    tags: [
      'purê',
      'acompanhamento',
      'sem glúten',
      'vegetariana'
    ],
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
    ciencia: 'O espremedor separa as células cozidas sem rasgá-las, mantendo o amido gelatinizado preso lá dentro. Entrar primeiro com a manteiga envolve essas células em gordura antes da água do leite, resultando em textura cremosa e não elástica.'
  },
  {
    id: 'batata-assada-alecrim',
    titulo: 'Batata assada com alho e alecrim',
    resumo: 'Por fora dourada e crocante, por dentro macia. O acompanhamento que combina com tudo.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'assadas',
    tempo: 70,
    rende: '4 porções',
    batata: 'Farinhenta ou intermediária',
    tags: [
      'forno',
      'acompanhamento',
      'sem glúten',
      'vegana'
    ],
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
      'Asse por 20 minutos, vire com utensílio e luva térmica, junte o alecrim e asse mais 20 a 25 minutos, até o centro ficar macio e a superfície dourado-clara.',
      'Esprema o alho assado sobre as batatas na hora de servir.'
    ],
    dicas: [
      'Distribua em uma camada; use duas assadeiras se necessário. Junte o alecrim na metade e retire antes de queimar.'
    ],
    ciencia: 'Chacoalhar os pedaços pré-cozidos cria uma pasta fina de amido gelatinizado por fora. Na assadeira já quente, a água dessa camada evapora rápido e abre espaço para a reação de Maillard dourar e formar crosta.'
  },
  {
    id: 'batata-smash',
    titulo: 'Batata smash (amassada e assada)',
    resumo: 'Batatinhas cozidas, esmagadas e assadas até as bordas virarem renda crocante.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'assadas',
    tempo: 70,
    rende: '4 porções',
    batata: 'Pequenas (batata-bolinha), de preferência cerosas',
    tags: [
      'forno',
      'petisco',
      'sem glúten',
      'vegetariana'
    ],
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
      'Com luva térmica, apoie a batata e amasse com espátula ou amassador até cerca de 1,5 cm; não use copo frágil contra alimento quente.',
      'Regue com o restante do azeite, tempere e asse por 25 a 30 minutos, até o centro macio e as bordas dourado-claras, sem queimar.',
      'Misture o alho e a salsinha com um fio de azeite e espalhe por cima ao tirar do forno. Se usar parmesão, polvilhe nos últimos 5 minutos de forno.'
    ],
    dicas: [
      'Quanto mais irregulares ficarem as bordas ao amassar, mais pontas crocantes se formam no forno.',
      'Deixe as batatas perderem o vapor antes de regar com azeite: superfície úmida demora mais para dourar.'
    ],
    ciencia: 'O amassamento rompe a casca e multiplica a área exposta ao ar quente do forno. Nas bordas finas a água evapora rápido e a reação de Maillard cria crocância, enquanto o centro mais espesso retém umidade.'
  },
  {
    id: 'batata-frita-caseira',
    titulo: 'Batata frita caseira (fritura dupla)',
    resumo: 'O método de duas temperaturas que entrega batata frita sequinha, dourada e macia por dentro.',
    nivel: 'pratica',
    dificuldade: 2,
    categoria: 'fritas',
    tempo: 90,
    rende: '4 porções',
    batata: 'Farinhenta (ex.: Asterix, Bintje)',
    tags: [
      'fritura',
      'petisco',
      'sem glúten',
      'vegana'
    ],
    ingredientes: [
      '1 kg de batatas farinhentas',
      'Óleo para fritar (girassol, canola ou amendoim), cerca de 1,5 L',
      'Sal fino a gosto'
    ],
    preparo: [
      'Descasque e corte as batatas em palitos de cerca de 1 cm de espessura.',
      'Lave os palitos em água fria. Se fizer o molho opcional de 30 minutos, mantenha na geladeira; some esse tempo à estimativa.',
      'Seque muito bem com um pano limpo. Água no óleo quente espirra e impede a crocância.',
      'Primeira fritura: aqueça o óleo a 150–160 °C e frite em porções pequenas por 5 a 7 minutos, sem deixar dourar, até ficarem macias. Escorra.',
      'Deixe os palitos esfriarem por pelo menos 15 minutos (podem ficar até algumas horas na geladeira).',
      'Segunda fritura: com termômetro, aqueça o óleo a 170–175 °C. Frite em pequenas levas por cerca de 3 a 5 minutos, até dourado-claro; não busque cor marrom.',
      'Escorra sobre uma grade ou papel absorvente e salgue na hora.'
    ],
    dicas: [
      'Use panela funda e não encha mais de 1/3 com óleo.',
      'Frite até ficar dourado-claro, não marrom (ver "acrilamida" na página Ciência).',
      'Use termômetro culinário: intensidade de bolhas não mede temperatura. Não mova uma panela com óleo em chamas. Nunca use água; se não puder desligar a fonte de calor sem se expor, afaste-se e peça ajuda.'
    ],
    ciencia: 'A primeira fritura, mais fria, cozinha o interior e gelatiniza o amido da superfície. No descanso, essa camada firma. A segunda, mais quente, desidrata rápido a camada e a transforma em crosta crocante, enquanto o miolo segue macio. Boa parte do óleo entra quando a batata esfria fora da panela, por isso escorrer bem logo ao tirar faz diferença.',
    espera: '15 min entre as duas frituras (mais 30 min se deixar de molho)',
    tempoEspera: 15
  },
  {
    id: 'batata-air-fryer',
    titulo: 'Batata frita na air fryer',
    resumo: 'Crocante com uma colher de óleo. Com um truque opcional para ficar ainda melhor.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'fritas',
    tempo: 55,
    rende: '2 porções',
    batata: 'Farinhenta',
    tags: [
      'air fryer',
      'rápida',
      'sem glúten',
      'vegana'
    ],
    ingredientes: [
      '500 g de batatas em palitos de 1 cm',
      '1 colher (sopa) de óleo ou azeite',
      'Sal a gosto',
      'Páprica ou alho em pó (opcional)',
      '1 colher (sopa) de vinagre (opcional, para o pré-cozimento)'
    ],
    preparo: [
      'Lave os palitos em água fria e seque muito bem.',
      'Opcional: para 1 litro de água, use 1 colher (sopa) de vinagre e pré-cozinhe por 4 minutos após ferver. Escorra e seque bem; some esse tempo ao preparo.',
      'Envolva os palitos no óleo.',
      'Preaqueça a air fryer a 200 °C.',
      'Asse por 18 a 25 minutos por leva a 200 °C, chacoalhando a cada 6 a 8 minutos. Deixe espaço no cesto; 500 g podem exigir duas levas. Pare no dourado-claro, antes de escurecer.',
      'Tempere com sal (e páprica) assim que sair.'
    ],
    dicas: [
      'Faça em levas. Cesto cheio demais produz batata cozida no vapor, não frita.'
    ],
    ciencia: 'O ar quente forçado desidrata a superfície envolvida por uma película fina de óleo. No pré-cozimento opcional, o vinagre mantém o meio levemente ácido, preservando a pectina das paredes celulares para os palitos não quebrarem ao chacoalhar.'
  },
  {
    id: 'batata-saute',
    titulo: 'Batata sauté na manteiga',
    resumo: 'Pré-cozida e dourada na frigideira com manteiga e salsinha. Rápida e elegante.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'assadas',
    tempo: 40,
    rende: '4 porções',
    batata: 'Cerosa (ex.: Ágata, Monalisa)',
    tags: [
      'frigideira',
      'acompanhamento',
      'sem glúten',
      'vegetariana'
    ],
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
    dicas: [
      'O azeite não impede a manteiga de queimar: quem queima são os sólidos do leite, na mesma temperatura. Use fogo médio-alto, não alto. Para fogo mais forte, troque a manteiga por manteiga clarificada (ghee).'
    ],
    ciencia: 'O pré-cozimento gelatiniza o amido interno de uma batata cerosa sem romper sua estrutura. Secar bem a superfície permite que a temperatura na frigideira passe logo de 120 °C, dourando por reação de Maillard em vez de apenas cozinhar no vapor.'
  },
  {
    id: 'salada-batata-maionese',
    titulo: 'Salada de batata com maionese',
    resumo: 'A clássica das festas brasileiras, com batata no ponto certo e tempero que penetra.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'saladas',
    tempo: 45,
    espera: '30 a 40 min para esfriar e 1 h na geladeira',
    rende: '6 porções',
    batata: 'Cerosa (ex.: Ágata)',
    tags: [
      'salada',
      'festa',
      'sem glúten',
      'vegetariana'
    ],
    ingredientes: [
      '1 kg de batatas em cubos de 2 cm',
      '2 cenouras em cubos pequenos',
      '1 xícara de ervilhas frescas ou congeladas',
      '3 ovos cozidos picados',
      '1/2 cebola roxa bem picada',
      '200 g de maionese industrializada ou feita com ovos pasteurizados',
      '1 colher (sopa) de vinagre para o cozimento e mais 1 colher (sopa) de vinagre ou limão para temperar',
      '2 colheres (sopa) de salsinha ou cebolinha',
      'Sal e pimenta-do-reino a gosto',
      '1 maçã verde em cubos (opcional)'
    ],
    preparo: [
      'Cozinhe batatas e cenouras em água fria com sal e 1 colher (sopa) de vinagre até ficarem macias, mas firmes (10 a 12 minutos depois de ferver). Nos últimos 2 minutos, junte as ervilhas.',
      'Escorra e, ainda mornas, tempere com o vinagre (ou limão) e um pouco de sal.',
      'Espalhe em recipiente raso e leve à geladeira para resfriar. Não espere esfriar por completo na bancada.',
      'Misture a maionese, a cebola, os ovos, as ervas e a maçã, se usar.',
      'Acerte o sal e a pimenta e leve à geladeira por 1 hora antes de servir.'
    ],
    dicas: [
      'Use ovos cozidos com clara e gema firmes. Mantenha a salada refrigerada, inclusive durante o transporte; sirva pequenas porções e reponha da geladeira. Veja os cuidados gerais de segurança ao final.'
    ],
    ciencia: 'O vinagre na água reduz a quebra da pectina (o cimento entre as células), mantendo os cubos inteiros. Temperar a batata ainda morna aproveita o amido recém-gelatinizado antes que a retrogradação no frio feche a estrutura.',
    tempoEspera: 90
  },
  {
    id: 'batata-palha-caseira',
    titulo: 'Batata palha caseira',
    resumo: 'Tiras finas de batata fritas em pequenas levas, até o dourado-claro.',
    nivel: 'pratica',
    dificuldade: 2,
    categoria: 'fritas',
    tempo: 60,
    rende: '4 xícaras',
    batata: 'Farinhenta',
    tags: [
      'fritura',
      'estrogonofe',
      'sem glúten',
      'vegana'
    ],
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
      'Deixe perder o vapor e sirva. Se guardar, use recipiente limpo e seco; não foi validado prazo de conservação para esta preparação doméstica.'
    ],
    dicas: [
      'Use luvas de corte ou o protetor da mandolina: a lâmina é muito afiada.',
      'Porções pequenas mantêm a temperatura do óleo e evitam que os fios grudem.'
    ],
    ciencia: 'Tiras muito finas liberam bastante amido solto ao serem cortadas; enxaguar remove esse excesso que faria os fios grudarem em bloco e escurecerem rápido demais no óleo.'
  },
  {
    id: 'batata-assada-recheada',
    titulo: 'Batata assada recheada',
    resumo: 'Batata grande assada inteira até a casca estalar, aberta e recheada. Refeição completa.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'principais',
    tempo: 100,
    rende: '4 porções',
    batata: 'Farinhenta, grande (cerca de 300 g)',
    tags: [
      'forno',
      'prato único',
      'sem glúten'
    ],
    ingredientes: [
      {
        grupo: 'Batatas',
        itens: [
          '4 batatas grandes',
          '1 colher (sopa) de azeite',
          'Sal grosso'
        ]
      },
      {
        grupo: 'Recheio',
        itens: [
          '200 g de requeijão cremoso ou cream cheese',
          '150 g de bacon já completamente cozido ou 300 g de frango cozido e desfiado',
          '100 g de muçarela ralada',
          '2 colheres (sopa) de manteiga',
          'Cebolinha picada'
        ]
      }
    ],
    preparo: [
      'Preaqueça o forno a 200 °C. Lave e seque bem as batatas.',
      'Fure cada batata algumas vezes com um garfo, esfregue azeite e sal grosso.',
      'Asse diretamente na grade do forno (com uma assadeira na grade de baixo) por 60 a 75 minutos, até a casca ficar firme e uma faca entrar sem resistência.',
      'Com luvas térmicas, faça um corte no topo. Afaste o rosto do vapor e abra com garfo e colher, sem apertar a batata com as mãos.',
      'Afofe o miolo com um garfo, junte manteiga, requeijão, bacon (ou frango) e cubra com muçarela.',
      'Volte ao forno por 8 a 15 minutos, até o recheio ficar bem quente no centro (75 °C ao reaquecer recheio refrigerado). Finalize com cebolinha.'
    ],
    dicas: [
      'Use prato e luvas próprios para calor. Se usar alumínio, retire-o ao terminar o forno e antes de refrigerar; nunca coloque alumínio no micro-ondas. O atalho depende do tamanho e da potência: teste o centro com uma faca antes de rechear.',
      'Atalho: micro-ondas em potência alta, cerca de 5 minutos por batata grande (4 batatas: 18 a 20 minutos, virando na metade), e depois 15 minutos no forno quente para firmar a casca.',
      'Sobras vão para a geladeira em até 2 horas, sem papel-alumínio. Batata assada esquecida morna e embrulhada já causou surto de botulismo.'
    ],
    ciencia: 'A casca inteira funciona como barreira parcial ao vapor, cozinhando a polpa na própria umidade enquanto a superfície resseca no ar seco do forno. Furar a casca evita acúmulo excessivo de pressão interna.'
  },
  {
    id: 'batata-ao-murro',
    titulo: 'Batatas ao murro',
    resumo: 'Batatinhas assadas com casca, abertas com um “murro” e regadas com azeite e alho.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'assadas',
    tempo: 90,
    rende: '4 porções',
    batata: 'Pequenas ou médias, com casca',
    tags: [
      'forno',
      'bacalhau',
      'sem glúten',
      'vegana'
    ],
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
      'Com luvas térmicas, apoie cada batata e pressione devagar com uma colher larga ou espátula para abrir. Não dê socos na batata quente.',
      'Aqueça o azeite com o alho e o louro (ou alecrim) em fogo baixo até o alho perfumar, sem dourar demais.',
      'Regue as batatas com esse azeite e volte ao forno por 10 minutos.'
    ],
    dicas: [
      'Retire o excesso de sal antes de servir. Use luvas para manusear assadeira e batatas quentes.'
    ],
    ciencia: 'O leito de sal grosso absorve umidade ao redor da casca e distribui calor seco na base. Abrir levemente a batata já macia cria fendas porosas que retêm o azeite aromatizado.'
  },
  {
    id: 'sopa-creme-batata-alho-poro',
    titulo: 'Creme de batata com alho-poró',
    resumo: 'Sopa aveludada e reconfortante. Fria, vira a clássica vichyssoise.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'sopas',
    tempo: 50,
    rende: '4 a 6 porções',
    batata: 'Farinhenta',
    tags: [
      'sopa',
      'inverno',
      'sem glúten'
    ],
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
      'Desligue o fogo antes de bater. Com mixer, mantenha a lâmina submersa e siga o manual. No liquidificador, deixe amornar e bata em pequenas levas, conforme o manual; nunca vede líquido fervente.',
      'Volte ao fogo, junte o creme de leite e ajuste sal, pimenta e noz-moscada.',
      'Sirva com cebolinha e um fio de azeite.'
    ],
    dicas: [
      'Para a versão fria (vichyssoise), use creme de leite fresco, esfrie a panela rápido (dentro de uma bacia com água e gelo), gele por algumas horas e sirva com cebolinha.',
      'Bater demais deixa a sopa elástica. Pare assim que ficar lisa.',
      'Se precisar evitar glúten, confira os rótulos de caldos, embutidos e laticínios usados e os utensílios compartilhados.',
      'Para bater, desligue o fogo. Com mixer, mantenha a lâmina submersa e siga o manual; no liquidificador, deixe amornar e trabalhe em pequenas levas. Nunca vede líquido fervente. Para servir fria, resfrie em recipientes rasos na geladeira.'
    ],
    ciencia: 'A batata farinhenta libera grânulos de amido inchados que espessam o caldo sem precisar de farinha. Bater apenas o suficiente evita romper células em excesso, o que liberaria amilose livre demais e deixaria o creme viscoso.'
  },
  {
    id: 'bolinho-batata-queijo',
    titulo: 'Bolinho de batata com queijo',
    resumo: 'Purê firme, recheio de queijo derretido e casquinha crocante. Frito ou na air fryer.',
    nivel: 'pratica',
    dificuldade: 2,
    categoria: 'petiscos',
    tempo: 90,
    rende: 'cerca de 20 bolinhos',
    batata: 'Farinhenta',
    tags: [
      'salgado',
      'festa',
      'vegetariana',
      'air fryer'
    ],
    ingredientes: [
      {
        grupo: 'Massa',
        itens: [
          '500 g de batatas cozidas e espremidas, já frias',
          '1 ovo',
          'Cerca de 60 g de farinha de trigo, acrescentada aos poucos',
          '1 colher (sopa) de salsinha picada',
          'Sal e noz-moscada a gosto'
        ]
      },
      {
        grupo: 'Recheio e empanamento',
        itens: [
          '150 g de muçarela em cubinhos',
          '2 ovos batidos',
          '100 g de farinha de rosca ou panko, aproximadamente',
          'Óleo para fritar (ou spray de óleo para air fryer)'
        ]
      }
    ],
    preparo: [
      'Misture o purê frio, o ovo, a salsinha, sal e noz-moscada.',
      'Acrescente farinha aos poucos até a massa ficar moldável sem grudar nas mãos.',
      'Divida a massa em cerca de 20 porções iguais, recheie cada uma com um cubinho de queijo e feche sem aberturas.',
      'Passe nos ovos batidos e depois na farinha de rosca.',
      'Frite a 170–175 °C por cerca de 4 a 6 minutos, em poucas unidades por vez. Ou asse a 200 °C por 15 a 20 minutos na air fryer. Abra uma unidade de teste e verifique o centro bem cozido; aqui adotamos 75 °C como alvo conservador no centro.',
      'Escorra e sirva quente.'
    ],
    dicas: [
      'A massa deve estar fria: purê quente fica mole e absorve mais farinha.',
      'Se rachar ao moldar, falta umidade (um pouco de ovo resolve); se grudar, falta farinha.',
      'Os 500 g são de batata já cozida e espremida: providencie mais batata crua e pese depois de cozinhar. Se estiver quente, resfrie prontamente em recipiente raso na geladeira.'
    ],
    espera: 'Cozinhar e esfriar as batatas antes (de preferência na véspera, guardadas na geladeira)',
    tempoEspera: 60,
    ciencia: 'Quando o purê esfria, parte do amido passa por retrogradação e firma a massa naturalmente. Com isso, o bolinho pede muito menos farinha de trigo para ser moldado e fica mais macio depois de dourar.'
  },
  {
    id: 'batata-micro-ondas',
    titulo: 'Batata no micro-ondas',
    resumo: 'Uma batata média cozida no micro-ondas; o tempo depende da potência e do tamanho.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'basicos',
    tempo: 12,
    rende: '1 porção',
    batata: 'Média (200 a 250 g), qualquer tipo',
    tags: [
      'rápida',
      'micro-ondas',
      'sem glúten',
      'vegana'
    ],
    ingredientes: [
      '1 batata média',
      'Sal e azeite a gosto (ou manteiga, em versão não vegana)'
    ],
    preparo: [
      'Lave e seque a batata. Fure 6 a 8 vezes com um garfo: isso deixa o vapor escapar e evita que ela estoure.',
      'Use prato próprio para micro-ondas e siga o manual do aparelho. Não use alumínio nem recipiente fechado.',
      'Em aparelho de cerca de 900 W, comece com 4 minutos, vire com luva térmica e aqueça em incrementos de 1 minuto, normalmente mais 3 a 4 minutos, até uma faca atravessar o centro sem resistência. Potências e tamanhos diferentes exigem ajuste.',
      'Descanse 2 minutos; abra com utensílios e afaste o rosto do vapor. Tempere.'
    ],
    dicas: [
      'Se quiser finalizar no forno ou na air fryer, pincele azeite e use cerca de 200 °C por 5 a 10 minutos, observando o dourado-claro. Some esse tempo ao preparo.'
    ],
    ciencia: 'As micro-ondas agitam sobretudo as moléculas de água da própria batata (~80% do peso cru), gerando vapor interno que gelatiniza o amido em poucos minutos — por isso os furos com garfo são essenciais para aliviar a pressão.'
  },
  {
    id: 'rosti',
    titulo: 'Rösti',
    resumo: 'Disco de batata ralada dourado na frigideira, crocante por fora e macio por dentro.',
    nivel: 'pratica',
    dificuldade: 2,
    categoria: 'assadas',
    tempo: 60,
    espera: '2 h ou uma noite na geladeira',
    rende: '2 a 3 porções',
    batata: 'Cerosa ou intermediária (ex.: Ágata, Monalisa)',
    tags: [
      'frigideira',
      'café da manhã',
      'sem glúten',
      'vegetariana'
    ],
    ingredientes: [
      '600 g de batatas',
      '3 colheres (sopa) de manteiga (ou metade manteiga, metade óleo)',
      'Sal e pimenta-do-reino a gosto'
    ],
    preparo: [
      'Cozinhe com casca até quase macia, cerca de 12 a 18 minutos depois de ferver, conforme o tamanho. Espalhe em recipiente raso e leve logo à geladeira; rale quando estiver fria.',
      'Descasque e rale no ralo grosso. Tempere com sal e pimenta.',
      'Aqueça 2 colheres (sopa) da gordura em uma frigideira antiaderente de 24 cm em fogo médio.',
      'Espalhe a batata, pressione levemente para formar um disco e cozinhe por 10 a 12 minutos, chacoalhando de vez em quando, até dourar embaixo.',
      'Deslize o rösti para um prato, cubra com a frigideira virada e vire tudo de uma vez.',
      'Junte o restante da gordura pela borda e doure o outro lado por 8 a 10 minutos.'
    ],
    ciencia: 'No descanso refrigerado após o pré-cozimento, a retrogradação reorganiza o amido em uma rede mais firme: a batata deixa de esfarelar no ralador, forma fios definidos e libera na medida certa o amido superficial que une o disco na frigideira.',
    tempoEspera: 120,
    dicas: [
      'Não aperte demais o disco com a espátula: os fios precisam se tocar para grudar, mas sem virar uma massa compacta.',
      'Use prato raso e seco, maior que a frigideira, e luva térmica na hora de virar.'
    ]
  },
  {
    id: 'caldo-verde',
    titulo: 'Caldo verde',
    resumo: 'Creme de batata com couve fininha, azeite e rodelas de linguiça.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'sopas',
    tempo: 60,
    rende: '6 porções',
    batata: 'Farinhenta',
    tags: [
      'sopa',
      'inverno',
      'festa junina',
      'sem glúten'
    ],
    ingredientes: [
      '1 kg de batatas farinhentas em pedaços',
      '1 cebola',
      '3 dentes de alho',
      '2 L de água',
      '1/3 de xícara de azeite, mais um pouco para servir',
      '1 maço de couve-manteiga (cerca de 250 g) em tiras finíssimas',
      '200 g de linguiça calabresa ou paio; confira se o produto exige cocção',
      'Sal a gosto'
    ],
    preparo: [
      'Cozinhe batatas, cebola e alho na água com sal por cerca de 25 minutos, até desmancharem.',
      'Desligue o fogo e bata com mixer mantendo a lâmina submersa, conforme o manual. Se usar liquidificador, deixe amornar e trabalhe em pequenas levas; nunca vede líquido fervente. Volte à panela e junte o azeite.',
      'Cozinhe a linguiça conforme a embalagem e depois doure as rodelas. Produto apenas defumado pode ainda exigir cozimento; não use só a cor como critério.',
      'Com o caldo fervendo, junte a couve e cozinhe só 3 a 5 minutos, para ela ficar verde viva.',
      'Sirva com rodelas de linguiça e um fio de azeite.'
    ],
    dicas: [
      'Para cortar a couve bem fina, enrole as folhas como um charuto e fatie com faca bem afiada.',
      'Se precisar evitar glúten, confira os rótulos de caldos, embutidos e laticínios usados e os utensílios compartilhados.'
    ],
    ciencia: 'Cozinhar a batata farinhenta até desmanchar dispersa o amido gelatinizado na água, criando corpo capaz de manter finas gotículas de azeite suspensas quando batido. A couve entra só no fim para preservar a cor verde da clorofila.'
  },
  {
    id: 'batata-acebolada',
    titulo: 'Batata acebolada na frigideira',
    resumo: 'Rodelas de batata crua cozidas e douradas na mesma frigideira, com cebola.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'assadas',
    tempo: 35,
    rende: '4 porções',
    batata: 'Cerosa ou intermediária',
    tags: [
      'frigideira',
      'acompanhamento',
      'sem glúten',
      'vegana'
    ],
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
    ciencia: 'Tampar no início retém o vapor da própria batata para gelatinizar o amido das rodelas a cerca de 100 °C. Destampar em seguida deixa a água evaporar para que a superfície alcance a faixa da reação de Maillard e doure junto com os açúcares da cebola.',
    dicas: [
      'Corte rodelas da mesma espessura para cozinharem por igual enquanto a frigideira está tampada.',
      'Entrar com a cebola só na segunda metade evita que ela queime antes de a batata dourar.'
    ]
  },
  {
    id: 'salada-batata-alema',
    titulo: 'Salada de batata alemã',
    resumo: 'Sem maionese: batata morna com vinagrete quente de bacon, cebola e mostarda.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'saladas',
    tempo: 50,
    espera: '20 min para absorver o tempero',
    rende: '4 a 6 porções',
    batata: 'Cerosa',
    tags: [
      'salada',
      'churrasco',
      'sem glúten'
    ],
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
      'Descanse 20 minutos para o tempero se distribuir, ajuste o sal e finalize com bacon e cebolinha. Sirva em seguida ou refrigere; o descanso não autoriza deixar a salada horas na bancada.'
    ],
    ciencia: 'Batatas cerosas têm mais água e células que permanecem unidas após o cozimento. Ao receber o vinagrete ainda mornas, absorvem acidez e sal antes que o resfriamento reorganize o amido, enquanto a mostarda ajuda a emulsionar caldo e gordura.',
    dicas: [
      'Se precisar evitar glúten, confira os rótulos de caldos, embutidos e laticínios usados e os utensílios compartilhados.'
    ],
    tempoEspera: 20
  },
  {
    id: 'chips-forno',
    titulo: 'Chips de batata no forno',
    resumo: 'Lâminas finas, pouco óleo e crocância de pacote.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'fritas',
    tempo: 60,
    rende: '2 a 3 porções',
    batata: 'Farinhenta',
    tags: [
      'forno',
      'petisco',
      'sem glúten',
      'vegana'
    ],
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
    dicas: [
      'Use o protetor da mandolina. Retire cada fatia assim que atingir dourado-claro. Faça levas se não couberem sem sobrepor. O atalho de micro-ondas foi retirado por depender muito da potência e do suporte.'
    ],
    ciencia: 'Em lâminas de 1 a 2 mm, quase toda a espessura perde água no forno. Lavar retira o amido livre e os açúcares superficiais, ajudando a secar até estalar em dourado-claro antes de amargar.'
  },
  {
    id: 'escondidinho-carne-moida',
    titulo: 'Escondidinho de batata com carne moída',
    resumo: 'Carne moída refogada coberta por purê e queijo gratinado.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'principais',
    tempo: 90,
    rende: '6 porções',
    batata: 'Farinhenta',
    tags: [
      'forno',
      'prato único',
      'sem glúten'
    ],
    ingredientes: [
      {
        grupo: 'Purê',
        itens: [
          '1 kg de batatas',
          '3 colheres (sopa) de manteiga',
          '150 ml de leite quente',
          'Sal e noz-moscada'
        ]
      },
      {
        grupo: 'Recheio',
        itens: [
          '500 g de carne moída',
          '1 cebola picada e 1 colher (sopa) de óleo para refogar',
          '2 dentes de alho picados',
          '2 tomates picados (ou 1/2 xícara de molho de tomate)',
          '2 colheres (sopa) de cheiro-verde',
          'Sal e pimenta-do-reino'
        ]
      },
      {
        grupo: 'Cobertura',
        itens: [
          '150 g de muçarela ou parmesão ralado'
        ]
      }
    ],
    preparo: [
      'Prepare um purê com batatas, manteiga, leite, sal e noz-moscada (veja a receita “Purê de batata clássico”).',
      'Aqueça o óleo, refogue cebola e alho, junte a carne e cozinhe soltando os grumos. Verifique o centro completamente cozido; nesta versão, use 75 °C como alvo conservador com termômetro limpo.',
      'Acrescente o tomate e cozinhe por 10 minutos. Tempere e finalize com cheiro-verde.',
      'Em um refratário, espalhe a carne e cubra com o purê.',
      'Preaqueça a 200 °C. Cubra com queijo e asse por cerca de 20 minutos. Se montado com recheio frio, prolongue até o centro atingir 75 °C, sem confiar só no queijo dourado.'
    ],
    dicas: [
      'Se precisar evitar glúten, confira os rótulos de caldos, embutidos e laticínios usados e os utensílios compartilhados.',
      'O escondidinho clássico nordestino leva carne-seca dessalgada e desfiada sob purê de macaxeira (mandioca). A carne-seca também funciona com este purê de batata.'
    ],
    ciencia: 'A camada densa de purê funciona como isolante térmico sobre o molho da carne, retendo umidade e aromas lá embaixo enquanto o calor superior derrete e gratina as proteínas e gorduras do queijo.'
  },
  {
    id: 'latkes',
    titulo: 'Latkes (panquecas de batata ralada)',
    resumo: 'Panquequinhas de batata e cebola fritas até as bordas ficarem rendadas.',
    nivel: 'pratica',
    dificuldade: 2,
    categoria: 'petiscos',
    tempo: 60,
    rende: 'cerca de 12 unidades',
    batata: 'Farinhenta',
    tags: [
      'frigideira',
      'petisco',
      'vegetariana'
    ],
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
      'Aqueça 1 cm de óleo a 170–175 °C. Divida em cerca de 12 discos finos, com no máximo 1 cm de espessura, e frite em levas por cerca de 4 a 5 minutos de cada lado. Teste uma unidade: centro cozido, sem massa crua; alvo conservador de 75 °C no centro.',
      'Escorra sobre uma grade e sirva com creme azedo ou compota de maçã.'
    ],
    ciencia: 'Torcer a batata ralada retira a água livre que baixaria a temperatura do óleo, mas o pó branco decantado no fundo da tigela é amido puro da própria batata: devolvê-lo à mistura funciona como cola natural que firma o centro e dá bordas crocantes.',
    dicas: [
      'Rale e frite na sequência: batata crua ralada escurece em contato com o ar, embora o sabor não mude.',
      'Mantenha os discos rasos e o óleo entre 170 e 175 °C para cozinhar o centro antes de escurecer as bordas.'
    ]
  },
  {
    id: 'gratinado-batata-creme',
    titulo: 'Gratinado de batata no creme',
    resumo: 'Lâminas de batata cozidas lentamente no creme com alho e noz-moscada.',
    nivel: 'pratica',
    dificuldade: 2,
    categoria: 'assadas',
    tempo: 100,
    espera: '10 a 15 min de descanso antes de servir',
    rende: '6 porções',
    batata: 'Cerosa ou intermediária',
    tags: [
      'forno',
      'festa',
      'sem glúten',
      'vegetariana'
    ],
    ingredientes: [
      '1,2 kg de batatas',
      '500 ml de creme de leite fresco',
      '250 ml de leite',
      '2 dentes de alho',
      '1 colher (sopa) de manteiga',
      'Sal, pimenta-do-reino e noz-moscada',
      '100 g de queijo gruyère ou parmesão (opcional)'
    ],
    preparo: [
      'Preaqueça o forno a 160–170 °C. Esfregue um refratário com um dente de alho cortado e unte com manteiga.',
      'Fatie as batatas com 3 mm. Não lave as fatias: o amido da superfície vai engrossar o creme.',
      'Em uma panela, aqueça creme, leite, o outro dente de alho amassado, sal, pimenta e noz-moscada.',
      'Junte as batatas e cozinhe por 10 minutos em fogo baixo, mexendo com cuidado para não grudar.',
      'Transfira para o refratário, nivele e, se quiser, cubra com queijo.',
      'Asse por 50 a 60 minutos, até dourar e uma faca atravessar sem resistência. Descanse antes de servir.'
    ],
    tempoEspera: 15,
    dicas: [
      'O descanso fora do forno não é detalhe: ao amornar um pouco, o creme engrossado pelo amido firma e permite cortar fatias mais limpas.',
      'Forno brando evita que o laticínio talhe ou que o topo escureça antes de as lâminas amaciarem.'
    ],
    ciencia: 'Ao contrário das fritas, aqui não se lava a batata: o amido superficial das lâminas se dissolve no leite e no creme e gelatiniza durante o cozimento lento, espessando o líquido em um molho aveludado sem farinha.'
  },
  {
    id: 'batata-hasselback',
    titulo: 'Batata hasselback (sanfona)',
    resumo: 'Batata cortada em lâminas sem separar, que se abre no forno como uma sanfona dourada.',
    nivel: 'pratica',
    dificuldade: 2,
    categoria: 'assadas',
    tempo: 100,
    rende: '4 porções',
    batata: 'Média e alongada, farinhenta ou intermediária',
    tags: [
      'forno',
      'festa',
      'sem glúten',
      'vegetariana'
    ],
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
      'Asse mais 25 a 35 minutos, até uma faca alcançar o centro sem resistência e as lâminas ficarem dourado-claras. Polvilhe parmesão e ervas nos últimos 5 minutos.'
    ],
    dicas: [
      'Batatas de formato oval e base estável ficam paradas entre os cabos de colher e abrem as lâminas com mais regularidade.',
      'Regar com a gordura da própria assadeira na metade do forno ajuda a separar as fatias internas.'
    ],
    ciencia: 'Os cortes em sanfona deixam o calor e a gordura penetrarem entre dezenas de lâminas finas, somando bordas crocantes no topo com uma base inteira que mantém umidade e maciez.'
  },
  {
    id: 'batatas-bravas',
    titulo: 'Batatas bravas',
    resumo: 'Cubos crocantes com molho picante de páprica. Petisco de bar espanhol.',
    nivel: 'pratica',
    dificuldade: 2,
    categoria: 'petiscos',
    tempo: 70,
    rende: '4 porções',
    batata: 'Farinhenta',
    tags: [
      'petisco',
      'picante',
      'vegana'
    ],
    ingredientes: [
      {
        grupo: 'Batatas',
        itens: [
          '1 kg de batatas em cubos de 2 a 3 cm',
          'Óleo para fritar (ou 3 colheres (sopa) de azeite para o forno)',
          'Sal'
        ]
      },
      {
        grupo: 'Molho bravo',
        itens: [
          '2 colheres (sopa) de azeite',
          '1 colher (sopa) de farinha de trigo',
          '1 colher (sopa) de páprica doce',
          '1 colher (chá) de páprica picante ou pimenta-caiena',
          '250 ml de caldo de legumes',
          '1 colher (sopa) de vinagre de vinho ou de xerez',
          'Sal'
        ]
      }
    ],
    preparo: [
      'Cozinhe os cubos por 5 minutos em água fervente com sal. Escorra e seque bem.',
      'Frite em pequenas levas: primeiro a 150 °C por 6 a 8 minutos; escorra, depois finalize a 170–175 °C até dourado-claro. Para o forno, use azeite a 220 °C por 35 a 45 minutos, virando e testando o centro.',
      'Molho: aqueça o azeite, junte a farinha e mexa por 1 minuto.',
      'Abaixe o fogo, junte a páprica doce e a picante e mexa por 20 segundos (páprica queimada amarga).',
      'Acrescente o caldo aos poucos, mexendo, e cozinhe 3 a 5 minutos até engrossar. Junte o vinagre e acerte o sal.',
      'Sirva as batatas quentes com o molho por cima.'
    ],
    dicas: [
      'Se servir maionese de alho à parte, use maionese industrializada ou feita com ovo pasteurizado e mantenha refrigerada.'
    ],
    ciencia: 'A fervura rápida gelatiniza a camada externa dos cubos para selar e dourar melhor na fritura ou no forno. No molho, dourar brevemente a farinha no azeite (roux) envolve seus grânulos em gordura para engrossar o caldo sem empelotar.'
  },
  {
    id: 'papas-arrugadas',
    titulo: 'Papas arrugadas com mojo',
    resumo: 'Batatinhas cozidas em água muito salgada até a casca enrugar, com molho de pimentão.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'assadas',
    tempo: 60,
    rende: '4 porções',
    batata: 'Pequenas, com casca',
    tags: [
      'acompanhamento',
      'sem glúten',
      'vegana'
    ],
    ingredientes: [
      {
        grupo: 'Batatas',
        itens: [
          '1 kg de batatas pequenas com casca',
          '1 L de água',
          '120 g de sal grosso (sim, bastante)'
        ]
      },
      {
        grupo: 'Mojo vermelho',
        itens: [
          '1 pimentão vermelho assado e sem pele',
          '4 dentes de alho',
          '1 colher (chá) de cominho',
          '1 pimenta vermelha pequena (opcional)',
          '1/2 xícara de azeite',
          '3 colheres (sopa) de vinagre',
          'Sal'
        ]
      }
    ],
    preparo: [
      'Coloque as batatas em uma panela com a água e o sal. Cozinhe por 20 a 25 minutos, até ficarem macias.',
      'Escorra quase toda a água e volte a panela ao fogo baixo, destampada, chacoalhando até o restante evaporar.',
      'As cascas vão enrugar e ficar cobertas de uma película branca de sal.',
      'Mojo: bata pimentão, alho, cominho e pimenta; junte o vinagre e o azeite em fio até emulsionar. Acerte o sal.',
      'Sirva as batatas inteiras, com o mojo à parte.'
    ],
    dicas: [
      'A quantidade de sal é característica desta preparação e não uma recomendação nutricional. Sirva o molho à parte e ajuste a quantidade de crosta salgada ao gosto.',
      'Sobra de mojo (alho cru no azeite): pote fechado na geladeira e consumo em até 4 dias. Não deixe em temperatura ambiente.'
    ],
    ciencia: 'A salmoura concentrada cria pressão osmótica alta fora da batata: a água sai da superfície sem que o sal penetre em excesso na polpa protegida pela casca. Ao secar na panela, a água restante evapora e o sal cristaliza numa película fina.'
  },
  {
    id: 'papa-huancaina',
    titulo: 'Batata à huancaína',
    resumo: 'Fatias de batata cobertas por um creme de queijo e pimenta amarela.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'saladas',
    tempo: 45,
    rende: '4 porções',
    batata: 'Amarela e farinhenta',
    tags: [
      'entrada',
      'vegetariana',
      'picante'
    ],
    ingredientes: [
      '800 g de batatas, cozidas para a receita, descascadas e fatiadas',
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
      'Cozinhe e fatie as batatas; leve ao frio em recipiente raso se não servir logo. Refogue pimenta ou pimentão, cebola e alho no óleo por 5 minutos; deixe amornar antes de bater.',
      'Bata no liquidificador com o queijo, o leite e as bolachas até virar um creme espesso. Acerte o sal.',
      'Arrume folhas de alface em uma travessa e distribua as fatias de batata.',
      'Cubra com o molho e decore com ovos e azeitonas.'
    ],
    dicas: [
      'Mantenha o molho com queijo e leite refrigerado. Use ovos de decoração com clara e gema firmes.'
    ],
    ciencia: 'As proteínas do queijo fresco e do leite, combinadas ao amido gelatinizado das bolachas sob a agitação do liquidificador, estabilizam o óleo do refogado em uma emulsão cremosa e espessa a frio.'
  },
  {
    id: 'assadeira-batata-linguica',
    titulo: 'Batata com linguiça na assadeira',
    resumo: 'Jantar de uma assadeira só: batata, linguiça, cebola e pimentão.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'principais',
    tempo: 75,
    rende: '4 porções',
    batata: 'Farinhenta ou intermediária',
    tags: [
      'forno',
      'prato único',
      'sem glúten'
    ],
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
      'Misture batatas, cebola e pimentão com azeite, páprica, alho, sal e pimenta.',
      'Espalhe em uma assadeira grande e asse por 20 minutos.',
      'Junte a linguiça crua usando utensílio separado. Asse mais 25 a 35 minutos, virando; confira com termômetro no centro das peças. Nesta versão adotamos 75 °C como alvo conservador, não apenas cor dourada.',
      'Finalize com salsinha.'
    ],
    dicas: [
      'Se precisar evitar glúten, confira os rótulos de caldos, embutidos e laticínios usados e os utensílios compartilhados.'
    ],
    ciencia: 'A batata leva mais tempo para gelatinizar o centro no calor seco do que a linguiça leva para cozinhar; dar 20 minutos de vantagem aos vegetais sincroniza o ponto e aproveita a gordura liberada depois pela carne para conduzir calor.'
  },
  {
    id: 'batata-ao-curry',
    titulo: 'Batata ao curry (aloo masala)',
    resumo: 'Batatas em molho perfumado de tomate e especiarias. Vegana e cheia de sabor.',
    nivel: 'pratica',
    dificuldade: 2,
    categoria: 'principais',
    tempo: 50,
    rende: '4 porções',
    batata: 'Cerosa ou intermediária',
    tags: [
      'vegana',
      'sem glúten',
      'especiarias'
    ],
    ingredientes: [
      '700 g de batatas em cubos de 2 cm',
      '3 colheres (sopa) de óleo vegetal (use óleo para manter a versão vegana)',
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
    ],
    dicas: [
      'Separe todas as especiarias medidas antes de aquecer o óleo: em pó, elas queimam em poucos segundos se o fogo estiver alto.',
      'Esmagar levemente dois ou três cubos de batata contra a lateral da panela engrossa o molho sem precisar de farinha.'
    ],
    ciencia: 'Muitos compostos aromáticos do cominho, da cúrcuma e do coentro são lipossolúveis: aquecê-los primeiro no óleo (tadka) dissolve e espalha seus aromas pelo molho muito melhor do que se entrassem direto na água.'
  },
  {
    id: 'salada-batata-salmao-rucula',
    titulo: 'Salada de batata, salmão e rúcula',
    resumo: 'Cubos de batata e salmão cozido, com rúcula e molho de limão e mostarda.',
    nivel: 'pratica',
    dificuldade: 2,
    categoria: 'saladas',
    tempo: 50,
    rende: '4 porções',
    batata: 'Batata que mantém o formato depois de cozida',
    tags: [
      'salada',
      'peixe',
      'salmão',
      'rúcula',
      'sem maionese'
    ],
    ingredientes: [
      {
        grupo: 'Salada',
        itens: [
          '600 g de batata crua descascada, em cubos de 2 cm',
          '450 g de filé de salmão cru sem pele e sem espinhas, em peças de até 2 cm de espessura',
          '100 g de folhas de rúcula',
          '10 ml de azeite para o peixe',
          '2 g de sal para o peixe e a batata, ou menos',
          '20 g de alcaparras escorridas e enxaguadas (opcional)'
        ]
      },
      {
        grupo: 'Molho',
        itens: [
          '20 ml de azeite',
          '15 ml de suco de limão',
          '10 g de mostarda',
          '15 ml de água potável',
          'Pimenta-do-reino a gosto'
        ]
      }
    ],
    preparo: [
      'Mantenha o peixe cru refrigerado até o preparo. Separe tábua e utensílios para o peixe. Higienize a rúcula com produto próprio para hortaliças, na diluição e no tempo do rótulo; escorra bem. Não use detergente nas folhas.',
      'Cubra os cubos de batata com água potável, junte parte do sal e leve ao fogo. Depois que ferver, cozinhe suavemente por cerca de 12 a 18 minutos, até o centro ficar macio e os cubos conservarem o formato. Escorra.',
      'Enquanto a batata cozinha, aqueça uma frigideira com os 10 ml de azeite. Tempere o salmão com o restante do sal. Cozinhe em fogo médio, virando com espátula, por cerca de 8 a 12 minutos no total, conforme a espessura. Adote 75 °C no centro da parte mais espessa como alvo conservador desta ficha; não use apenas a cor como critério. Se necessário, reduza o fogo e prolongue a cocção.',
      'Passe o peixe pronto para um prato limpo, usando utensílio que não tenha tocado o peixe cru sem lavagem. Separe em lascas com um garfo e confira novamente a presença de espinhas.',
      'Misture os ingredientes do molho. Junte batata, peixe e alcaparras, se usar. Distribua a rúcula e tempere apenas a porção que será servida. Sirva logo, com o peixe cozido e a batata ainda mornos.'
    ],
    dicas: [
      'Formulação própria desta edição, sem teste em cozinha. Tempos e rendimento são estimativas; confirme o ponto do alimento e ajuste ao seu equipamento. Xícara: 240 ml; colher de sopa: 15 ml; colher de chá: 5 ml. Prefira as massas em gramas.',
      'Se o peixe estava congelado, descongele coberto na geladeira; esse intervalo é adicional aos 50 minutos. Não descongele na bancada.',
      'Para servir fria, resfrie prontamente peixe e batata em recipientes rasos separados na geladeira; acrescente folhas e molho na hora. Esse resfriamento é adicional e depende do equipamento.',
      'Contém peixe e mostarda. Confira os rótulos se houver alergias. O limão é tempero e não substitui a cocção do peixe.',
      'Sirva logo. Refrigere sobras prontamente em recipientes rasos, em geladeira a 4 °C ou menos; não deixe comida pronta por mais de 2 horas fora do frio. Reaqueça só a porção que vai consumir, até 75 °C no centro. Não foi validado prazo de validade doméstico para esta ficha.'
    ],
    ciencia: 'Em fervura suave, a batata firme cozinha o amido interno sem que a agitação mecânica quebre as bordas dos cubos. A mostarda fornece mucilagens e fosfolipídios que ajudam a emulsionar o azeite e o suco de limão do molho.'
  },
  {
    id: 'salada-batata-cara-iogurte',
    titulo: 'Salada de batata e cará com iogurte e ervas',
    resumo: 'Batata, cará, batata-doce e mandioquinha em cubos, com molho de iogurte natural.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'saladas',
    tempo: 70,
    rende: '6 porções como acompanhamento',
    batata: 'Firme depois de cozida',
    tags: [
      'salada',
      'cará',
      'iogurte',
      'ervas',
      'vegetariana'
    ],
    ingredientes: [
      {
        grupo: 'Vegetais',
        itens: [
          '400 g de batata inglesa crua descascada',
          '250 g de cará próprio para alimentação, cru e descascado',
          '200 g de batata-doce crua descascada',
          '200 g de mandioquinha-salsa crua descascada',
          '3 g de sal, ou menos'
        ]
      },
      {
        grupo: 'Molho',
        itens: [
          '170 g de iogurte natural integral pasteurizado',
          '15 ml de azeite',
          '10 g de mostarda',
          '5 g de hortelã picada',
          '5 g de salsinha picada',
          '5 g de cebolinha picada',
          'Pimenta-do-reino a gosto'
        ]
      }
    ],
    preparo: [
      'Use vegetais próprios para alimentação e sem deterioração. Lave antes de descascar e corte em cubos de aproximadamente 2 cm. Batata inglesa, batata-doce, cará e mandioquinha são ingredientes diferentes; mantenha-os separados para controlar a cocção.',
      'Em uma panela, cubra batata inglesa e cará com água potável e metade do sal. Cozinhe por aproximadamente 18 a 30 minutos após ferver, testando separadamente: o garfo precisa atravessar o centro sem resistência. Retire os cubos que amaciarem antes; não sirva cará ainda duro ou cru.',
      'Em outra panela, cozinhe a batata-doce com o restante do sal por cerca de 15 a 20 minutos após ferver. Acrescente a mandioquinha nos últimos 8 a 12 minutos. Teste os dois ingredientes e retire cada um ao ficar macio, antes de se desfazer.',
      'Escorra bem. Enquanto os vegetais perdem o excesso de vapor por 3 a 5 minutos, misture o iogurte frio com azeite, mostarda e ervas higienizadas. Mantenha o molho refrigerado até essa hora.',
      'Junte o molho aos cubos com delicadeza e sirva em seguida, morna. Para servir fria, resfrie os cubos prontamente na geladeira em recipiente raso e misture o molho só quando estiverem frios; esse intervalo não está incluído nos 70 minutos.'
    ],
    dicas: [
      'Formulação própria desta edição, sem teste em cozinha. Tempos e rendimento são estimativas; confirme o ponto do alimento e ajuste ao seu equipamento. Xícara: 240 ml; colher de sopa: 15 ml; colher de chá: 5 ml. Prefira as massas em gramas.',
      'Contém leite e mostarda. Não atribuímos propriedades nutricionais específicas a esta receita sem análise da preparação.',
      'Os tempos variam bastante entre lotes; cozinhar por tempo fixo não substitui testar cada ingrediente. Use cará comprado como alimento, sem identificar plantas por semelhança.',
      'Sirva logo. Refrigere sobras prontamente em recipientes rasos, em geladeira a 4 °C ou menos; não deixe comida pronta por mais de 2 horas fora do frio. Reaqueça só a porção que vai consumir, até 75 °C no centro. Não foi validado prazo de validade doméstico para esta ficha.'
    ],
    ciencia: 'Batata inglesa, cará, batata-doce e mandioquinha pertencem a famílias botânicas diferentes, com teores distintos de água, fibras e tipos de amido: cozinhar separado respeita a velocidade de amaciamento de cada um.'
  },
  {
    id: 'batata-ralada-cremosa-forno',
    titulo: 'Batata ralada cremosa ao forno',
    resumo: 'Batata em fios, cozida brevemente com leite e finalizada no forno com queijo.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'assadas',
    tempo: 75,
    rende: '6 porções como acompanhamento',
    batata: 'Batata firme, sem áreas verdes, ralada no preparo',
    tags: [
      'forno',
      'ralada',
      'queijo',
      'vegetariana'
    ],
    ingredientes: [
      '700 g de batata crua descascada',
      '350 ml de leite integral pasteurizado',
      '100 g de cebola picada',
      '6 g de alho picado (cerca de 2 dentes pequenos)',
      '100 g de queijo muçarela ralado (50 g na mistura e 50 g na cobertura)',
      '15 ml de azeite (10 ml para refogar e 5 ml para untar)',
      '3 g de sal, ou menos conforme o queijo',
      'Pimenta-do-reino e noz-moscada a gosto'
    ],
    preparo: [
      'Preaqueça o forno a 200 °C. Unte um refratário de aproximadamente 26 × 18 cm com os 5 ml de azeite. A camada da mistura deve ficar com cerca de 3 cm ou menos.',
      'Lave as batatas antes de descascar e rale no ralo grosso, usando o protetor do utensílio e mantendo os dedos afastados da lâmina. Rale perto da hora de cozinhar.',
      'Aqueça os 10 ml de azeite numa panela larga. Refogue a cebola por 4 a 5 minutos e o alho por mais 1 minuto, em fogo médio, sem queimar.',
      'Junte a batata ralada, o leite, o sal e os temperos. Cozinhe em fogo baixo por cerca de 8 a 12 minutos, mexendo o fundo, até os fios começarem a amaciar. Se engrossar antes de amaciar, reduza o fogo; não deixe o leite queimar.',
      'Desligue o fogo, misture 50 g do queijo e passe para o refratário. Cubra com os outros 50 g. Asse por aproximadamente 25 a 35 minutos, até os fios do centro ficarem macios e o topo dourado-claro. Prolongue se houver batata dura, sem queimar a cobertura.',
      'Retire com luvas térmicas, descanse 5 minutos e divida em seis porções.'
    ],
    dicas: [
      'Formulação própria desta edição, sem teste em cozinha. Tempos e rendimento são estimativas; confirme o ponto do alimento e ajuste ao seu equipamento. Xícara: 240 ml; colher de sopa: 15 ml; colher de chá: 5 ml. Prefira as massas em gramas.',
      'Contém leite. Esta versão usa muçarela e proporções próprias, sem reproduzir a ficha da fonte.',
      'O leite deve ser suficiente para manter a mistura úmida durante a etapa de panela; a necessidade varia com a batata. Esta formulação ainda precisa de teste culinário.',
      'Sirva logo. Refrigere sobras prontamente em recipientes rasos, em geladeira a 4 °C ou menos; não deixe comida pronta por mais de 2 horas fora do frio. Reaqueça só a porção que vai consumir, até 75 °C no centro. Não foi validado prazo de validade doméstico para esta ficha.'
    ],
    ciencia: 'Os fios de batata ralada liberam amido direto no leite durante os minutos de panela. Quando esse amido gelatiniza, transforma o leite em um creme espesso que envolve os fios e evita que ressequem no forno.'
  },
  {
    id: 'guisado-batata-agriao',
    titulo: 'Guisado de batata com agrião',
    resumo: 'Batata em pedaços com tomate e agrião, numa versão vegetal para servir com arroz e feijão.',
    nivel: 'pratica',
    dificuldade: 1,
    categoria: 'principais',
    tempo: 50,
    rende: '4 porções como acompanhamento',
    batata: 'Adequada ao cozimento, que conserve os pedaços',
    tags: [
      'panela',
      'agrião',
      'vegana',
      'sem fritura por imersão'
    ],
    ingredientes: [
      '800 g de batata crua descascada, em cubos de 2 cm',
      '200 g de agrião limpo, com folhas e talos tenros',
      '120 g de cebola picada',
      '200 g de tomate picado',
      '6 g de alho picado (cerca de 2 dentes pequenos)',
      '20 ml de azeite',
      '400 ml de água potável (comece com 300 ml e reserve 100 ml para ajustar)',
      '3 g de sal, ou menos',
      'Pimenta-do-reino a gosto'
    ],
    preparo: [
      'Lave e higienize o agrião com produto próprio para hortaliças conforme o rótulo. Separe as folhas dos talos tenros e pique os talos; descarte partes deterioradas. Lave a batata antes de descascar.',
      'Aqueça o azeite numa panela e refogue a cebola por 4 a 5 minutos. Acrescente o alho, mexa por 1 minuto e junte o tomate. Cozinhe por mais 4 minutos, sem queimar.',
      'Adicione a batata, os talos tenros, 300 ml de água e o sal. Tampe parcialmente e cozinhe em fervura suave por cerca de 15 a 25 minutos, mexendo ocasionalmente, até o centro da batata ficar macio. Acrescente parte dos 100 ml reservados se o fundo estiver secando.',
      'Junte as folhas de agrião e cozinhe por mais 3 a 5 minutos, mexendo. O prato deve ficar úmido, com os cubos ainda visíveis. Ajuste a pimenta e sirva quente.'
    ],
    dicas: [
      'Formulação própria desta edição, sem teste em cozinha. Tempos e rendimento são estimativas; confirme o ponto do alimento e ajuste ao seu equipamento. Xícara: 240 ml; colher de sopa: 15 ml; colher de chá: 5 ml. Prefira as massas em gramas.',
      'É uma adaptação autoral vegetal: a referência da FAO usa gordura de cordeiro. Não apresentamos esta ficha como reprodução da receita tradicional.',
      'É um acompanhamento; a sugestão de arroz e feijão não equivale a uma avaliação nutricional completa.',
      'Sirva logo. Refrigere sobras prontamente em recipientes rasos, em geladeira a 4 °C ou menos; não deixe comida pronta por mais de 2 horas fora do frio. Reaqueça só a porção que vai consumir, até 75 °C no centro. Não foi validado prazo de validade doméstico para esta ficha.'
    ],
    ciencia: 'A leve acidez do tomate ajuda a preservar a pectina das paredes celulares da batata, mantendo os cubos definidos no caldo, enquanto um pouco de amido superficial encorpa o molho. As folhas de agrião entram no fim para manter cor e textura.'
  },
  {
    id: 'panqueca-batata-peixe',
    titulo: 'Panqueca de batata com peixe',
    resumo: 'Discos de batata cozida e peixe desfiado, dourados na frigideira e terminados no forno.',
    nivel: 'pratica',
    dificuldade: 2,
    categoria: 'principais',
    tempo: 100,
    rende: '8 panquecas (4 porções de 2 unidades)',
    batata: 'Adequada para purê, bem escorrida',
    tags: [
      'peixe',
      'panqueca',
      'frigideira',
      'forno'
    ],
    ingredientes: [
      '500 g de batata cozida e espremida (comece com cerca de 600 g de batata crua descascada e pese 500 g depois de cozinhar)',
      '350 g de filé de peixe branco cru, sem pele e sem espinhas, em peças de até 2 cm de espessura',
      '1 ovo médio, cerca de 50 g sem casca',
      '60 g de farinha de trigo (50 g para a massa e 10 g para modelar)',
      '30 g de cebolinha picada',
      '30 ml de azeite, divididos entre duas levas',
      '50 ml de água potável para cozinhar o peixe',
      '3 g de sal, ou menos',
      'Pimenta-do-reino a gosto'
    ],
    preparo: [
      'Mantenha o peixe cru refrigerado até usar e separe seus utensílios dos usados em alimentos prontos. Cozinhe a batata descascada em cubos por cerca de 15 a 20 minutos após a água ferver, até o centro ficar macio. Escorra, esprema e pese 500 g.',
      'Em outra frigideira com tampa, coloque o peixe e os 50 ml de água. Cozinhe em fogo baixo por cerca de 8 a 15 minutos, virando com cuidado, até o centro da parte mais espessa alcançar 75 °C, alvo conservador desta ficha. Acrescente um pouco de água potável se necessário para não secar o fundo. Não confie só na cor.',
      'Passe o peixe para um prato limpo com utensílio limpo e desfaça em lascas com um garfo. Confira a presença de espinhas. Espalhe o peixe e a batata em camadas rasas para perderem o vapor por cerca de 5 minutos; não espere horas na bancada.',
      'Preaqueça o forno a 180 °C e prepare uma assadeira com papel próprio para forno. Misture batata, peixe, ovo, cebolinha, sal, pimenta e os 50 g de farinha. Não prove a massa crua.',
      'Use os 10 g de farinha restantes para ajudar a modelar oito discos de tamanho semelhante, com cerca de 9 cm de diâmetro e no máximo 1,5 cm de espessura. Se a massa não sustentar o formato, não force: a umidade varia e esta formulação ainda não foi testada em cozinha.',
      'Em frigideira antiaderente de aproximadamente 28 cm, aqueça metade do azeite em fogo médio. Doure quatro discos por cerca de 4 a 5 minutos de cada lado, sem queimar. Passe para a assadeira e repita com o azeite e os discos restantes. Não empilhe as unidades.',
      'Leve ao forno por aproximadamente 10 a 15 minutos, ou o necessário para que o centro das unidades alcance 75 °C e a massa esteja cozida, sem farinha crua. Faça a medição em uma das unidades mais grossas; prolongue em fogo moderado sem escurecer demais. Sirva logo.'
    ],
    dicas: [
      'Formulação própria desta edição, sem teste em cozinha. Tempos e rendimento são estimativas; confirme o ponto do alimento e ajuste ao seu equipamento. Xícara: 240 ml; colher de sopa: 15 ml; colher de chá: 5 ml. Prefira as massas em gramas.',
      'Contém peixe, ovo e trigo. A referência andina utiliza outros ingredientes locais; esta versão é própria, com ovo de galinha, peixe branco e quantidades diferentes.',
      'Os 100 minutos começam com peixe e batata crus. Se o peixe estava congelado, o descongelamento na geladeira é adicional.',
      'Sirva logo. Refrigere sobras prontamente em recipientes rasos, em geladeira a 4 °C ou menos; não deixe comida pronta por mais de 2 horas fora do frio. Reaqueça só a porção que vai consumir, até 75 °C no centro. Não foi validado prazo de validade doméstico para esta ficha.'
    ],
    ciencia: 'Deixar a batata espremida perder o vapor evita massa aguada. Na cocção, o amido da batata se soma à coagulação das proteínas do ovo e à pequena dose de farinha para dar estrutura aos discos dourados na frigideira e finalizados no forno.'
  }
);
