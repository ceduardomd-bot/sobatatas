/* Só Batatas — receitas COMPLEXAS
   Mesmo formato de receitas-praticas.js. Textos originais do projeto. */
'use strict';
window.RECEITAS = window.RECEITAS || [];

window.RECEITAS.push(
  {
    id: 'nhoque-batata',
    titulo: 'Nhoque de batata',
    resumo: 'Leve como nuvem: o segredo é batata seca e o mínimo de farinha.',
    nivel: 'complexa', dificuldade: 2, categoria: 'massas', tempo: 100,
    rende: '4 porções', batata: 'Farinhenta (ex.: Asterix)', origem: 'Itália',
    tags: ['massa', 'domingo', 'vegetariana', 'congela bem'],
    ingredientes: [
      { grupo: 'Massa', itens: [
        '1 kg de batatas farinhentas de tamanho parecido',
        'Cerca de 250 g de farinha de trigo (20 a 30% do peso da batata)',
        '1 gema (opcional, dá mais estrutura)',
        '1 colher (chá) de sal',
        'Noz-moscada'
      ] },
      { grupo: 'Manteiga e sálvia', itens: [
        '80 g de manteiga',
        '10 folhas de sálvia',
        'Parmesão ralado'
      ] }
    ],
    preparo: [
      'Asse as batatas inteiras, com casca, a 200 °C por cerca de 1 hora (ou cozinhe com casca em água). Assar deixa a batata mais seca, e batata seca pede menos farinha.',
      'Descasque ainda quentes e passe pelo espremedor diretamente sobre a bancada. Espalhe para o vapor sair por 5 a 10 minutos.',
      'Tempere com sal e noz-moscada, junte a gema e comece a acrescentar a farinha aos poucos.',
      'Misture com as mãos ou com um raspador, sem sovar, só até formar uma massa macia que não grude.',
      'Teste: cozinhe um pedacinho em água fervente. Se desmanchar, junte um pouco mais de farinha.',
      'Faça rolinhos de 2 cm de espessura e corte em pedaços de 2 cm. Se quiser, role sobre as costas de um garfo para criar ranhuras que seguram o molho.',
      'Cozinhe em água fervente com sal, em levas. Quando subirem à superfície, conte 30 a 60 segundos e retire com escumadeira.',
      'Molho: derreta a manteiga em fogo médio até espumar e ganhar cor de avelã, junte a sálvia e depois os nhoques, com uma concha da água do cozimento. Sirva com parmesão.'
    ],
    dicas: [
      'Para congelar: espalhe os nhoques crus em uma bandeja enfarinhada, congele e depois guarde em saco. Cozinhe direto do congelador.',
      'Sovar desenvolve glúten e deixa o nhoque borrachudo.'
    ],
    ciencia: 'Cada grama de água a mais na batata exige mais farinha para dar liga, e mais farinha significa nhoque mais pesado. Por isso a batata assada com casca, que perde água, dá o nhoque mais leve.'
  },
  {
    id: 'tortilla-espanhola',
    titulo: 'Tortilla espanhola',
    resumo: 'Omelete grossa de batatas confitadas no azeite, com centro suculento.',
    nivel: 'complexa', dificuldade: 2, categoria: 'principais', tempo: 60,
    rende: '4 a 6 porções', batata: 'Cerosa ou intermediária', origem: 'Espanha',
    tags: ['ovos', 'frigideira', 'sem glúten', 'vegetariana'],
    ingredientes: [
      '700 g de batatas',
      '1 cebola grande (opcional, e motivo de debates eternos na Espanha)',
      '6 ovos grandes',
      'Cerca de 400 ml de azeite para confitar (pode ser reaproveitado)',
      'Sal'
    ],
    preparo: [
      'Descasque e fatie as batatas em lâminas finas (cerca de 3 mm). Fatie a cebola.',
      'Aqueça o azeite em fogo médio-baixo e cozinhe batatas e cebola, borbulhando suavemente, por 20 a 25 minutos, até ficarem macias sem dourar.',
      'Escorra bem, reservando o azeite.',
      'Bata os ovos com sal, junte as batatas ainda quentes e deixe descansar 10 minutos.',
      'Aqueça 2 colheres (sopa) do azeite em uma frigideira de 22 a 24 cm, em fogo médio. Despeje a mistura e mexa as bordas por 1 minuto.',
      'Deixe firmar por 4 a 5 minutos, soltando as laterais com uma espátula.',
      'Cubra com um prato maior que a frigideira e vire de uma vez, segurando o cabo com um pano: pode escorrer azeite quente. Deslize a tortilla de volta e cozinhe mais 2 a 4 minutos.',
      'Sirva morna ou em temperatura ambiente.'
    ],
    dicas: [
      'Na Espanha muitos preferem o centro cremoso. Para crianças, gestantes e idosos, cozinhe até o centro ficar firme.',
      'O descanso das batatas no ovo é o passo que dá a textura uniforme.'
    ]
  },
  {
    id: 'batata-duchesse',
    titulo: 'Batatas duquesa',
    resumo: 'Rosetas de purê enriquecido com gemas, assadas até as pontas dourarem.',
    nivel: 'complexa', dificuldade: 2, categoria: 'pures', tempo: 70,
    rende: 'cerca de 24 rosetas', batata: 'Farinhenta', origem: 'França',
    tags: ['forno', 'festa', 'sem glúten', 'vegetariana'],
    ingredientes: [
      '1 kg de batatas farinhentas',
      '3 gemas',
      '60 g de manteiga',
      'Sal, noz-moscada e pimenta-do-reino branca',
      '1 ovo batido para pincelar'
    ],
    preparo: [
      'Cozinhe as batatas descascadas em pedaços até ficarem macias. Escorra.',
      'Seque na panela em fogo baixo por 2 minutos, mexendo. O purê precisa ficar firme.',
      'Passe pelo espremedor e incorpore a manteiga e as gemas. Tempere.',
      'Coloque em um saco de confeitar com bico pitanga grande e faça rosetas sobre uma assadeira forrada.',
      'Leve à geladeira por 15 minutos para firmar. Preaqueça o forno a 200 °C.',
      'Pincele delicadamente com ovo batido e asse por 15 a 20 minutos, até as pontas dourarem.'
    ],
    dicas: ['Dá para modelar com antecedência e congelar cru; asse direto do congelador, com alguns minutos a mais.']
  },
  {
    id: 'pommes-anna',
    titulo: 'Batatas Ana (pommes Anna)',
    resumo: 'Bolo de lâminas de batata em espiral, crocante por fora e macio por dentro.',
    nivel: 'complexa', dificuldade: 3, categoria: 'assadas', tempo: 110,
    rende: '6 porções', batata: 'Farinhenta ou intermediária', origem: 'França (século XIX)',
    tags: ['forno', 'técnica', 'sem glúten', 'vegetariana'],
    ingredientes: [
      '1,2 kg de batatas',
      '200 g de manteiga sem sal, para clarificar (rende cerca de 150 g), ou 150 g de ghee',
      'Sal e pimenta-do-reino',
      'Folhas de tomilho (opcional)'
    ],
    preparo: [
      'Clarifique a manteiga: derreta em fogo baixo e descarte a espuma e o soro leitoso do fundo. Preaqueça o forno a 200 °C.',
      'Descasque e fatie as batatas com 2 mm no fatiador. Não lave: o amido cola as camadas. Apenas seque com um pano.',
      'Pincele uma frigideira de ferro (ou que vá ao forno) de 24 cm com manteiga.',
      'Arrume a primeira camada em espiral, com as fatias sobrepostas. Esta camada será a face de cima do prato, então capriche.',
      'Continue as camadas, pincelando manteiga e temperando cada uma com sal, pimenta e, se usar, tomilho. Pressione com as mãos.',
      'Leve ao fogo médio por 8 a 10 minutos, para começar a dourar a base.',
      'Cubra com papel-manteiga e um peso (outra panela) e asse por 40 minutos. Retire o peso e asse mais 15 a 20 minutos.',
      'Descanse 5 minutos, escorra o excesso de gordura com cuidado e desenforme em um prato. Corte em fatias, como bolo.'
    ],
    ciencia: 'Sem lavar, o amido gelatiniza entre as lâminas e funciona como cola. A manteiga clarificada, sem os sólidos do leite, aguenta o calor alto sem queimar.'
  },
  {
    id: 'pommes-soufflees',
    titulo: 'Batatas suflê (pommes soufflées)',
    resumo: 'Lâminas que incham como pequenos balões dourados. Técnica de mestre, resultado mágico.',
    nivel: 'complexa', dificuldade: 3, categoria: 'fritas', tempo: 75,
    rende: '4 porções', batata: 'Farinhenta, grande e firme (ex.: Bintje, Asterix)', origem: 'França',
    tags: ['fritura', 'técnica', 'sem glúten', 'vegana'],
    ingredientes: [
      '4 batatas grandes',
      'Óleo para fritar, em duas panelas',
      'Sal fino'
    ],
    preparo: [
      'Corte as batatas em blocos retangulares ou ovais regulares e fatie com exatos 3 mm no fatiador. A espessura uniforme é tudo.',
      'Lave as fatias e seque muito bem.',
      'Prepare duas panelas de óleo, cada uma com termômetro: uma a 150–160 °C e outra a 190–200 °C.',
      'Frite poucas fatias por vez na panela mais fria, chacoalhando a panela sem parar para o óleo banhar as fatias, por 4 a 6 minutos.',
      'Quando as bordas começarem a formar bolhas, passe imediatamente para a panela quente. Em segundos elas devem inflar.',
      'Frite até dourar e escorra. As que não incharem viram ótimas batatas chips.',
      'As infladas podem esperar algumas horas e voltar ao óleo a 190 °C na hora de servir, para recuperar a crocância.'
    ],
    dicas: [
      'Duas panelas de óleo quente exigem cozinha livre, cabos virados para dentro e crianças longe.',
      'Mesmo profissionais perdem parte das fatias. Faça a mais.'
    ],
    ciencia: 'A primeira fritura forma nas duas faces uma película seca e firme, que deixa pouco vapor passar. No choque com o óleo muito quente, a água de dentro vira vapor mais depressa do que consegue escapar e separa as duas faces como um balão.'
  },
  {
    id: 'batatas-fondant',
    titulo: 'Batatas fondant',
    resumo: 'Cilindros de batata dourados na manteiga e cozidos no caldo até derreterem na boca.',
    nivel: 'complexa', dificuldade: 2, categoria: 'assadas', tempo: 60,
    rende: '4 porções', batata: 'Farinhenta ou intermediária, grande', origem: 'França',
    tags: ['forno', 'jantar especial', 'sem glúten'],
    ingredientes: [
      '4 batatas grandes',
      '2 colheres (sopa) de óleo',
      '60 g de manteiga',
      '4 dentes de alho amassados',
      '4 ramos de tomilho',
      '250 ml de caldo de galinha (ou de legumes)',
      'Sal'
    ],
    preparo: [
      'Preaqueça o forno a 200 °C. Descasque e corte as batatas em cilindros de 4 a 5 cm de altura (um aro cortador ajuda). Seque bem e salgue.',
      'Aqueça o óleo em uma frigideira que vá ao forno, em fogo médio-alto. Doure uma face plana por 5 a 6 minutos, até ficar marrom-dourada.',
      'Vire, junte manteiga, alho e tomilho e regue as batatas com a manteiga espumante por 2 minutos.',
      'Acrescente o caldo até a metade da altura das batatas.',
      'Leve ao forno por 25 a 35 minutos, regando de vez em quando, até uma faca entrar sem resistência e o caldo reduzir a um glacê brilhante.'
    ]
  },
  {
    id: 'pure-de-restaurante',
    titulo: 'Purê aveludado de restaurante',
    resumo: 'Textura de seda e manteiga em proporção generosa. O purê das cozinhas profissionais.',
    nivel: 'complexa', dificuldade: 2, categoria: 'pures', tempo: 70,
    rende: '6 porções', batata: 'Polpa amarela e firme (cerosa ou intermediária)',
    tags: ['purê', 'jantar especial', 'sem glúten', 'vegetariana'],
    ingredientes: [
      '1 kg de batatas de polpa amarela, de tamanho parecido',
      '250 a 500 g de manteiga gelada em cubos (sim: até metade do peso da batata; ajuste ao seu gosto)',
      '250 ml de leite integral quente',
      'Sal fino'
    ],
    preparo: [
      'Cozinhe as batatas inteiras, com casca, partindo de água fria com sal, em fervura suave, por 30 a 40 minutos. A casca impede que a batata encharque.',
      'Descasque ainda quentes (use um pano) e passe pelo espremedor ou passe-vite com disco fino.',
      'Volte o purê à panela em fogo baixo e mexa vigorosamente com uma espátula por 4 a 5 minutos para secar.',
      'Junte a manteiga gelada aos poucos, sempre mexendo com energia, esperando cada parte incorporar antes da próxima.',
      'Acrescente o leite quente em fio até a textura desejada.',
      'Para o acabamento de restaurante, passe por uma peneira fina, pressionando com uma espátula. Acerte o sal e sirva.'
    ],
    ciencia: 'Manteiga gelada, incorporada aos poucos com agitação, forma uma emulsão estável com a água e o amido do purê. Manteiga derretida tende a se separar e deixar o purê oleoso.'
  },
  {
    id: 'aligot',
    titulo: 'Aligot (purê de queijo que estica)',
    resumo: 'Purê com tanto queijo que forma fios longos e elásticos. Espetáculo de servir.',
    nivel: 'complexa', dificuldade: 2, categoria: 'pures', tempo: 50,
    rende: '4 a 6 porções', batata: 'Farinhenta', origem: 'França (planalto de Aubrac)',
    tags: ['purê', 'queijo', 'inverno', 'sem glúten', 'vegetariana'],
    ingredientes: [
      '1 kg de batatas farinhentas',
      '100 g de manteiga',
      '200 ml de creme de leite fresco',
      '2 dentes de alho amassados',
      '400 g de queijo fresco e elástico em tiras finas (o tradicional é a tomme fraîche; substitua por metade muçarela de boa qualidade e metade gruyère ou queijo meia-cura)',
      'Sal e pimenta-do-reino'
    ],
    preparo: [
      'Cozinhe as batatas descascadas e passe pelo espremedor.',
      'Aqueça o creme com o alho, sem ferver.',
      'Leve o purê a uma panela em fogo baixo, junte a manteiga e o creme e misture.',
      'Junte o queijo aos poucos, batendo com uma colher de pau em movimentos de “8” e levantando a massa.',
      'Continue por cerca de 10 minutos, até ficar liso, brilhante e formar fios longos ao levantar a colher.',
      'Tempere e sirva imediatamente: o aligot endurece ao esfriar.'
    ],
    dicas: ['Fogo alto demais separa a gordura do queijo. Paciência e fogo baixo.']
  },
  {
    id: 'croquete-batata',
    titulo: 'Croquete de batata',
    resumo: 'Cilindros cremosos por dentro, com casca dupla de panko que não estoura.',
    nivel: 'complexa', dificuldade: 2, categoria: 'petiscos', tempo: 80, espera: '1 h 20 min de geladeira (massa e croquetes)',
    rende: 'cerca de 30 unidades', batata: 'Farinhenta',
    tags: ['salgado', 'festa', 'fritura', 'vegetariana'],
    ingredientes: [
      { grupo: 'Massa', itens: [
        '600 g de batatas farinhentas',
        '2 gemas',
        '40 g de manteiga',
        '50 g de parmesão ralado',
        'Sal, noz-moscada e salsinha',
        '100 g de presunto picado (opcional; sem ele, a receita é vegetariana)'
      ] },
      { grupo: 'Empanamento', itens: [
        'Farinha de trigo',
        '2 ovos batidos',
        'Farinha panko ou de rosca',
        'Óleo para fritar'
      ] }
    ],
    preparo: [
      'Faça um purê bem seco: cozinhe, escorra, seque na panela e passe pelo espremedor.',
      'Misture gemas, manteiga, parmesão, temperos e presunto, se usar.',
      'Cubra com filme encostado na massa e leve à geladeira por 1 hora.',
      'Modele cilindros de cerca de 6 cm.',
      'Empane em farinha de trigo, ovo, panko, e de novo ovo e panko (casca dupla).',
      'Leve à geladeira por 20 minutos. Frite a 175–180 °C, em poucas unidades por vez, por 2 a 3 minutos.'
    ],
    dicas: ['Croquete estoura quando a massa está úmida ou o óleo está frio. Massa seca, casca dupla e óleo na temperatura resolvem.']
  },
  {
    id: 'pao-de-batata',
    titulo: 'Pão de batata recheado',
    resumo: 'Massa fofinha que dura macia por dias, recheada de requeijão ou frango.',
    nivel: 'complexa', dificuldade: 2, categoria: 'massas', tempo: 90, espera: '1 h 30 min de fermentação',
    rende: 'cerca de 20 pãezinhos', batata: 'Farinhenta',
    tags: ['pão', 'lanche', 'festa'],
    ingredientes: [
      { grupo: 'Massa', itens: [
        '300 g de batatas cozidas e espremidas, mornas',
        'Cerca de 500 g de farinha de trigo',
        '10 g de fermento biológico seco',
        '150 ml de leite morno (a batata já traz muita água)',
        '1 ovo',
        '60 ml de óleo (ou 50 g de manteiga)',
        '2 colheres (sopa) de açúcar',
        '10 g de sal'
      ] },
      { grupo: 'Recheio e acabamento', itens: [
        'Requeijão cremoso firme ou frango desfiado temperado',
        '1 gema batida com 1 colher (sopa) de leite'
      ] }
    ],
    preparo: [
      'Misture o leite morno, o fermento e o açúcar e espere 5 minutos.',
      'Junte batata, ovo, óleo e sal. Acrescente a farinha aos poucos até formar uma massa macia, ligeiramente pegajosa.',
      'Sove por 8 a 10 minutos, até ficar lisa e elástica.',
      'Cubra e deixe crescer até dobrar de volume (40 a 60 minutos).',
      'Divida em bolas de cerca de 50 g. Abra cada uma, recheie e feche bem, com a emenda para baixo.',
      'Arrume em assadeira untada e deixe crescer mais 30 minutos.',
      'Pincele a gema e asse a 180 °C por 20 a 25 minutos, até dourar.'
    ],
    ciencia: 'O amido gelatinizado da batata segura água dentro do miolo. Resultado: pão mais macio e que demora mais a ressecar.'
  },
  {
    id: 'pierogi',
    titulo: 'Pierogi de batata e queijo',
    resumo: 'Pasteizinhos cozidos de massa fina com recheio de batata, queijo fresco e cebola dourada.',
    nivel: 'complexa', dificuldade: 3, categoria: 'massas', tempo: 120,
    rende: 'cerca de 50 unidades', batata: 'Farinhenta', origem: 'Polônia',
    tags: ['massa', 'congela bem', 'vegetariana'],
    ingredientes: [
      { grupo: 'Massa', itens: [
        '500 g de farinha de trigo',
        '1 ovo',
        'Cerca de 250 ml de água morna',
        '2 colheres (sopa) de óleo ou manteiga derretida',
        '1 colher (chá) de sal'
      ] },
      { grupo: 'Recheio', itens: [
        '500 g de batatas cozidas e espremidas',
        '250 g de ricota fresca bem escorrida (substitui o queijo polonês twaróg)',
        '1 cebola grande picada, dourada em manteiga',
        'Sal e bastante pimenta-do-reino'
      ] },
      { grupo: 'Para servir', itens: ['1 cebola em tiras, dourada em manteiga', 'Creme azedo ou coalhada'] }
    ],
    preparo: [
      'Recheio: misture o purê ainda morno, a ricota e a cebola picada dourada. Tempere bem e deixe esfriar.',
      'Massa: misture farinha e sal, junte ovo e óleo e acrescente a água aos poucos até formar uma massa macia.',
      'Sove por 5 a 8 minutos até ficar lisa. Cubra e descanse 30 minutos.',
      'Abra a massa bem fina (cerca de 2 mm) e corte discos de 7 a 8 cm.',
      'Coloque 1 colher (sopa) rasa de recheio no centro, dobre em meia-lua e aperte bem as bordas, sem deixar ar dentro.',
      'Cozinhe em água fervente com sal, em levas. Quando subirem, conte 2 a 3 minutos e retire.',
      'Sirva com a cebola em tiras dourada e creme azedo. Se quiser, doure os pierogi cozidos na frigideira com manteiga.'
    ],
    dicas: ['Congele crus, separados em bandeja enfarinhada; depois guarde em saco e cozinhe direto do congelador.']
  },
  {
    id: 'causa-limena',
    titulo: 'Causa limenha',
    resumo: 'Terrina fria de purê temperado com limão e pimenta amarela, recheada de frango e abacate.',
    nivel: 'complexa', dificuldade: 2, categoria: 'saladas', tempo: 60, espera: '1 h na geladeira',
    rende: '6 porções', batata: 'Amarela e farinhenta (no Peru, a papa amarilla; aqui, Asterix ou outra de polpa amarelada e seca)', origem: 'Peru',
    tags: ['entrada', 'fria', 'sem glúten'],
    ingredientes: [
      { grupo: 'Massa de batata', itens: [
        '1 kg de batatas de polpa amarela e farinhenta',
        '3 a 4 colheres (sopa) de pasta de pimenta amarela (ají amarillo) ou pimenta amarela batida',
        'Suco de 2 limões',
        '1/3 de xícara de óleo',
        'Sal'
      ] },
      { grupo: 'Recheio e montagem', itens: [
        '2 xícaras de frango cozido desfiado (ou atum)',
        '1/2 xícara de maionese',
        '1 cebola roxa pequena bem picada',
        '2 abacates maduros em fatias, com gotas de limão',
        '2 ovos cozidos e azeitonas pretas para decorar'
      ] }
    ],
    preparo: [
      'Cozinhe as batatas, descasque e passe pelo espremedor ainda quentes. Deixe esfriar.',
      'Tempere o purê com a pasta de pimenta, o limão, o óleo e sal, até formar uma massa lisa e moldável.',
      'Misture frango, maionese e cebola.',
      'Forre uma forma (ou aro) com filme. Faça uma camada de batata, uma de frango, uma de abacate e termine com batata.',
      'Leve à geladeira por 1 hora, desenforme e decore com ovos e azeitonas.'
    ],
    dicas: ['Prato frio com frango e maionese: mantenha na geladeira e não deixe mais de 2 horas fora dela. Consuma em até 2 dias.']
  },
  {
    id: 'batata-mil-folhas',
    titulo: 'Batata mil-folhas crocante',
    resumo: 'Dezenas de lâminas assadas, prensadas, cortadas em barras e fritas até cada camada estalar.',
    nivel: 'complexa', dificuldade: 3, categoria: 'fritas', tempo: 180, espera: '30 min para esfriar e 6 h (ou uma noite) prensando na geladeira',
    rende: 'cerca de 16 barras', batata: 'Farinhenta, grande',
    tags: ['técnica', 'festa', 'sem glúten', 'faça antes'],
    ingredientes: [
      '1,5 kg de batatas grandes',
      '150 g de manteiga clarificada ou gordura de pato derretida',
      '1 colher (chá) de sal fino',
      'Folhas de tomilho',
      'Óleo para fritar',
      'Sal em flocos para servir'
    ],
    preparo: [
      'Preaqueça o forno a 180 °C. Forre uma forma de bolo inglês com papel-manteiga, deixando sobras nas laterais.',
      'Descasque e fatie as batatas com 1 a 1,5 mm no fatiador.',
      'Em uma tigela, misture as fatias com a gordura, o sal e o tomilho, separando-as para todas ficarem untadas.',
      'Empilhe as fatias em camadas alinhadas e bem planas até encher a forma.',
      'Cubra com papel-manteiga e papel-alumínio e asse por 1h30 a 2h, até uma faca atravessar sem resistência.',
      'Deixe esfriar 30 minutos. Coloque outra forma por cima com pesos (latas) e leve à geladeira por pelo menos 6 horas.',
      'Desenforme, apare as bordas e corte em barras de cerca de 2,5 cm.',
      'Frite a 185–190 °C por 3 a 5 minutos, até dourar e as camadas ficarem visíveis. Finalize com sal em flocos.'
    ],
    dicas: ['O bloco prensado aguenta 3 dias na geladeira: a fritura final leva poucos minutos.']
  },
  {
    id: 'batata-frita-tres-cozimentos',
    titulo: 'Batata frita de três cozimentos',
    resumo: 'Cozida, frita em baixa temperatura e frita de novo: a casca mais crocante que uma batata pode ter.',
    nivel: 'complexa', dificuldade: 3, categoria: 'fritas', tempo: 120, espera: '2 h de resfriamento entre as etapas',
    rende: '4 a 6 porções', batata: 'Farinhenta, com alta matéria seca (ex.: Asterix)',
    tags: ['fritura', 'técnica', 'sem glúten', 'vegana'],
    ingredientes: [
      '1,5 kg de batatas farinhentas',
      'Óleo para fritar',
      'Sal fino'
    ],
    preparo: [
      'Corte palitos grossos, de 1,5 a 2 cm. Lave em água corrente por 5 minutos.',
      'Cozinhe em água em fervura bem suave até ficarem quase se desfazendo, com pequenas rachaduras na superfície (20 a 30 minutos).',
      'Retire com cuidado para uma grade e deixe secar e esfriar. Leve ao congelador por 1 hora para tirar umidade.',
      'Primeira fritura a 130–140 °C por 5 a 8 minutos, até formar uma película seca, sem cor. Escorra.',
      'Esfrie de novo (congelador por 1 hora).',
      'Segunda fritura a 180–190 °C por 4 a 7 minutos, até ficar dourado-claro, sem escurecer. Escorra e salgue.'
    ],
    dicas: [
      'Batata que sai do congelador pode ter gelo na superfície. Tire com papel-toalha e ponha no óleo aos poucos, em panela funda, com o óleo até no máximo a metade.',
      'Pare no dourado-claro: batata frita muito escura tem mais acrilamida.'
    ],
    ciencia: 'As rachaduras do cozimento em água viram pontos extras de crocância. No congelador, o ar frio e seco retira umidade da superfície. Cada etapa tira mais água da casca, que é o que a deixa vítrea e crocante.'
  },
  {
    id: 'knodel-batata',
    titulo: 'Bolinhos alemães de batata (Kartoffelknödel)',
    resumo: 'Bolinhos cozidos feitos de batata crua e cozida, com croutons no centro.',
    nivel: 'complexa', dificuldade: 3, categoria: 'massas', tempo: 80,
    rende: '8 bolinhos', batata: 'Farinhenta', origem: 'Alemanha (Francônia, na Baviera, e Turíngia)',
    tags: ['acompanhamento', 'assados', 'vegetariana'],
    ingredientes: [
      '1 kg de batatas farinhentas (metade será usada crua, metade cozida)',
      '1 colher (chá) de sal',
      'Noz-moscada',
      '1 fatia de pão de forma em cubinhos',
      '1 colher (sopa) de manteiga'
    ],
    preparo: [
      'Cozinhe metade das batatas com casca. Descasque e passe pelo espremedor ainda quentes.',
      'Enquanto isso, descasque e rale a outra metade no ralo fino.',
      'Coloque a batata crua ralada em um pano e torça com muita força, recolhendo o líquido em uma tigela.',
      'Deixe o líquido descansar 5 minutos, descarte a água e guarde o amido do fundo.',
      'Misture a batata crua espremida, o purê ainda quente, o amido, o sal e a noz-moscada até formar uma massa homogênea.',
      'Doure os cubinhos de pão na manteiga.',
      'Com as mãos molhadas, forme 8 bolas com 3 ou 4 croutons no centro de cada uma.',
      'Cozinhe em água com sal em fervura bem suave, sem borbulhas fortes, por 20 minutos. Sirva com molho de carne assada.'
    ],
    dicas: ['Meio a meio de batata crua e cozida é o jeito da Francônia. Na Turíngia usam cerca de 2/3 de batata crua, e o bolinho fica mais firme.'],
    ciencia: 'O purê quente cozinha parcialmente a batata crua e o amido extraído funciona como liga, sem farinha.'
  },
  {
    id: 'aloo-paratha',
    titulo: 'Aloo paratha (pão indiano recheado de batata)',
    resumo: 'Pão achatado de farinha integral recheado com batata temperada e dourado no ghee.',
    nivel: 'complexa', dificuldade: 2, categoria: 'massas', tempo: 75,
    rende: '6 unidades', batata: 'Farinhenta', origem: 'Índia (Punjab)',
    tags: ['pão', 'café da manhã', 'vegetariana', 'especiarias'],
    ingredientes: [
      { grupo: 'Massa', itens: [
        '2 xícaras (cerca de 260 g) de farinha de trigo integral fina',
        '1/2 colher (chá) de sal',
        '1 colher (sopa) de óleo',
        'Cerca de 3/4 de xícara de água morna'
      ] },
      { grupo: 'Recheio', itens: [
        '400 g de batatas cozidas e espremidas, frias',
        '1 pimenta verde bem picada',
        '1 colher (chá) de gengibre ralado',
        '1/2 colher (chá) de cominho em pó',
        '1/2 colher (chá) de garam masala',
        'Suco de 1/2 limão',
        '2 colheres (sopa) de coentro picado',
        'Sal'
      ] },
      { grupo: 'Para dourar', itens: ['Ghee ou manteiga'] }
    ],
    preparo: [
      'Massa: misture farinha, sal e óleo e junte a água aos poucos até formar uma massa macia. Sove 5 minutos e descanse 20 minutos coberta.',
      'Recheio: misture todos os ingredientes até não sobrar nenhum grumo (grumos rasgam a massa).',
      'Divida a massa e o recheio em 6 porções cada.',
      'Abra cada porção de massa em um disco de 10 cm, coloque o recheio no centro e feche como uma trouxinha. Achate.',
      'Polvilhe farinha e abra com cuidado até 15 a 18 cm.',
      'Aqueça uma frigideira ou chapa em fogo médio. Cozinhe 1 minuto de cada lado.',
      'Pincele ghee e pressione com uma espátula, virando, até surgirem manchas douradas dos dois lados.',
      'Sirva quente com iogurte natural e picles.'
    ]
  }
);
