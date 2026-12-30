/* Só Batatas: revisão editorial das 44 fichas incorporada em 25/12/2026.
   Seis fichas novas e nomes atuais preservados. Tempos e rendimentos estimados;
   sem teste culinário. Fontes e diferenças: REVISAO-RECEITAS-ANTIGAS.md. */
'use strict';
window.RECEITAS = window.RECEITAS || [];

window.RECEITAS.push(
  {
    id: 'nhoque-batata',
    titulo: 'Nhoque de batata',
    resumo: 'Leve como nuvem: o segredo é batata seca e o mínimo de farinha.',
    nivel: 'complexa',
    dificuldade: 2,
    categoria: 'massas',
    tempo: 130,
    rende: '4 porções',
    batata: 'Farinhenta (ex.: Asterix)',
    tags: [
      'massa',
      'domingo',
      'vegetariana',
      'congela bem'
    ],
    ingredientes: [
      {
        grupo: 'Massa',
        itens: [
          '1 kg de batatas farinhentas de tamanho parecido',
          'Cerca de 200 a 300 g de farinha de trigo para 1 kg de batata crua; pese e ajuste depois de assar',
          '1 gema (opcional, dá mais estrutura)',
          '1 colher (chá) de sal',
          'Noz-moscada'
        ]
      },
      {
        grupo: 'Manteiga e sálvia',
        itens: [
          '80 g de manteiga',
          '10 folhas de sálvia',
          'Parmesão ralado'
        ]
      }
    ],
    preparo: [
      'Asse as batatas inteiras, com casca, a 200 °C por cerca de 1 hora (ou cozinhe com casca em água). Assar deixa a batata mais seca, e batata seca pede menos farinha.',
      'Descasque ainda quentes e passe pelo espremedor diretamente sobre a bancada. Espalhe para o vapor sair por 5 a 10 minutos.',
      'Tempere com sal e noz-moscada, junte a gema e comece a acrescentar a farinha aos poucos.',
      'Misture com as mãos ou com um raspador, sem sovar, só até formar uma massa macia que não grude.',
      'Teste: cozinhe um pedacinho em água fervente. Se desmanchar, junte um pouco mais de farinha.',
      'Faça rolinhos de 2 cm de espessura e corte em pedaços de 2 cm. Se quiser, role sobre as costas de um garfo para criar ranhuras que seguram o molho.',
      'Cozinhe em água fervente com sal, em levas. Depois que subirem, cozinhe por mais 2 a 3 minutos e abra uma unidade para verificar o centro sem farinha crua. O tamanho das peças altera o tempo.',
      'Molho: derreta a manteiga em fogo médio até espumar e ganhar cor de avelã, junte a sálvia e depois os nhoques, com uma concha da água do cozimento. Sirva com parmesão.'
    ],
    dicas: [
      'Para congelar: espalhe os nhoques crus em uma bandeja enfarinhada, congele e depois guarde em saco. Cozinhe direto do congelador.',
      'Misture só até dar liga, sem sovar longamente; faça a unidade de teste antes de modelar toda a massa.'
    ],
    ciencia: 'Assar com casca evapora água sem encharcar a polpa, e misturar sem sovar evita desenvolver demais a rede de glúten da farinha: com menos farinha e pouco glúten, o nhoque fica macio em vez de borrachudo.'
  },
  {
    id: 'tortilla-espanhola',
    titulo: 'Tortilla espanhola',
    resumo: 'Omelete de batatas em azeite, com centro completamente cozido.',
    nivel: 'complexa',
    dificuldade: 2,
    categoria: 'principais',
    tempo: 80,
    rende: '4 a 6 porções',
    batata: 'Cerosa ou intermediária',
    tags: [
      'ovos',
      'frigideira',
      'sem glúten',
      'vegetariana'
    ],
    ingredientes: [
      '700 g de batatas',
      '1 cebola grande (opcional)',
      '6 ovos grandes',
      'Cerca de 400 ml de azeite para confitar; escorra e reserve só o necessário para terminar a receita',
      'Sal'
    ],
    preparo: [
      'Descasque e fatie as batatas em lâminas finas (cerca de 3 mm). Fatie a cebola.',
      'Aqueça o azeite em fogo médio-baixo e cozinhe batatas e cebola, borbulhando suavemente, por 20 a 25 minutos, até ficarem macias sem dourar.',
      'Escorra bem, reservando o azeite.',
      'Bata os ovos com sal, junte as batatas ainda quentes e deixe descansar 10 minutos.',
      'Aqueça 2 colheres (sopa) do azeite em uma frigideira de 22 a 24 cm, em fogo médio. Despeje a mistura e mexa as bordas por 1 minuto.',
      'Deixe firmar por 4 a 5 minutos, soltando as laterais com uma espátula.',
      'Com luvas e prato firme maior que a frigideira, vire longe de óleo solto. Termine em fogo baixo por 4 a 8 minutos ou até o centro firmar, sem ovo líquido; alvo conservador de 75 °C no centro.',
      'Sirva logo após a cocção ou refrigere prontamente em porções rasas. Não deixe por horas na bancada.'
    ],
    dicas: [
      'Para esta versão doméstica, não sirva o centro cru. Tempos variam com espessura, frigideira e fogão; o centro é o critério.'
    ],
    ciencia: 'Confitar em azeite a temperatura moderada amacia as lâminas sem criar crosta dura. Misturar a batata ainda quente aos ovos batidos inicia uma leve pré-coagulação e faz o amido absorver parte do ovo antes de ir à frigideira.'
  },
  {
    id: 'batata-duchesse',
    titulo: 'Batatas duquesa',
    resumo: 'Rosetas de purê enriquecido com gemas, assadas até as pontas dourarem.',
    nivel: 'complexa',
    dificuldade: 2,
    categoria: 'pures',
    tempo: 70,
    rende: 'cerca de 24 rosetas',
    batata: 'Farinhenta',
    tags: [
      'forno',
      'festa',
      'sem glúten',
      'vegetariana'
    ],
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
    dicas: [
      'Dá para modelar com antecedência e congelar cru; asse direto do congelador, com alguns minutos a mais.',
      'As gemas e o ovo precisam cozinhar no centro das rosetas; não retire só pela cor das pontas. Faça uma unidade de teste.'
    ],
    espera: '15 min na geladeira',
    tempoEspera: 15,
    ciencia: 'Secar o purê no fogo remove a água livre para que as ranhuras do bico de confeitar não desmoronem. As gemas trazem gordura e proteínas que coagulam no forno, fixando o desenho das rosetas enquanto o topo doura.'
  },
  {
    id: 'pommes-anna',
    titulo: 'Batatas Ana (pommes Anna)',
    resumo: 'Bolo de lâminas de batata em espiral, crocante por fora e macio por dentro.',
    nivel: 'complexa',
    dificuldade: 3,
    categoria: 'assadas',
    tempo: 100,
    rende: '6 porções',
    batata: 'Farinhenta ou intermediária',
    tags: [
      'forno',
      'técnica',
      'sem glúten',
      'vegetariana'
    ],
    ingredientes: [
      '1,2 kg de batatas',
      '150 g de manteiga clarificada ou ghee; se clarificar em casa, comece com cerca de 200 g de manteiga e pese 150 g depois',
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
    ciencia: 'A manteiga clarificada (sem água nem sólidos do leite) suporta forno longo sem queimar tão cedo, enquanto o amido natural das fatias não lavadas, comprimido pelo peso, gelatiniza e une as lâminas como um bolo fatiável.',
    dicas: [
      'Só use frigideira, tampa e peso explicitamente próprios para forno. Não use latas fechadas como peso aquecido.'
    ]
  },
  {
    id: 'pommes-soufflees',
    titulo: 'Batatas suflê (pommes soufflées)',
    resumo: 'Lâminas de batata em duas frituras; adaptação experimental com temperatura limitada.',
    nivel: 'complexa',
    dificuldade: 3,
    categoria: 'fritas',
    tempo: 90,
    rende: '4 porções',
    batata: 'Farinhenta, grande e firme (ex.: Bintje, Asterix)',
    tags: [
      'fritura',
      'técnica',
      'sem glúten',
      'vegana'
    ],
    ingredientes: [
      '4 batatas grandes',
      'Óleo para fritar, em duas panelas',
      'Sal fino'
    ],
    preparo: [
      'Corte as batatas em blocos retangulares ou ovais regulares e fatie com exatos 3 mm no fatiador. A espessura uniforme é tudo.',
      'Lave as fatias e seque muito bem.',
      'Use panelas estáveis com termômetro: a primeira a 150–160 °C e a segunda a no máximo 175 °C. Esta é uma adaptação doméstica ainda sem teste de insuflação.',
      'Frite poucas fatias por vez na primeira panela por cerca de 4 a 6 minutos, movimentando-as com escumadeira seca. Não sacuda a panela de óleo quente.',
      'Transfira uma fatia de teste para a segunda panela. Se não inflar, termine como chips, até dourado-claro; não aumente a temperatura para forçar o resultado.',
      'Frite até dourar e escorra. As que não incharem viram ótimas batatas chips.',
      'Sirva em seguida. Não há instrução validada nesta revisão para guardar as fatias e fazer uma terceira fritura.'
    ],
    dicas: [
      'Duas panelas de óleo quente exigem cozinha livre, cabos virados para dentro e crianças longe.',
      'A textura inflada não está garantida nesta adaptação. Para um petisco previsível, prefira a receita de chips no forno.'
    ],
    ciencia: 'Na técnica clássica, a primeira fritura sela uma película flexível nas duas faces da fatia; ao passar para o óleo mais quente, a água restante no miolo vira vapor de repente e empurra as duas peles, inflando a lâmina.'
  },
  {
    id: 'batatas-fondant',
    titulo: 'Batatas fondant',
    resumo: 'Cilindros de batata dourados na manteiga e cozidos no caldo até derreterem na boca.',
    nivel: 'complexa',
    dificuldade: 2,
    categoria: 'assadas',
    tempo: 70,
    rende: '4 porções',
    batata: 'Farinhenta ou intermediária, grande',
    tags: [
      'forno',
      'jantar especial',
      'sem glúten'
    ],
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
      'Aqueça o óleo na frigideira própria para forno. Doure a primeira face por 5 a 6 minutos, até dourado-claro, sem queimar.',
      'Vire, junte manteiga, alho e tomilho e regue as batatas com a manteiga espumante por 2 minutos.',
      'Acrescente o caldo até a metade da altura das batatas.',
      'Leve ao forno por 25 a 35 minutos, regando de vez em quando, até uma faca entrar sem resistência e o caldo reduzir a um glacê brilhante.'
    ],
    dicas: [
      'Se precisar evitar glúten, confira os rótulos de caldos, embutidos e laticínios usados e os utensílios compartilhados.'
    ],
    ciencia: 'O preparo soma dois mecanismos: primeiro o calor seco na gordura cria crosta saborosa por reação de Maillard nas faces; depois o caldo no forno hidrata e gelatiniza lentamente o centro espesso enquanto reduz a um glacê.'
  },
  {
    id: 'pure-de-restaurante',
    titulo: 'Purê aveludado de restaurante',
    resumo: 'Textura de seda e manteiga em proporção generosa. O purê das cozinhas profissionais.',
    nivel: 'complexa',
    dificuldade: 2,
    categoria: 'pures',
    tempo: 70,
    rende: '6 porções',
    batata: 'Polpa amarela e firme (cerosa ou intermediária)',
    tags: [
      'purê',
      'jantar especial',
      'sem glúten',
      'vegetariana'
    ],
    ingredientes: [
      '1 kg de batatas de polpa amarela, de tamanho parecido',
      '250 g de manteiga em cubos (comece com 150 g e ajuste a riqueza ao gosto)',
      '250 ml de leite integral quente',
      'Sal fino'
    ],
    preparo: [
      'Cozinhe as batatas inteiras com casca, partindo de água fria com sal, por cerca de 30 a 40 minutos após ferver, conforme o tamanho. Teste o centro com faca.',
      'Descasque ainda quentes (use um pano) e passe pelo espremedor ou passe-vite com disco fino.',
      'Volte o purê à panela em fogo baixo e mexa vigorosamente com uma espátula por 4 a 5 minutos para secar.',
      'Junte a manteiga gelada aos poucos, sempre mexendo com energia, esperando cada parte incorporar antes da próxima.',
      'Acrescente o leite quente em fio até a textura desejada.',
      'Para o acabamento de restaurante, passe por uma peneira fina, pressionando com uma espátula. Acerte o sal e sirva.'
    ],
    ciencia: 'Cozinhar inteira com casca impede a entrada de água extra na polpa. Ao bater vigorosamente a manteiga fria em cubos no purê quente e seco, o amido e as proteínas ajudam a emulsionar grande quantidade de gordura sem separar.',
    dicas: [
      'Incorpore manteiga e leite aos poucos; a quantidade necessária depende da batata. Esta proporção é uma adaptação editorial, sem associação a chef ou restaurante específico.'
    ]
  },
  {
    id: 'aligot',
    titulo: 'Aligot (purê de queijo que estica)',
    resumo: 'Purê com tanto queijo que forma fios longos e elásticos. Espetáculo de servir.',
    nivel: 'complexa',
    dificuldade: 2,
    categoria: 'pures',
    tempo: 60,
    rende: '4 a 6 porções',
    batata: 'Farinhenta',
    tags: [
      'purê',
      'queijo',
      'inverno',
      'sem glúten',
      'vegetariana'
    ],
    ingredientes: [
      '1 kg de batatas farinhentas',
      '100 g de manteiga',
      '200 ml de creme de leite fresco',
      '2 dentes de alho amassados',
      '400 g de queijo em tiras: nesta versão, 200 g de muçarela e 200 g de gruyère ou queijo meia-cura',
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
    dicas: [
      'Fogo alto demais separa a gordura do queijo. Paciência e fogo baixo.'
    ],
    ciencia: 'Conforme o queijo derrete em fogo brando, suas proteínas (caseínas) se desenrolam e se alinham quando batidas e esticadas com a colher, entrelaçando-se com o purê emulsionado para formar os fios longos e elásticos.'
  },
  {
    id: 'croquete-batata',
    titulo: 'Croquete de batata',
    resumo: 'Cilindros cremosos por dentro, com casca dupla de panko que não estoura.',
    nivel: 'complexa',
    dificuldade: 2,
    categoria: 'petiscos',
    tempo: 90,
    espera: '1 h 20 min de geladeira (massa e croquetes)',
    rende: 'cerca de 30 unidades',
    batata: 'Farinhenta',
    tags: [
      'salgado',
      'festa',
      'fritura'
    ],
    ingredientes: [
      {
        grupo: 'Massa',
        itens: [
          '600 g de batatas farinhentas',
          '2 gemas',
          '40 g de manteiga',
          '50 g de parmesão ralado',
          'Sal, noz-moscada e salsinha',
          '100 g de presunto picado (opcional; sem ele, a receita é vegetariana)'
        ]
      },
      {
        grupo: 'Empanamento',
        itens: [
          '100 g de farinha de trigo, aproximadamente',
          '2 ovos batidos',
          '150 g de farinha panko ou de rosca, aproximadamente',
          'Óleo para fritar'
        ]
      }
    ],
    preparo: [
      'Faça um purê bem seco: cozinhe, escorra, seque na panela e passe pelo espremedor.',
      'Misture gemas, manteiga, parmesão, temperos e presunto, se usar.',
      'Distribua a massa em camada rasa, cubra e leve prontamente à geladeira por 1 hora, sem esperar esfriar totalmente na bancada.',
      'Divida em cerca de 30 porções iguais de aproximadamente 20 a 30 g, conforme a perda de água e o uso de presunto. Modele cilindros pequenos, sem fendas.',
      'Empane em farinha de trigo, ovo, panko, e de novo ovo e panko (casca dupla).',
      'Refrigere por 20 minutos. Frite a 170–175 °C em poucas unidades por vez por cerca de 4 a 6 minutos; teste uma unidade para confirmar centro cozido (alvo conservador de 75 °C), sem escurecer a casca.'
    ],
    dicas: [
      'Faça uma unidade de teste. Se abrir durante a fritura, pare e reveja a liga, as fendas e a temperatura; não há garantia de que empanar duas vezes impeça estouro.'
    ],
    tempoEspera: 80,
    ciencia: 'Resfriar a massa promove retrogradação do amido e solidifica a gordura da manteiga, permitindo modelar um purê cremoso. O empanamento duplo coagula rápido as proteínas do ovo no óleo quente, formando uma casca contínua que segura o recheio.'
  },
  {
    id: 'pao-de-batata',
    titulo: 'Pão de batata recheado',
    resumo: 'Pãezinhos com massa de batata e recheio de requeijão ou frango já cozido.',
    nivel: 'complexa',
    dificuldade: 2,
    categoria: 'massas',
    tempo: 80,
    espera: '1 h 30 min de fermentação',
    rende: 'cerca de 20 pãezinhos',
    batata: 'Farinhenta',
    tags: [
      'pão',
      'lanche',
      'festa'
    ],
    ingredientes: [
      {
        grupo: 'Massa',
        itens: [
          '300 g de batatas cozidas e espremidas, mornas',
          '500 a 600 g de farinha de trigo, acrescentada aos poucos',
          '10 g de fermento biológico seco',
          '120 ml de leite morno, mais 1 a 2 colheres se necessário',
          '1 ovo',
          '60 ml de óleo (ou 50 g de manteiga)',
          '2 colheres (sopa) de açúcar',
          '10 g de sal'
        ]
      },
      {
        grupo: 'Recheio e acabamento',
        itens: [
          '300 g de requeijão firme ou de frango cozido, desfiado e temperado, já frio',
          '1 gema batida com 1 colher de leite'
        ]
      }
    ],
    preparo: [
      'Misture o leite morno, não quente, com fermento e açúcar e espere 5 minutos. Se o leite queimar ao toque, deixe esfriar antes; siga a faixa indicada pelo fabricante do fermento.',
      'Junte batata, ovo, óleo e sal. Acrescente a farinha aos poucos até formar uma massa macia, ligeiramente pegajosa.',
      'Sove por 8 a 10 minutos, até ficar lisa e elástica.',
      'Cubra e deixe crescer até dobrar de volume (40 a 60 minutos).',
      'Divida a massa em 20 partes iguais, aproximadamente 55 a 60 g conforme a farinha usada. Abra, recheie cada uma com cerca de 15 g e feche bem, com a emenda para baixo.',
      'Arrume em assadeira untada e deixe crescer mais 30 minutos.',
      'Pincele a gema e asse em forno preaquecido a 180 °C por 20 a 25 minutos, até a massa cozinhar no centro. Se o recheio veio da geladeira, confira o centro a 75 °C; prolongue sem queimar por fora.'
    ],
    ciencia: 'O amido já gelatinizado da batata retém água dentro da massa de trigo, retardando o ressecamento e interferindo suavemente na rede de glúten — é por isso que o pão de batata tem miolo tão macio e úmido.',
    dicas: [
      'Pães com recheio perecível devem ser resfriados e refrigerados; não use a maciez da massa como sinal de segurança do recheio.',
      'Os 300 g são de batata já cozida. Se começar pela batata crua, some cerca de 30 a 45 minutos para cozinhar e resfriar antes da massa.'
    ],
    tempoEspera: 90
  },
  {
    id: 'pierogi',
    titulo: 'Pierogi de batata e queijo',
    resumo: 'Pasteizinhos cozidos de massa fina com recheio de batata, queijo fresco e cebola dourada.',
    nivel: 'complexa',
    dificuldade: 3,
    categoria: 'massas',
    tempo: 150,
    rende: 'cerca de 50 unidades',
    batata: 'Farinhenta',
    tags: [
      'massa',
      'congela bem',
      'vegetariana'
    ],
    ingredientes: [
      {
        grupo: 'Massa',
        itens: [
          '500 g de farinha de trigo',
          '1 ovo',
          'Cerca de 250 ml de água morna',
          '2 colheres (sopa) de óleo ou manteiga derretida',
          '1 colher (chá) de sal'
        ]
      },
      {
        grupo: 'Recheio',
        itens: [
          '500 g de batatas cozidas e espremidas',
          '250 g de ricota fresca bem escorrida',
          '1 cebola grande picada, dourada em manteiga',
          'Sal e bastante pimenta-do-reino'
        ]
      },
      {
        grupo: 'Para servir',
        itens: [
          'Cebola dourada em manteiga',
          'Creme azedo ou coalhada'
        ]
      }
    ],
    preparo: [
      'Misture batata, ricota e metade da cebola refogada. Tempere e leve em camada rasa à geladeira para esfriar, sem deixar horas na bancada.',
      'Massa: misture farinha e sal, junte ovo e óleo e acrescente a água aos poucos até formar uma massa macia.',
      'Sove por 5 a 8 minutos até ficar lisa. Cubra e descanse 30 minutos.',
      'Divida a massa em cerca de 40 partes. Abra discos de 9 a 10 cm e cerca de 2 mm, reaproveitando as aparas.',
      'Divida o recheio entre os discos, cerca de 20 g por unidade, deixando borda livre. Dobre, retire o ar e sele; não force recheio se a massa não fechar.',
      'Cozinhe em água fervente com sal em pequenas levas. Depois que subirem, conte cerca de 3 a 4 minutos e abra uma unidade para verificar a massa cozida; congelados exigem mais tempo.',
      'Sirva com a cebola dourada restante e creme azedo. Se quiser, doure os pierogi cozidos na frigideira com manteiga.'
    ],
    dicas: [
      'Congele crus, separados em bandeja enfarinhada; depois guarde em saco e cozinhe direto do congelador.',
      'Os 500 g são de batata já cozida. Se partir da crua, reserve tempo adicional para cozinhar e resfriar antes de montar.'
    ],
    ciencia: 'O descanso de 30 minutos relaxa a rede de glúten formada na sova, permitindo abrir discos finos de 2 mm sem que a massa encolha de volta e mantendo elasticidade suficiente para selar o vapor do recheio na fervura.'
  },
  {
    id: 'causa-limena',
    titulo: 'Causa limenha',
    resumo: 'Terrina fria de purê temperado com limão e pimenta amarela, recheada de frango e abacate.',
    nivel: 'complexa',
    dificuldade: 2,
    categoria: 'saladas',
    tempo: 60,
    espera: '1 h na geladeira',
    rende: '6 porções',
    batata: 'Amarela e farinhenta (no Peru, a papa amarilla; aqui, Asterix ou outra de polpa amarelada e seca)',
    tags: [
      'entrada',
      'fria',
      'sem glúten'
    ],
    ingredientes: [
      {
        grupo: 'Massa de batata',
        itens: [
          '1 kg de batatas de polpa amarela e farinhenta',
          '3 a 4 colheres (sopa) de pasta de pimenta amarela (ají amarillo) ou pimenta amarela batida',
          'Suco de 2 limões',
          '1/3 de xícara de óleo',
          'Sal'
        ]
      },
      {
        grupo: 'Recheio e montagem',
        itens: [
          '2 xícaras de frango cozido desfiado (ou atum)',
          '1/2 xícara de maionese',
          '1 cebola roxa pequena bem picada',
          '2 abacates maduros em fatias, com gotas de limão',
          '2 ovos cozidos e azeitonas pretas para decorar'
        ]
      }
    ],
    preparo: [
      'Cozinhe e esprema as batatas. Espalhe em recipiente raso e leve prontamente à geladeira para esfriar; mantenha o frango já cozido e o recheio também frios.',
      'Tempere o purê com a pasta de pimenta, o limão, o óleo e sal, até formar uma massa lisa e moldável.',
      'Misture frango, maionese e cebola.',
      'Forre uma forma (ou aro) com filme. Faça uma camada de batata, uma de frango, uma de abacate e termine com batata.',
      'Leve à geladeira por 1 hora, desenforme e decore com ovos e azeitonas.'
    ],
    dicas: [
      'Use maionese industrializada ou feita com ovo pasteurizado e ovos de decoração completamente cozidos. Monte com utensílios limpos e mantenha refrigerada até servir.',
      'Prato frio com frango e maionese: não deixe mais de 2 horas fora da geladeira.'
    ],
    tempoEspera: 60,
    ciencia: 'Batatas amarelas farinhentas espremidas e resfriadas formam uma matriz rica em amido que absorve a emulsão fria de óleo, suco de limão e pasta de pimenta, sustentando camadas firmes de corte limpo sem precisar de forno.'
  },
  {
    id: 'batata-mil-folhas',
    titulo: 'Batata mil-folhas crocante',
    resumo: 'Dezenas de lâminas assadas, prensadas, cortadas em barras e fritas até cada camada estalar.',
    nivel: 'complexa',
    dificuldade: 3,
    categoria: 'fritas',
    tempo: 180,
    espera: '30 min para esfriar e 6 h (ou uma noite) prensando na geladeira',
    rende: 'cerca de 16 barras',
    batata: 'Farinhenta, grande',
    tags: [
      'técnica',
      'festa',
      'sem glúten',
      'faça antes'
    ],
    ingredientes: [
      '1,5 kg de batatas grandes',
      '150 g de manteiga clarificada ou gordura de pato derretida',
      '1 colher (chá) de sal fino',
      'Folhas de tomilho',
      'Óleo para fritar',
      'Sal em flocos para servir'
    ],
    preparo: [
      'Preaqueça o forno a 180 °C. Forre uma forma metálica rasa de cerca de 25 × 20 cm; a camada de batata não deve ultrapassar cerca de 3 cm.',
      'Descasque e fatie as batatas com 1 a 1,5 mm no fatiador.',
      'Em uma tigela, misture as fatias com a gordura, o sal e o tomilho, separando-as para todas ficarem untadas.',
      'Empilhe as fatias em camadas alinhadas e bem planas até encher a forma.',
      'Cubra com papel-manteiga e papel-alumínio e asse por 1h30 a 2h, até uma faca atravessar sem resistência.',
      'Assim que terminar a cocção, inicie o resfriamento em recipiente raso na geladeira, sem esperar esfriar na bancada. Use termômetro: no centro, reduza de 60 para 10 °C em até 2 horas e depois a 4 °C. Se não puder controlar o resfriamento de um bloco, faça porções menores; não siga a etapa de prensagem sem esse controle.',
      'Quando completamente refrigerado, prense coberto com peso limpo, próprio para contato com alimentos, por pelo menos 6 horas na geladeira. Corte em 16 barras de tamanho semelhante.',
      'Frite a 170–175 °C em pequenas levas, por cerca de 4 a 6 minutos, até dourado-claro. Confira o centro a 75 °C ao reaquecer; se necessário, complete o aquecimento no forno sem escurecer a crosta.'
    ],
    dicas: [
      'Preparação de técnica avançada, dependente de resfriamento controlado; não foi validado prazo de três dias para o bloco nesta revisão.'
    ],
    tempoEspera: 390,
    ciencia: 'No forno coberto, o amido entre as lâminas gelatiniza na gordura. Ao resfriar sob peso, a retrogradação do amido e a solidificação da manteiga clarificada colam dezenas de camadas; na fritura final, as bordas se separam levemente e estalam.'
  },
  {
    id: 'batata-frita-tres-cozimentos',
    titulo: 'Batata frita de três cozimentos',
    resumo: 'Cozida, frita em baixa temperatura e frita de novo: a casca mais crocante que uma batata pode ter.',
    nivel: 'complexa',
    dificuldade: 3,
    categoria: 'fritas',
    tempo: 150,
    espera: '2 h de resfriamento entre as etapas',
    rende: '4 a 6 porções',
    batata: 'Farinhenta, com alta matéria seca (ex.: Asterix)',
    tags: [
      'fritura',
      'técnica',
      'sem glúten',
      'vegana'
    ],
    ingredientes: [
      '1,5 kg de batatas farinhentas',
      'Óleo para fritar',
      'Sal fino'
    ],
    preparo: [
      'Corte palitos grossos, de 1,5 a 2 cm. Lave em água corrente por 5 minutos.',
      'Cozinhe em água em fervura bem suave até ficarem quase se desfazendo, com pequenas rachaduras na superfície (20 a 30 minutos).',
      'Espalhe em grade ou bandeja rasa e leve ao frio prontamente. Congele por cerca de 1 hora. Antes do óleo, a superfície precisa estar seca, sem gelo solto nem água; não despeje produto com cristais no óleo.',
      'Primeira fritura a 130–140 °C por 5 a 8 minutos, até formar uma película seca, sem cor. Escorra.',
      'Repita o resfriamento rápido e congele por cerca de 1 hora; remova qualquer cristal solto e confirme a superfície seca antes de fritar.',
      'Finalize em pequenas levas a 170–175 °C por cerca de 4 a 7 minutos, até dourado-claro. Teste o centro e ajuste o tempo, sem elevar a temperatura para escurecer.'
    ],
    ciencia: 'As rachaduras do cozimento em água viram pontos extras de crocância. No congelador, o ar frio e seco retira umidade da superfície. Cada etapa tira mais água da casca, que é o que a deixa vítrea e crocante.',
    dicas: [
      'Batata que sai do congelador pode ter gelo na superfície. Tire com papel-toalha e ponha no óleo aos poucos, em panela funda, com o óleo até no máximo a metade.',
      'Pare no dourado-claro: batata frita muito escura tem mais acrilamida.'
    ],
    tempoEspera: 120
  },
  {
    id: 'knodel-batata',
    titulo: 'Bolinhos alemães de batata (Kartoffelknödel)',
    resumo: 'Bolinhos cozidos feitos de batata crua e cozida, com croutons no centro.',
    nivel: 'complexa',
    dificuldade: 3,
    categoria: 'massas',
    tempo: 100,
    rende: '8 bolinhos',
    batata: 'Farinhenta',
    origem: 'Alemanha (Francônia, na Baviera, e Turíngia)',
    tags: [
      'acompanhamento',
      'assados',
      'vegetariana'
    ],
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
    ciencia: 'Misturar batata cozida, batata crua bem espremida e o amido decantado equilibra leveza e estrutura: na água em fervura suave, o amido cru gelatiniza e firma o bolinho por dentro sem que borbulhas fortes desmanchem a superfície.',
    dicas: [
      'Meio a meio de batata crua e cozida é o jeito da Francônia. Na Turíngia usam cerca de 2/3 de batata crua, e o bolinho fica mais firme.',
      'Cozinhe primeiro um bolinho de teste; a liga varia com a batata. Abra para verificar que a parte ralada não está crua. Se desmanchar, esta proporção não funcionou para o lote: não sirva massa semicrua.'
    ]
  },
  {
    id: 'aloo-paratha',
    titulo: 'Aloo paratha (pão indiano recheado de batata)',
    resumo: 'Pão achatado de farinha integral recheado com batata temperada e dourado no ghee.',
    nivel: 'complexa',
    dificuldade: 2,
    categoria: 'massas',
    tempo: 100,
    rende: '6 unidades',
    batata: 'Farinhenta',
    tags: [
      'pão',
      'café da manhã',
      'vegetariana',
      'especiarias'
    ],
    ingredientes: [
      {
        grupo: 'Massa',
        itens: [
          '2 xícaras (cerca de 260 g) de farinha de trigo integral fina',
          '1/2 colher (chá) de sal',
          '1 colher (sopa) de óleo',
          'Cerca de 3/4 de xícara de água morna'
        ]
      },
      {
        grupo: 'Recheio',
        itens: [
          '400 g de batatas cozidas e espremidas, frias',
          '1 pimenta verde bem picada',
          '1 colher (chá) de gengibre ralado',
          '1/2 colher (chá) de cominho em pó',
          '1/2 colher (chá) de garam masala',
          'Suco de 1/2 limão',
          '2 colheres (sopa) de coentro picado',
          'Sal'
        ]
      },
      {
        grupo: 'Para dourar',
        itens: [
          'Ghee ou manteiga'
        ]
      }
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
    ],
    dicas: [
      'Use a batata já cozida e resfriada como indicada. Ao dobrar o pão, verifique massa sem faixa crua e recheio quente; ajuste a chama para não queimar por fora.',
      'Os 400 g são de batata já cozida e fria. Se partir da batata crua, reserve cerca de 30 a 45 minutos adicionais para cozinhar e resfriar.'
    ],
    ciencia: 'O recheio precisa estar frio, seco e sem grumos para ter plasticidade parecida com a da massa hidratada descansada: assim os dois esticam juntos sob o rolo sem rasgar o envelope de trigo integral.'
  },
  {
    id: 'rocambole-batata-frango',
    titulo: 'Rocambole de batata com frango e ricota',
    resumo: 'Massa de batata assada em uma camada fina, enrolada com recheio de frango e ricota.',
    nivel: 'complexa',
    dificuldade: 2,
    categoria: 'principais',
    tempo: 110,
    rende: '8 fatias (4 porções de 2 fatias)',
    batata: 'Adequada para purê; pese a batata depois de cozinhar',
    tags: [
      'forno',
      'frango',
      'ricota',
      'rocambole'
    ],
    ingredientes: [
      {
        grupo: 'Massa',
        itens: [
          '400 g de batata cozida e espremida (comece com cerca de 500 g de batata crua descascada e pese 400 g depois de cozinhar)',
          '3 ovos médios, cerca de 150 g sem casca',
          '100 g de farinha de trigo',
          '80 ml de leite pasteurizado',
          '20 ml de azeite (15 ml para a massa e 5 ml para untar)',
          '30 g de parmesão ralado',
          '3 g de sal, ou menos conforme o queijo'
        ]
      },
      {
        grupo: 'Recheio e acabamento',
        itens: [
          '300 g de frango já cozido e desfiado, mantido refrigerado até usar',
          '100 g de ricota pasteurizada e escorrida',
          '80 g de cebola picada',
          '100 g de tomate sem sementes, picado',
          '10 ml de azeite',
          '10 g de salsinha picada',
          '50 g de muçarela ralada',
          'Pimenta-do-reino a gosto'
        ]
      }
    ],
    preparo: [
      'Comece pelo recheio de frango já cozido: o tempo informado não inclui cozinhar frango cru. Lave as mãos e os utensílios. Cozinhe a batata descascada em cubos de 2 cm por cerca de 15 a 20 minutos após ferver, até o centro ficar macio. Escorra, esprema e pese 400 g; reserve eventual sobra para outro preparo.',
      'Preaqueça o forno a 200 °C. Forre uma assadeira de aproximadamente 30 × 40 cm com papel próprio para forno e unte com os 5 ml de azeite. Não use papel encerado.',
      'Deixe a batata perder o vapor por cerca de 5 minutos. Misture com leite, 15 ml de azeite, parmesão e sal. Incorpore os ovos e depois a farinha, até não haver farinha seca. Não prove a mistura crua.',
      'Espalhe uma camada uniforme na assadeira, com cerca de 6 a 8 mm. Asse por aproximadamente 22 a 30 minutos, até a massa firmar e cozinhar no centro, sem faixa de mistura crua. Adotamos 75 °C no centro como alvo conservador para a mistura com ovos; a massa também precisa estar efetivamente assada.',
      'Perto do fim desse tempo, aqueça os 10 ml de azeite em outra panela. Refogue a cebola por 4 minutos, acrescente o tomate e cozinhe por mais 3 a 5 minutos para reduzir o líquido. Junte o frango e a ricota; mexa até o recheio alcançar 75 °C no centro. Finalize com salsinha e pimenta.',
      'Com luvas térmicas, retire a assadeira e espere apenas 3 a 5 minutos para manusear. Passe a massa com o papel para uma superfície estável. Espalhe o recheio quente deixando cerca de 2 cm livres nas bordas. Enrole com ajuda do papel, retirando-o à medida que avança; o papel não deve ficar dentro do rocambole.',
      'Transfira com cuidado para uma assadeira, com a emenda voltada para baixo. Cubra com muçarela e aqueça a 200 °C por aproximadamente 10 a 20 minutos, até o centro estar a 75 °C e o queijo derreter, sem queimar. Descanse 5 minutos e corte em oito fatias.'
    ],
    dicas: [
      'Formulação própria desta edição, sem teste em cozinha. Tempos e rendimento são estimativas; confirme o ponto do alimento e ajuste ao seu equipamento. Xícara: 240 ml; colher de sopa: 15 ml; colher de chá: 5 ml. Prefira as massas em gramas.',
      'A camada fina facilita enrolar, mas a massa pode rachar: não há teste culinário que garanta o resultado desta proporção. Use papel próprio para forno como apoio e não force massa fria ou quebradiça.',
      'Contém trigo, ovos e leite. Use frango já completamente cozido e derivados pasteurizados.',
      'Sirva logo. Refrigere sobras prontamente em recipientes rasos, em geladeira a 4 °C ou menos; não deixe comida pronta por mais de 2 horas fora do frio. Reaqueça só a porção que vai consumir, até 75 °C no centro. Não foi validado prazo de validade doméstico para esta ficha.'
    ],
    ciencia: 'O amido da batata retém umidade enquanto as proteínas dos ovos e a pequena proporção de farinha formam uma folha flexível ao assar; enrolar ainda morno aproveita a elasticidade antes que o resfriamento deixe a camada quebradiça.'
  }
);
