# Revisão de conteúdo — 24/12/2026

Revisão factual e culinária feita pelo Claude depois da aplicação do visual do ChatGPT (que deixou esta revisão pendente). Cada tabela traz o que estava, o que ficou, o motivo e a fonte. As dúvidas não resolvidas foram mantidas sem alteração e estão listadas em cada parte.


---

## Revisão técnico-culinária — receitas práticas (js/dados/receitas-praticas.js)

Data: 24/12/2026. 28 receitas revisadas; 25 alteradas, 3 sem alteração.
Verificador: `python -I ferramentas/verificar.py` → "Tudo certo: 10 páginas e 44 receitas verificadas."
Sintaxe: arquivo executado com Deno (stub de `window`) → 28 receitas carregadas, sem erro.

## Alterações

| receita (id) | o que estava | o que ficou | motivo | fonte (quando for fato) |
|---|---|---|---|---|
| batata-cozida-perfeita | sal: "1 colher (sopa) ... (cerca de 10 g/L)" | "2 colheres (chá) ... (cerca de 10 g/L)" | 1 colher (sopa) de sal fino pesa ~15–18 g; não batia com 10 g/L | densidade usual do sal fino (~6 g por colher de chá) |
| batata-cozida-perfeita | tempo 30 | tempo 40 | soma dos passos: ferver ~10 min + 12–30 min + 3 min + preparo | — |
| batata-cozida-perfeita | — | dica nova: cortar brotos e partes verdes; descartar batata muito verde ou amarga; cozimento não elimina a solanina | segurança (glicoalcaloides) | EFSA, parecer CONTAM 2020 (doi:10.2903/j.efsa.2020.6222): brotos e áreas verdes concentram glicoalcaloides; fervura reduz só 5–65 %. FSA (Reino Unido): retirar áreas verdes, danificadas ou brotadas |
| pure-classico | tempo 40; "cerca de 20 minutos" | tempo 45; "15 a 20 minutos depois de ferver" | deixar claro de onde conta o tempo; soma realista | — |
| batata-assada-alecrim | "até dourar bem" | "até dourar, sem deixar escurecer" | acrilamida | EU Reg. 2017/2158 (orientação de cor dourada-clara) |
| batata-smash | tempo 55 | tempo 65 | água fria até ferver + 15–20 + 5 secar + amassar + 25–30 forno ≈ 65 | — |
| batata-frita-caseira | sem espera | espera: "15 min entre as duas frituras (mais 30 min se deixar de molho)" | descansos não estavam registrados | — |
| batata-frita-caseira | segunda fritura 180–190 °C | 175–180 °C | acrilamida; dourar a 175–180 °C funciona para palito de 1 cm já pré-frito | Reg. (UE) 2017/2158, Anexo II: fritura abaixo de 175 °C para batata frita |
| batata-frita-caseira | ciência: segunda fritura forma crosta "antes que o interior absorva óleo demais" | explica gelatinização da superfície, firmeza no descanso e que boa parte do óleo entra no resfriamento fora da panela (escorrer logo) | afirmação imprecisa: a absorção de óleo ocorre principalmente depois de tirar do óleo | Bouchon, Aguilera & Pyle (2003), J. Food Sci.; Pedreschi et al. |
| batata-air-fryer | vinagre usado no passo opcional, ausente na lista | ingrediente "1 colher (sopa) de vinagre (opcional, para o pré-cozimento)" | coerência ingrediente/preparo | — |
| batata-air-fryer | "Tempere com sal (e páprica)"; "Asse ... sem lotar o cesto." | "(e páprica ou alho em pó, se usar)"; "... até dourar sem escurecer." | alho em pó listado e não usado; acrilamida | — |
| batata-saute | tempo 30; "até quase macias (8 a 10 minutos)" | tempo 35; "(6 a 8 minutos depois de ferver)" | cubos ficam quase macios em 6–8 min de fervura; soma realista | — |
| batata-saute | dica: "O azeite junto da manteiga evita que ela queime tão rápido." | o azeite não impede; queimam os sólidos do leite na mesma temperatura; fogo médio-alto ou manteiga clarificada (ghee) | mito culinário | testes comparativos (ex.: Ideas in Food 2015; The Takeout); McGee, On Food and Cooking (sólidos do leite e manteiga clarificada) |
| salada-batata-maionese | 1 colher de vinagre na lista, mas o preparo usa 1 na água + 1 para temperar | duas linhas: vinagre para a água do cozimento; vinagre ou limão para temperar | coerência ingrediente/preparo | — |
| salada-batata-maionese | "1 xícara de ervilhas" | "1 xícara de ervilhas frescas ou congeladas" | 2 min de cozimento só serve para fresca/congelada | — |
| salada-batata-maionese | "Deixe esfriar completamente."; espera "1 h na geladeira" | "Espalhe em uma assadeira para esfriar mais rápido e leve à geladeira assim que estiver fria (no máximo 2 horas fora dela)."; espera "30 a 40 min para esfriar e 1 h na geladeira" | segurança (resfriamento rápido) e tempo real | USDA FSIS: regra das 2 horas |
| salada-batata-maionese | aviso de maionese caseira para "crianças, gestantes e idosos" | acrescenta "(feita com ovo pasteurizado)" e "pessoas com imunidade baixa" | grupo de risco incompleto; explica por que a industrializada é mais segura | FDA/USDA: grupos de risco para Salmonella |
| batata-palha-caseira | "até dourar" | "até ficar dourado-claro (fios escuros amargam)" | fios finos escurecem rápido; acrilamida | Reg. (UE) 2017/2158 |
| batata-assada-recheada | tempo 80 | tempo 90 | 60–75 min de forno + abrir/rechear + 5–8 min + bacon | — |
| batata-assada-recheada | atalho: "8 a 10 minutos no micro-ondas" (para 4 batatas grandes) | cerca de 5 min por batata grande (4 batatas: 18 a 20 min), depois 15 min de forno | 8–10 min não cozinham 1,2 kg de batata | — |
| batata-assada-recheada | — | dica nova: sobras na geladeira em até 2 horas, sem papel-alumínio; batata assada morna e embrulhada já causou surto de botulismo | segurança (C. botulinum) | Angulo et al., "A large outbreak of botulism: the hazardous baked potato", J. Infect. Dis. 1998 (PubMed 9652437); UC ANR Master Food Preservers |
| batata-ao-murro | louro "ou alecrim" na lista, só louro no preparo | "o louro (ou alecrim)" no passo | coerência | — |
| sopa-creme-batata-alho-poro | tempo 45 | tempo 50 | refogado 10 + ferver 1,2 L + 20 + bater | — |
| sopa-creme-batata-alho-poro | caldo "de legumes ou de frango" com tag vegetariana; azeite usado no fim sem estar na lista | "de legumes (ou de frango, se não precisar ser vegetariana)"; "Cebolinha e azeite para servir" | coerência com a tag e com o preparo | — |
| sopa-creme-batata-alho-poro | vichyssoise: "gele por algumas horas" | "esfrie a panela rápido (dentro de uma bacia com água e gelo), gele..." | segurança: sopa espessa esfriando devagar favorece Clostridium perfringens | USDA FSIS (resfriar porções grandes rapidamente) |
| bolinho-batata-queijo | sem espera, embora exija batata cozida e fria | espera: "Cozinhar e esfriar as batatas antes (de preferência na véspera, guardadas na geladeira)" | tempo oculto não informado | — |
| rosti | batata "Farinhenta ou intermediária"; tempo 40 | "Cerosa ou intermediária (ex.: Ágata, Monalisa)"; tempo 45 | rösti de batata cozida pede firme/intermediária (farinhenta vira papa ao ralar); soma realista | recomendação suíça/alemã: "festkochende oder vorwiegend festkochende Kartoffeln" (t-online; Blick) |
| rosti | "2 colheres de gordura" | "2 colheres (sopa) da gordura" | unidade | — |
| caldo-verde | "Bata até virar um creme liso" | mixer; no liquidificador, em partes, até a metade e com a tampa segura por um pano | segurança com líquido fervente | — |
| salada-batata-alema | tempo 45 | tempo 50 | 20–25 min de cozimento + aquecer água + descascar/fatiar + bacon | — |
| escondidinho-carne-moida | "cozinhe em fogo alto até dourar" | "... até dourar e não restar nenhuma parte rosada" | segurança (carne moída) | USDA FSIS: carne moída a 71 °C (160 °F) |
| escondidinho-carne-moida | "Versão clássica nordestina: troque a carne moída por carne-seca" | o clássico nordestino é carne-seca com purê de macaxeira; a carne-seca também funciona com purê de batata | erro de fato: o clássico não é de batata | tradição culinária nordestina |
| latkes | "3 a 4 minutos de cada lado" | "..., até dourar sem escurecer" | ponto visual; acrilamida | — |
| batata-hasselback | alho ralado pincelado desde o início, 55–65 min a 220 °C | só manteiga e azeite na 1ª pincelada; alho entra na 2ª; pimenta usada no tempero | alho queima e amarga em uma hora a 220 °C; pimenta listada e não usada | — |
| batatas-bravas | "3 colheres de azeite"; 2ª fritura a 185 °C | "3 colheres (sopa)"; 175–180 °C, "até dourar, sem escurecer" | unidade; acrilamida | Reg. (UE) 2017/2158 |
| papas-arrugadas | "(ou 2 colheres de páprica)" | "ou em conserva (ou 1 colher (sopa) de páprica doce)" | unidade ausente; 2 colheres (sopa) de páprica para meia xícara de azeite é excessivo | — |
| papas-arrugadas | — | dica nova: sobra de mojo (alho cru no azeite) em pote fechado na geladeira, até 4 dias | segurança (alho em óleo, botulismo) | NCHFP/USDA: alho em óleo caseiro refrigerado e usado em até 4 dias |
| papa-huancaina | ingrediente "800 g de batatas cozidas, descascadas e fatiadas"; preparo sem cozimento; tempo 40 | "800 g de batatas"; passo novo de cozimento (20 a 25 min depois de ferver) e corte; tempo 45 | o tempo declarado não incluía o cozimento | — |
| assadeira-batata-linguica | alho picado no forno desde o início (50 min a 220 °C) | alho entra junto com a linguiça | alho queima | — |
| assadeira-batata-linguica | "asse ... até tudo dourar" | "... e a linguiça estar cozida por dentro, sem parte rosada" | segurança (linguiça toscana é carne suína crua) | USDA FSIS: carne suína moída a 71 °C |
| assadeira-batata-linguica | dica: a linguiça entra depois porque a gordura ajuda a dourar | entra depois porque cozinha mais rápido e ressecaria; a gordura ajuda a dourar | lógica invertida | — |
| batata-ao-curry | "óleo ou ghee" com tag e resumo veganos | "óleo (ou ghee, se não precisar ser vegana)" | ghee é derivado de leite | — |

## Conferido sem alteração

- batata-micro-ondas
- chips-forno
- gratinado-batata-creme

(Conferidos também, com alteração listada acima: as demais 25.)

## Dúvidas (não alterado)

- **Tags "vegetariana" com parmesão** (batata-smash, batata-hasselback, gratinado-batata-creme): o parmesão tradicional usa coalho animal. Vale decidir uma regra para o site (ex.: "use parmesão com coalho microbiano").
- **Batata para o gratinado dauphinois**: receitas francesas variam entre batata firme e farinhenta (Bintje). "Cerosa ou intermediária" ficou como estava.
- **Papas arrugadas, proporção de sal**: receitas canárias variam muito (de ~100 g a mais de 200 g por litro de água). 120 g/L é plausível; não há padrão único.
- **Origem das batatas bravas em Madri**: a atribuição é corrente, mas não achei fonte primária sólida.
- **"Batata morna absorve tempero melhor do que fria"** (salada-batata-maionese e salada-batata-alema): é observação culinária comum e plausível, mas não achei estudo que a confirme diretamente.
- **Batata-palha "por até 5 dias"**: prazo razoável para pote hermético, sem fonte técnica; o limite real é a rancificação do óleo.
- **Cor de fritura e acrilamida**: o limite de 175 °C do Reg. (UE) 2017/2158 vale para a indústria. Para uso doméstico usei 175–180 °C, um meio-termo com a crocância. Se quiser seguir à risca, use 175 °C.

## Fontes consultadas

- Regulamento (UE) 2017/2158, Anexo II, parte A — https://legislation.gov.uk/eur/2017/2158/annex/II/part/A
- EFSA CONTAM, glicoalcaloides em batata (2020) — https://www.efsa.europa.eu/en/news/glycoalkaloids-potatoes-public-health-risks-assessed ; https://pmc.ncbi.nlm.nih.gov/articles/PMC7417869
- FSA/COT, documento sobre o parecer EFSA — https://cot.food.gov.uk/sites/default/files/2020-08/made%20accessible%20TOX-2020-19%20EFSA%20glycoalkaloids.doc_accessibleinadobepro_0.pdf
- Surto de botulismo por batata assada — https://pubmed.ncbi.nlm.nih.gov/9652437/ ; https://ucanr.edu/site/uc-master-food-preservers-central-sierra/article/preserve-it-series-remove-foil-baked-potatoes
- Absorção de óleo no resfriamento — https://archive.reading.ac.uk/news-events/2001/May/pr328.html ; https://repositorio.uchile.cl/bitstream/handle/2250/120848/Pedreschi_Franco.pdf
- Manteiga com óleo — https://ideasinfood.com/2015/08/13/essential-observations-on-cooking-with-butter-and-oil/ ; https://thetakeout.com/1780082/mixing-oil-butter-change-smoke-point
- Rösti — https://www.t-online.de/leben/essen-und-trinken/id_67105818/kartoffelroesti-so-koennen-sie-roesti-selber-machen.html ; https://www.blick.ch/life/essen/genuss/kochbuchautor-weiss-wie-es-geht-meine-roesti-wird-immer-matschig-was-mache-ich-falsch-id19868794.html
- USDA FSIS: temperaturas mínimas e regra das 2 horas (conhecimento consolidado; não reaberto nesta sessão)

---

## Revisão técnico-culinária — receitas complexas (js/dados/receitas-complexas.js)

Data: 21/12/2026. 16 receitas revisadas; 10 alteradas, 6 sem alteração. Verificador: "Tudo certo: 10 páginas e 44 receitas verificadas." Conferência de sintaxe (colchetes, chaves, aspas e vírgulas) por script Python: sem erros.

## Alterações

| receita (id) | o que estava | o que ficou | motivo | fonte (quando for fato) |
|---|---|---|---|---|
| tortilla-espanhola | "Aqueça 2 colheres do azeite" | "2 colheres (sopa) do azeite" | Unidade inconsistente | — |
| tortilla-espanhola | "vire de uma vez" | acrescentado "segurando o cabo com um pano: pode escorrer azeite quente" | Segurança: a virada é o momento de risco de queimadura | — |
| pommes-anna | "150 g de manteiga clarificada (ou ghee)", mas o passo 1 manda clarificar | "200 g de manteiga sem sal, para clarificar (rende cerca de 150 g), ou 150 g de ghee" | Coerência: clarificar remove água e sólidos (cerca de 20% do peso), então é preciso partir de mais manteiga | Composição da manteiga: ~80% de gordura (McGee, *On Food and Cooking*, cap. sobre laticínios) |
| pommes-anna | tempo: 90 | tempo: 110 | Soma dos passos: clarificar/fatiar ~25 min, montar ~10, fogão 8–10, forno 55–60, descanso 5 | — |
| pommes-anna | "temperando a cada uma" (tomilho da lista não aparecia no preparo) | "temperando cada uma com sal, pimenta e, se usar, tomilho" | Ingrediente listado sem uso no preparo | — |
| pommes-soufflees | "Prepare duas panelas de óleo: …" | "…, cada uma com termômetro: …" | As duas temperaturas são o ponto crítico; sem termômetro não há como acertar | Temperaturas mantidas (150–160 °C e 190–200 °C): compatíveis com Wikipédia (150/190 °C) e McGee (175/195 °C) |
| pommes-soufflees | ciência: "película impermeável… sem ter por onde sair" | "película seca e firme, que deixa pouco vapor passar… vira vapor mais depressa do que consegue escapar" | A película não é impermeável; o vapor sai devagar, e é a diferença de velocidade que infla | McGee, *On Food and Cooking* (batatas suflê: a crosta das duas faces se separa pelo vapor) |
| croquete-batata | "100 g de presunto picado (opcional)" | "(opcional; sem ele, a receita é vegetariana)" | A receita tem a tag "vegetariana"; deixa claro quando ela vale | — |
| pao-de-batata | "240 ml de leite morno" | "150 ml de leite morno (a batata já traz muita água)" | Hidratação: 300 g de batata (~78% de água) + ovo + 240 ml de leite para ~500 g de farinha passa de 90% de líquido efetivo; a massa não fecharia com "cerca de 500 g" de farinha. Com 150 ml, a conta fecha e a farinha "aos poucos" faz o ajuste fino | Teor de água da batata ~77–80% (tabelas de composição, ex.: TACO/Unicamp) |
| pao-de-batata | "1 gema batida com 1 colher de leite" | "1 colher (sopa) de leite" | Unidade incompleta | — |
| pierogi | rende "cerca de 40 unidades"; "1 colher (chá) de recheio" | "cerca de 50 unidades"; "1 colher (sopa) rasa de recheio" | ~850 g de recheio ÷ 40 = 21 g por pastel, incompatível com 1 colher de chá (~5–8 g) e com discos de 7–8 cm; a massa de 500 g de farinha aberta a 2 mm dá ~50 discos com ~15 g de recheio cada | — |
| pierogi | Cebola: 1 no recheio (metade no recheio, "restante" para servir) e outra cebola no grupo "Para servir" | Recheio usa toda a cebola picada; "Para servir": "1 cebola em tiras, dourada em manteiga"; passo final "cebola em tiras dourada" | A cebola estava contada duas vezes e o recheio ficava com só meia cebola | — |
| causa-limena | batata: "Amarela e farinhenta" | "Amarela e farinhenta (no Peru, a papa amarilla; aqui, Asterix ou outra de polpa amarelada e seca)" | Faltava a batata de referência e o substituto no Brasil | Asterix: polpa amarelo-clara e boa matéria seca, apta a vários usos (Embrapa Hortaliças, estudos de aptidão culinária) |
| causa-limena | "1 kg de batatas de polpa amarela" | "…de polpa amarela e farinhenta" | Batata cerosa deixa a massa pegajosa e não molda | — |
| causa-limena | sem dicas | dica: manter na geladeira, não deixar mais de 2 horas fora, consumir em até 2 dias | Prato frio com frango e maionese: risco real de multiplicação bacteriana | Regra das 2 horas (USDA FSIS; orientação também da Anvisa para alimentos perecíveis) |
| batata-mil-folhas | tempo: 150; espera: "6 h ou uma noite prensando na geladeira" | tempo: 180; espera: "30 min para esfriar e 6 h (ou uma noite) prensando na geladeira" | Só o forno leva 90–120 min; somando fatiar/montar (~40) e cortar/fritar (~20), 150 não fechava. Os 30 min de esfriar estavam no preparo mas fora da espera | — |
| batata-frita-tres-cozimentos | batata: "Farinhenta, com alta matéria seca" | acrescentado "(ex.: Asterix)" | Variedade brasileira de referência para fritura | Asterix é das principais cultivares para palito pré-frito no Brasil (Embrapa Hortaliças) |
| batata-frita-tres-cozimentos | "até dourar" | "até ficar dourado-claro, sem escurecer" | Reduz acrilamida | Anvisa e FSA (Reino Unido, campanha "Go for Gold"): dourar sem escurecer |
| batata-frita-tres-cozimentos | sem dicas | 2 dicas: gelo da superfície ao sair do congelador (secar, pôr aos poucos, óleo no máximo até metade da panela) e acrilamida | Segurança: batata com gelo em óleo quente espirra e pode transbordar | — |
| batata-frita-tres-cozimentos | ciência: "O frio do congelador expulsa a umidade da superfície" | "No congelador, o ar frio e seco retira umidade da superfície" | "Expulsa" era impreciso: quem seca a superfície é o ar seco do congelador | — |
| knodel-batata | origem: "Alemanha (Baviera e Turíngia)" | "Alemanha (Francônia, na Baviera, e Turíngia)" | A proporção meio a meio (cru/cozido) é a da Francônia; na Turíngia usam ~2/3 de batata crua | Stiftung Warentest (test.de, "Kartoffelklöße im Test"); REWE, receita de Thüringer Klöße |
| knodel-batata | sem dicas | dica explicando meio a meio (Francônia) x 2/3 crua (Turíngia, mais firme) | Contexto da origem declarada | idem |

## Conferido sem alteração

- **nhoque-batata**: farinha a 25% do peso da batata (faixa usual de 20–30%); batata assada com casca para secar; Asterix como farinhenta; cozimento até subir + 30–60 s; congelamento cru em bandeja; sovar → glúten → nhoque borrachudo. Tempo 100 min plausível.
- **tortilla-espanhola** (fora as duas mudanças acima): 700 g de batata para 6 ovos em frigideira de 22–24 cm; confitar 20–25 min em fogo médio-baixo; descanso de 10 min; aviso de centro cremoso para crianças, gestantes e idosos já existia.
- **batata-duchesse**: 3 gemas e 60 g de manteiga por kg (proporção clássica); purê seco; 200 °C por 15–20 min; congelar cru. Tempo 70 min plausível.
- **pommes-soufflees** (fora as duas mudanças): fatias de 3 mm, 150–160 °C e depois 190–200 °C, refritar a 190 °C para servir, aviso de segurança com duas panelas — compatíveis com McGee e Wikipédia.
- **batatas-fondant**: cilindros de 4–5 cm, selar 5–6 min, regar na manteiga, caldo até metade, 200 °C por 25–35 min. Lista e preparo coerentes.
- **pure-de-restaurante**: 250–500 g de manteiga por kg está dentro do que é publicado para o purê de estilo Robuchon (de 250 g/kg, na receita do livro, até cerca de 1:2 nas versões mais citadas); 250 ml de leite; cozinhar com casca; peneira fina. A explicação de emulsão está correta.
- **aligot**: 400 g de queijo por kg de batata (faixa tradicional de 300–500 g); tomme fraîche e substitutos (muçarela + gruyère/meia-cura); Aubrac, no Maciço Central, correto.
- **croquete-batata** (fora a nota do presunto): purê seco, casca dupla, 175–180 °C, 2–3 min; rendimento de 30 unidades de ~6 cm coerente com ~800 g de massa.
- **pao-de-batata** (fora o leite): fermento seco 10 g (2%), sal 10 g (2%), 180 °C por 20–25 min, fermentações de 40–60 + 30 min (espera de 1 h 30 coerente). Ciência sobre retenção de água e retardo do ressecamento correta.
- **pierogi** (fora rendimento e cebola): massa de 500 g de farinha, 1 ovo, ~250 ml de água (hidratação usual); ricota como substituto do twaróg; origem Polônia.
- **aloo-paratha**: atta 260 g com ~180 ml de água (~69%, usual para farinha integral); recheio frio e sem grumos; Punjab correto.
- **batata-frita-tres-cozimentos**: cozimento suave até rachar, congelador 1 h, 130–140 °C, congelador 1 h, 180–190 °C — compatível com o método divulgado por Heston Blumenthal (fritura final a 180 °C) e com as variações citadas (130/140 °C e 180–200 °C).
- **knodel-batata**: amido do fundo do líquido como liga, fervura suave por 20 min, croutons no centro.
- Ortografia e nomes estrangeiros (pommes soufflées, pommes Anna, Kartoffelknödel, pierogi, aloo paratha, ají amarillo, tomme fraîche, twaróg): corretos em todo o arquivo.

## Dúvidas (não alteradas)

- **pommes-soufflees — lavar as fatias**: o texto manda lavar e secar. Há fontes que recomendam lavar e outras que não lavam (o amido de superfície ajudaria a formar a película). Não encontrei consenso; mantive.
- **knodel-batata — tag 'assados'**: os bolinhos são cozidos em água; a tag parece querer dizer "acompanha assados". Pode confundir um filtro por tag. Não alterei porque pode estar em uso no site.
- **aloo-paratha e pao-de-batata — tempo**: os ingredientes pedem batata já cozida e o tempo não inclui o cozimento (~25 min). Está coerente com a lista, mas o leitor pode subestimar o tempo total.
- **pure-de-restaurante — 500 g de manteiga**: o extremo da faixa é a versão "folclórica" do purê de Robuchon; a receita do próprio livro usa cerca de 250 g/kg. Mantive a faixa porque o texto já diz "ajuste ao seu gosto".
- **Batata esverdeada ou brotada**: nenhuma receita complexa traz o aviso. Todas descascam a batata (o que remove boa parte da solanina), por isso não acrescentei; se o site não tiver um aviso geral em outra página, vale ter um.
- **pao-de-batata — 150 ml de leite**: o valor vem da conta de hidratação e de receitas caseiras com proporção parecida, mas não foi testado. O passo "acrescente a farinha aos poucos" permite ajustar.

---

## Revisão de fatos e texto — páginas HTML do Só Batatas

Data: 24/12/2026. Só texto alterado; estrutura, classes, ids, links e atributos intactos. Não mexi em js/, css/, img/. Verificador (`ferramentas/verificar.py`): **"Tudo certo: 10 páginas e 44 receitas verificadas."**

## Correções

| Página | O que estava | O que ficou | Motivo | Fonte |
|---|---|---|---|---|
| ciencia.html | "A Tabela Brasileira de Composição de Alimentos (TACO/TBCA) traz valores semelhantes." | As tabelas brasileiras (TACO, da Unicamp, e TBCA, da USP) analisam amostras nacionais e trazem números um pouco diferentes: a TACO indica cerca de 64 kcal por 100 g de batata inglesa crua. | TACO e TBCA são tabelas diferentes (Unicamp e USP). Os valores também não são "semelhantes": a TACO dá 64 kcal e 14,7 g de carboidrato, e o USDA dá 77 kcal e 17,5 g. | TACO (secundária): https://www.tabelatacoonline.com.br/tabela-nutricional/ibge/batata-inglesa-crua ; TBCA: https://www.tbca.net.br/ |
| ciencia.html (acrilamida) | "No frio da geladeira, parte do amido vira açúcar…, o que aumenta a cor e o potencial de acrilamida… Se vieram da geladeira, prefira cozinhá-las em água." | Diz que no frio parte do amido pode virar açúcar. Explica que a orientação mudou: em 2023 a FSA britânica concluiu que guardar na geladeira de casa não aumenta de forma relevante o potencial de acrilamida, e a FDA ainda recomenda guardar fora. Mantém a regra do dourado-claro. | A orientação ficou desatualizada: a FSA mudou em 2023. A FDA mantém a recomendação antiga (página atualizada em 05/03/2024). | FSA: https://www.gov.uk/government/publications/acrylamide/acrylamide ; FDA: https://www.fda.gov/food/process-contaminants-food/acrylamide-and-diet-food-storage-and-food-preparation |
| cultivo.html (clima) | "temperaturas em torno de 15 a 20 °C; calor intenso (sobretudo noites quentes, acima de cerca de 25 °C no solo)" | "temperaturas médias em torno de 15 a 18 °C; noites quentes, acima de cerca de 22 °C, reduzem bastante a produção" | O texto misturava temperatura do solo com a da noite. A Embrapa dá 15 a 18 °C para a tuberização e diz que noites acima de 22 °C reduzem bastante a produção. | Embrapa, Sistema de Produção da Batata: https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1028425/1/SistemadeProducaodaBatata.pdf |
| cultivo.html (espaçamento) | "70 a 80 cm entre linhas" | "70 a 90 cm entre linhas (mais largo para batata de consumo)" | A Embrapa recomenda 80 a 90 cm para batata de consumo e 70 a 75 cm para batata-semente. | Embrapa, idem |
| cultivo.html (amontoa) | "cerca de 20 a 30 dias após a emergência" | "cerca de 25 a 30 dias após o plantio, quando as hastes têm 25 a 30 cm" | A Embrapa conta os dias a partir do plantio e usa a altura das hastes como referência. | Embrapa, idem |
| cultivo.html (safra da seca) | "Janeiro a abril" | "Janeiro a março" | A Embrapa diz que o plantio vai do fim de janeiro ao fim de março. | Embrapa, idem |
| cultivo.html (armazenamento comercial) | "por volta de 8 a 10 °C para batata destinada à fritura industrial" | "por volta de 10 °C, ou de 10 a 13 °C para chips" | A Embrapa diz que abaixo de 10 °C se acumulam açúcares redutores e que, para chips, a faixa ideal é de 10 a 13 °C. Logo, 8 °C contradiz o próprio motivo citado. | Embrapa, idem |
| cultivo.html (geladeira em casa) | "No frio da geladeira a batata fica adocicada e pode escurecer mais ao fritar. Se guardar lá, prefira cozinhar em água." | Explica que a orientação mudou: desde 2023 a FSA aceita a geladeira, porque não aumenta de forma relevante a acrilamida, e a FDA ainda recomenda guardar fora. Avisa que na geladeira a batata pode ficar um pouco adocicada. | Orientação desatualizada (FSA, 2023). | FSA e FDA, links acima |
| cultivo.html (produção mundial) | "cerca de 370 a 380 milhões de toneladas… (dados da FAO do início da década de 2020)" | "cerca de 390 milhões de toneladas de batata em 2024, segundo a FAO" | Atualizado e com o ano do dado. FAO: 375,9 Mt (2022), 386,7 Mt (2023), 390,4 Mt (2024). | FAOSTAT (via Our World in Data, CSV "Potatoes – Production", FAO 2025): https://ourworldindata.org/grapher/potato-production ; https://www.fao.org/faostat/ |
| cultivo.html (maiores produtores) | "seguidas por países como Ucrânia, Rússia e Estados Unidos" | "seguidas por Ucrânia, Estados Unidos e Rússia (FAO, 2024)" | Ordem de 2024: China 94,8; Índia 57,1; Ucrânia 21,1; EUA 19,1; Rússia 18,4 Mt. China e Índia somam 38,9%, o que confirma o "cerca de 40%". | Idem |
| cultivo.html (produção no Brasil) | "a produção fica na faixa de 4 milhões de toneladas por ano (IBGE)" | "foram cerca de 4,5 milhões de toneladas em 2025, segundo a Produção Agrícola Municipal do IBGE" | Atualizado e com o ano. IBGE/PAM: 3,93 Mt (2022), 4,19 (2023), 4,18 (2024), 4,49 (2025). | IBGE SIDRA, tabela 1612 (batata-inglesa, quantidade produzida): https://sidra.ibge.gov.br/tabela/1612 |
| cultivo.html (estados) | "(o maior, com cerca de um terço da produção)" | "(o maior, com cerca de um terço da produção em 2025, segundo o IBGE)" | Acrescentei o ano. MG teve 1,49 Mt de 4,49 Mt (33%). A ordem MG, PR, SP, RS, BA, GO, SC confere com 2025. | IBGE SIDRA 1612 |
| variedades.html (Ágata) | "É a mais vendida no país" | "É uma das mais plantadas no país" | Não achei dado de vendas. As fontes dizem "uma das mais plantadas"; Ágata e Monalisa somadas já passaram de 75% da área plantada. | Embrapa/artigos (busca); CEAGESP: https://ceagesp.gov.br/wp-content/uploads/2020/05/batata-2.pdf |
| variedades.html (Asterix) | "polpa creme" | "polpa amarelo-clara" | A CEAGESP descreve a Asterix com película vermelha e polpa amarelo-clara. | CEAGESP, idem |
| variedades.html (Monalisa) | "Casca amarela, polpa amarela" / "Cerosa a intermediária" | "Casca e polpa amarelo-claras" / "Cerosa" | A CEAGESP descreve a Monalisa com película e polpa amarelo-claras, polpa com "muita água", para cozinhar e assar. | CEAGESP, idem |
| variedades.html (BRS Ana) | "Casca vermelha, polpa creme" / "indicada para fritura" | "Casca vermelha e levemente áspera, polpa branca" / "(Embrapa, 2007) indicada para fritura em palitos" | A Embrapa descreve película vermelha levemente áspera e polpa branca, com 19,7% de matéria seca e aptidão para palitos. Foi lançada em 2007. | Embrapa: https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/872933/1/BRS-Ana-cultivar-de-batata-de-duplo-proposito.pdf ; https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/745975/1/brsana.pdf |
| variedades.html (Andes) | "só nos Andes há mais de 4 mil variedades" | "há mais de 4 mil variedades nativas, a maioria nos Andes" | O CIP fala em mais de 4.000 variedades, "a maioria" nos Andes, e não "só" nos Andes. | CIP: https://cipotato.org/potato/ |
| variedades.html (papa amarilla) | "polpa amarelo-intensa" | "polpa amarela intensa" | Português: a forma composta estava inadequada. | — |
| historia.html (séc. XVII–XVIII) | "Por ser parente de plantas tóxicas… e não constar da Bíblia, a batata desperta desconfiança." | "A batata desperta desconfiança: é parente de plantas tóxicas… e, segundo relatos da época, alguns a rejeitavam por não constar da Bíblia." | O argumento da Bíblia é anedótico (relatos da Escócia). Deixei de apresentá-lo como causa geral. | Salaman; Reader (já citados na página) |
| historia.html (1995) | "uma das primeiras plantas alimentares cultivadas no espaço" | "a NASA faz tubérculos de batata se formarem em órbita, a partir de mudas, e mostra que é possível produzir alimento no espaço" | O "uma das primeiras" não se confirma: já se cultivavam plantas em estações soviéticas antes. A NASA diz apenas que o experimento mostrou que alimentos comestíveis podem crescer no espaço. As batatas nasceram de mudas (explantes), não de tubérculos. | NASA STS-73: https://www.nasa.gov/mission/sts-73/ ; NTRS: https://ntrs.nasa.gov/citations/19980006143 |
| historia.html (2008) | "A ONU declara o Ano Internacional da Batata" | "É o Ano Internacional da Batata, proclamado pela ONU…" | A proclamação é de 2005 (resolução 60/191). 2008 foi o ano celebrado. | FAO: https://www.fao.org/ |
| historia.html (2024) | "data que no Peru já era o Dia Nacional da Batata." | "…já era o Dia Nacional da Batata desde 2005. A proposta foi peruana." | Acrescentei o ano e a origem. A resolução A/RES/78/123 da ONU, de dezembro de 2023, nasceu de proposta do Peru. O Dia Nacional foi criado em 2005 pela Resolução Suprema 009-2005-AG. | ONU: https://digitallibrary.un.org/record/4030832/files/A_RES_78_123-EN.pdf ; FAO: https://www.fao.org/newsroom/detail/fao-welcomes-decision-to-celebrate-international-day-of-potato-annually-on-may-30/en |
| curiosidades.html | Título "Liofilização inca" | "Liofilização andina" | O chuño é anterior aos incas, e o próprio texto fala em "povos andinos". | CIP |
| curiosidades.html | "Só nos Andes existem mais de 4 mil variedades nativas" | "Existem mais de 4 mil variedades nativas de batata, a maioria nos Andes" | Mesmo motivo do Atlas. | CIP: https://cipotato.org/potato/ |
| curiosidades.html (espaço) | "uma das primeiras plantas alimentares cultivadas no espaço" | "…se formaram em órbita e se mostraram parecidos com os cultivados na Terra" | A afirmação de primazia não se confirma. Os relatórios da NASA dizem que os tubérculos foram comparáveis aos do controle em terra. | NTRS: https://ntrs.nasa.gov/citations/19980006143 |
| curiosidades.html (escorbuto) | "Rica em vitamina C, a batata ajudou a reduzir o escorbuto em populações europeias que passaram a comê-la no inverno." | "A batata tem vitamina C e era comida o ano todo. Por isso, historiadores associam sua difusão à queda do escorbuto em partes da Europa." | Era uma relação causal afirmada sem fonte. Agora aparece como associação feita por historiadores. "Rica" também exagerava: são cerca de 20 mg por 100 g. | USDA FDC 170026 |
| curiosidades.html (pilha) | "ela funciona como eletrólito de uma pilha fraca, capaz de acender um LED pequeno" | "o suco da batata funciona como eletrólito de uma pilha fraca, de cerca de 1 volt. A energia vem do zinco, não da batata. Para acender um LED pequeno, ligue duas ou três batatas em série." | Uma célula zinco–cobre dá cerca de 0,9 a 1 V, e um LED precisa de cerca de 1,8 a 2 V. Uma batata sozinha não acende o LED. O texto também corrige o mito de que a energia "vem da batata". | Eletroquímica básica (Zn/Cu ≈ 1,1 V teórico) |
| sobre.html (licenças) | "Ilustrações: desenhos vetoriais (SVG) originais…" (não citava as fotos) | Acrescenta: "As fotos realistas foram geradas por IA para o site e vêm identificadas na legenda. Não são fotos de receitas testadas." | A página omitia as 4 imagens .webp geradas por IA que aparecem na capa. Fonte interna: CREDITOS.md. | CREDITOS.md do projeto |

Total: 27 alterações em 6 páginas (ciencia, cultivo, variedades, historia, curiosidades, sobre). Não alterei index.html, receitas.html nem 404.html.

## Conferido sem alteração

- **Composição (ciencia.html):** os valores da tabela batem com o USDA FDC 170026, "Potatoes, flesh and skin, raw": 77 kcal, cerca de 79 g de água, 17,5 g de carboidrato, 2,1 g de fibra, 2,0 g de proteína, 0,1 g de gordura, 425 mg de K, 19,7 mg de vitamina C, 0,3 mg de B6, 23 mg de Mg e 0,8 mg de Fe. Fonte: https://fdc.nal.usda.gov/ (conferido por cópias da base: https://tools.myfooddata.com/print/170026/wt1).
- **Botânica:** *Solanum tuberosum*, família solanácea; tubérculo é caule (estolão), e os olhos são gemas; é tetraploide (2n = 4x = 48); o genoma foi publicado na *Nature* em 2011 (PGSC); há de 100 a 180 espécies silvestres segundo o CIP, o que confirma o "mais de cem". Fonte: https://cipotato.org/potato/
- **Glicoalcaloides:** α-solanina e α-chaconina. O esverdeamento (clorofila) e o aumento de glicoalcaloides são processos independentes, ambos induzidos pela luz. O cozimento comum não os destrói. Os frutos são tóxicos. Fonte: parecer EFSA 2020 sobre glicoalcaloides, https://www.efsa.europa.eu/
- **Acrilamida:** forma-se acima de cerca de 120 °C, por reação de Maillard entre asparagina e açúcares redutores. A EFSA (2015) considera que ela pode aumentar o risco de câncer. Valem o dourado-claro e o molho prévio. Fontes: EFSA; FSA; FDA (links acima).
- **Cultivo:** ciclo de 90 a 120 dias e pH ideal de 5,5 a 6,0 (Embrapa, Sistema de Produção). Requeima (*P. infestans*) favorecida por 12 a 18 °C e umidade acima de 90%. Murchadeira (*Ralstonia solanacearum*), sarna (*Streptomyces* spp.) e larva-alfinete (*Diabrotica speciosa*) conferem, assim como a safra de inverno de abril a julho. A dessecação firma a pele em 10 a 15 dias.
- **História:** a domesticação nos Andes (região do Titicaca) confere. A conquista do Império Inca começou em 1532. Cieza de León publicou a *Crónica del Perú* em 1553. Há registros nas Canárias (1567, Gran Canaria → Antuérpia) e em Sevilha (1573 e 1576), segundo Hawkes e Francisco-Ortega, *Euphytica* 70:1–7, 1993. O Kartoffelbefehl de Frederico II é de 1756. Parmentier foi prisioneiro na Guerra dos Sete Anos. A Grande Fome irlandesa (1845–1852) deixou cerca de 1 milhão de mortos e 1 milhão ou mais de emigrantes. O CIP foi fundado em Lima em 1971. A missão STS-73 da Columbia foi em out./nov. de 1995. Fontes: https://www.nasa.gov/mission/sts-73/ ; https://link.springer.com/article/10.1007/s11540-023-09672-2
- **Dia Internacional da Batata:** 30 de maio, A/RES/78/123 (dez. 2023), celebrado pela primeira vez em 2024.
- **Variedades:** a Atlantic tem polpa branca, alta matéria seca e é usada em chips. A Ágata tem película amarela, polpa amarelo-clara, muita água e não serve para fritura. A Asterix tem película vermelha e polpa seca e firme, boa para fritar. Os pares espécie/família do quadro "O que não é batata" estão corretos. Fontes: CEAGESP; Embrapa.
- **Curiosidades:** a origem taína de "batata" (batata-doce), o quíchua *papa*, *pomme de terre*/*aardappel*, *Kartoffel* (do italiano *tartufolo*), o enxerto tomate/batata, as antocianinas, a vodca e os usos industriais do amido conferem.

## Dúvidas (não alterei)

1. **TBCA (USP):** não consegui abrir a ficha da batata crua na base TBCA, que é dinâmica. A frase nova cita apenas o valor da TACO (64 kcal), conferido por fonte secundária. Convém confirmar na publicação oficial da NEPA/Unicamp.
2. **Markies:** a CEAGESP indica polpa "amarela" e consistência "firme", e o site diz "polpa amarelo-clara" e "farinhenta". Não achei a ficha do obtentor (Agrico) para desempatar.
3. **Asterix "farinhenta":** a Embrapa (estudo com 11 cultivares) classifica sua matéria seca como intermediária, mas o uso corrente no Brasil é para fritura. Mantive "Farinhenta".
4. **Guarda em casa a "7 a 10 °C"** (cultivo.html): é a orientação comum ao consumidor nos EUA (45–50 °F). A Embrapa diz que abaixo de 10 °C acumulam açúcares, mas fala de armazenamento comercial para fritura. Mantive.
5. **Brasil colonial** (historia.html, item "No Brasil"): não achei fonte primária sobre registros coloniais nem sobre a cronologia da expansão. O texto é genérico e plausível.
6. **Domesticação "há 7 a 10 mil anos":** é a faixa citada com frequência (CIP e literatura). A página de batata do CIP só diz "nos Andes", sem data.
7. **Bicarbonato "meia colher de chá por litro"** (ciencia.html): é dica de cozinha sem fonte oficial. Receitas conhecidas usam cerca de metade disso. Não é erro de fato; deixei.
8. **"Contra o escorbuto":** reescrevi como associação feita por historiadores, mas não conferi uma fonte primária específica.
9. **Rodapé de todas as páginas:** diz "Textos e ilustrações originais, sob licença CC BY 4.0" e não menciona as imagens de IA. Não alterei os 9 rodapés. Decidir se as imagens geradas por IA ficam sob CC BY é questão do responsável.
10. **historia.html e curiosidades.html** marcam "Atlas da Batata" com `aria-current="page"` no menu. Parece intencional (subpáginas do Atlas) e é estrutura, então não toquei.
