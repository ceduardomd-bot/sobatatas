# Área de Jogos do Só Batatas: projeto

Situação: os três jogos (Canhão, Boliche e Sinuca) estão construídos e publicados (25/12/2026). O que segue é o projeto original; as seções "Como ficou o boliche" e "Como ficou a sinuca" registram as escolhas feitas na construção.

Dois jogos originais, com arte desenhada em código e sem nada externo:

- **Canhão de Batata**, um tiro ao alvo de feira.
- **Boliche de Batata.**
- **Sinuca de Batata.**

Os recordes ficam só no navegador de quem joga. Não há conta, ranking on-line nem envio de dados.

## Regras que valem para todos os jogos

- **Mesmas regras técnicas do site.**
  - HTML, CSS e JavaScript puros, sem bibliotecas e sem nada externo.
  - A política de segurança (CSP) continua igual.
  - Nada de innerHTML nem de estilo inline.
- **Gráficos.**
  - Tudo desenhado em `<canvas>` por código, inclusive o palhaço, os pássaros, as xícaras, os pinos e a batata. Não há imagem de terceiros.
  - Resolução lógica fixa de 960×540, escalada para a tela e nítida em telas de alta densidade.
- **Controles.** Mouse, toque (celular) e teclado, em todos os jogos.
- **Acessibilidade.**
  - Botão de pausa, e pausa automática quando a aba sai de vista.
  - Som e música ligados por padrão, com um botão para desligar (a escolha fica guardada no aparelho).
  - Quem pede "menos movimento" no sistema recebe menos tremor de tela e menos partículas.
  - Instruções em texto antes de começar.
- **Som.** Gerado no próprio navegador (Web Audio): ploc da batata, xícara quebrando, pinos caindo. Não usa arquivos de áudio.
- **Recordes.**
  - Ficam no `localStorage`, com os 5 melhores de cada jogo, data e pontuação. Botão "apagar meus recordes".
  - A página Sobre ganha uma linha dizendo que os recordes ficam só no aparelho de quem joga e nunca são enviados. O site continua sem cookies.
- **Desempenho.**
  - Usa `requestAnimationFrame`, com o tempo entre quadros, para rodar na mesma velocidade em qualquer aparelho.
  - Meta: 60 quadros por segundo num celular intermediário.

## Jogo 1: Canhão de Batata

Tiro ao alvo de feira. Um canhão lançador de batatas fica na base da tela. O jogador mira e dispara batatas, que voam em arco.

### Partida

- **Tempo e munição.** A partida dura 60 segundos, com munição infinita. A recarga é curta (0,35 s) para impedir o clique frenético.
- **Mira e disparo.** O canhão segue o ponteiro ou o dedo, e tocar ou clicar dispara. No teclado, as setas mexem a mira e a barra de espaço dispara.
- **Voo da batata.** A batata sai rápida e cai um pouco com a gravidade. Alvos distantes pedem mirar um pouco acima.
- **Dificuldade.** Cresce ao longo da partida: os alvos ficam mais rápidos e aparecem mais.
- **Combo.** Acertos seguidos multiplicam os pontos (×2 a partir de 3 acertos, ×3 a partir de 6). Errar zera o combo.
- **Fim.** Mostra os pontos, o maior combo e a precisão, e destaca "Novo recorde!" quando for o caso.

### Alvos e pontos (quanto mais difícil, mais vale)

| Alvo | Como se move | Pontos |
|---|---|---|
| Alvo de feira | Desliza em trilhos, em duas alturas | 10 (25 no centro) |
| Xícara | Passa numa prateleira; quebra quando é atingida | 15 |
| Pássaro | Atravessa voando em ondas | 30 |
| Palhaço | Corre pela tela, muda de velocidade e de direção e se esconde atrás de barris | 50 |
| Palhaço de chapéu dourado | Aparece raramente e por pouco tempo | 100 |
| Batata dourada | Cai do alto de vez em quando | +5 segundos de jogo |
| Placa "NÃO ACERTE" | Passa entre os alvos | −20 e zera o combo |

O palhaço é de desenho animado: leva uma batatada, fica com cara de susto e sai correndo. Não há violência.

## Jogo 2: Boliche de Batata

Pista de boliche em perspectiva, com 10 pinos, jogada com uma batata no lugar da bola.

- **Arremesso.**
  - Arrastar e soltar: a direção e a velocidade do gesto viram a direção e a força.
  - No teclado: setas para posicionar e espaço segurado para a força.
- **A batata é torta.**
  - Ela não é redonda, então rola com um leve bamboleio aleatório. Isso dá a graça e a imprevisibilidade.
  - Um efeito opcional faz a jogada curvar, como o efeito de uma bola de verdade.
- **Física.** Simplificada, em 2D vista de cima e desenhada em perspectiva. Batata e pinos colidem entre si, e os pinos derrubam uns aos outros.
- **Pontuação.** A do boliche de verdade: 10 rodadas, strike, spare e as bolas extras da última rodada. O placar aparece na tela.
- **Recordes.** Melhor partida e número de strikes.

## Jogo 3: Sinuca de Batata

Mesa de sinuca vista de cima, com 6 caçapas. As bolas são batatas, e a bola branca é uma batata descascada. Joga-se sozinho, contra os próprios recordes, como nos outros jogos.

### Partida: "Mesa limpa"

- **Mesa:** 15 batatas arrumadas no triângulo, de 5 tipos. Quanto mais rara, mais vale.

  | Batata | Quantas | Pontos cada |
  |---|---|---|
  | Inglesa (amarela comum) | 5 | 1 |
  | Rosada | 4 | 2 |
  | Roxa | 3 | 3 |
  | Batata-doce (alaranjada) | 2 | 5 |
  | Dourada (no centro do triângulo) | 1 | 10 |

- **Tacadas:** a partida tem 25 tacadas. Acaba quando a mesa fica limpa ou quando as tacadas acabam.
- **Sequência:** encaçapar em tacadas seguidas multiplica os pontos (×1, depois ×2, depois ×3, que é o máximo). Uma tacada sem encaçapar nada zera a sequência.
- **Faltas:** a batata descascada cair na caçapa, ou a tacada não encostar em nenhuma batata, custa 2 tacadas a mais e zera a sequência. A batata descascada volta para a cabeceira da mesa, e a pessoa escolhe onde pô-la.
- **Bônus de mesa limpa:** cada tacada que sobrou vale +5 pontos.
- **Pontos máximos:** são 42 pontos em batatas. Com sequência e bônus, uma partida muito boa passa de 150.

### Tacada

- **Mouse e dedo:**
  - Encostar na batata descascada e puxar para trás, como um estilingue. A direção é a oposta à do puxão, e a distância dá a força.
  - Soltar dá a tacada. Voltar o dedo para perto da batata cancela.
  - Um taco de madeira aparece atrás da batata e recua conforme a força. Uma barra mostra a força.
- **Linha de mira:** vai até a primeira batata que seria atingida e mostra uma batata-fantasma no ponto do choque. Uma linha curta mostra para onde a batata atingida vai.
- **Mira fina no celular:** dois botões na tela, ◀ e ▶, giram a mira devagar. Assim dá para acertar ângulos difíceis sem dedo trêmulo.
- **Efeito:** um ícone da batata descascada no canto. Tocar em cima dele escolhe onde o taco bate, mais alto (a batata segue em frente depois do choque) ou mais baixo (ela volta). Fica no meio por padrão.
- **Teclado:**
  - ← e → giram a mira; com Shift, giram devagar.
  - ↑ e ↓ mudam a força.
  - W e S mudam o efeito.
  - A barra de espaço dá a tacada.

### Física

- **Movimento:** 2D vista de cima, em passos fixos pequenos (o mesmo método do boliche), para as batatas não atravessarem umas às outras.
- **Choques:** batata com batata é um choque quase elástico, que transfere a velocidade como numa sinuca de verdade.
- **Tabelas:** devolvem a batata com uma pequena perda de velocidade.
- **Atrito do pano:** freia aos poucos até parar.
- **Caçapas:** engolem a batata que entra na boca com o centro dentro dela. A batata some girando para dentro.
- **A batata é torta:** as batatas são desenhadas ovais e giram enquanto rolam. Na física contam como redondas, para a mira ser confiável. Só a batida na tabela ganha um desvio pequeno e aleatório, a mesma graça do boliche sem estragar a mira.

### Tela e som

- **Mesa:** pano verde, tabelas de madeira, caçapas escuras e uma placa "SÓ BATATAS" no meio da madeira. Ocupa quase toda a tela de 960×540, que tem o formato certo para uma mesa (2 por 1).
- **Painel:** pontos, tacadas restantes, sequência atual e recorde. Fica numa faixa fina em cima, para não cobrir a mesa.
- **Avisos curtos:** "+10 Dourada!", "Sequência ×3!", "Falta: −2 tacadas" e "Mesa limpa!".
- **Música:** uma terceira composição original, um samba-jazz de bar, no mesmo motor de música dos outros jogos.
- **Sons:** taco, batata batendo em batata, tabela e caçapa.
- **Recordes:** os 5 melhores, com pontos e tacadas usadas, em `sobatatas:sinuca:recordes`.
- **Tela cheia e pausa:** iguais às dos outros dois jogos.

### Arquivos

`jogo-sinuca.html`, `js/jogos/sinuca.js` e `img/jogo-sinuca.svg` (o desenho do cartão). Além disso, um terceiro cartão em `jogos.html` e a página nova no `sitemap.xml`.

### Como vai ser testado

- **Simulação:** um robô de teste joga centenas de partidas mirando com erro aleatório. Serve para ajustar o número de tacadas e o atrito, de modo que limpar a mesa seja difícil mas possível.
  - Meta para uma pessoa média: limpar a mesa em umas 18 a 22 tacadas.
- **Navegador:** conferência no computador e no tamanho de celular, deitado e em pé.

### Fica para depois, se der vontade

Um modo contra o computador, com a regra da sinuca brasileira (bola da vez) ou da bola 8. Dá bem mais trabalho, porque o computador precisa saber jogar.

## Estrutura de arquivos

| Arquivo | O que é |
|---|---|
| `jogos.html` | A área de jogos, com um cartão por jogo e os recordes do jogador |
| `jogo-canhao.html`, `jogo-boliche.html`, `jogo-sinuca.html` | Uma página por jogo |
| `js/jogos/comum.js` | Laço de animação, escala da tela, controles, pausa, som e recordes |
| `js/jogos/canhao.js`, `js/jogos/boliche.js`, `js/jogos/sinuca.js` | Um arquivo por jogo |

Além disso:
- o menu do site ganha o item **Jogos**;
- o `sitemap.xml` recebe as páginas novas;
- o `ferramentas/verificar.py` passa a conferir as páginas dos jogos.

## Ordem de construção

1. **Canhão de Batata jogável.** Primeiro só para conferir no computador, sem publicar.
2. **Ajustes de dificuldade e pontuação**, depois de jogar e testar.
3. **Boliche de Batata.** A física dá mais trabalho.
4. **Área de jogos, item no menu, linha na página Sobre**, teste no celular e publicação.

## Como ficou o boliche

- **Pista:** medidas em centímetros, com 105 cm de largura e o pino 1 a 18 m da linha de falta. A câmera acompanha a batata até perto dos pinos.
- **Arremesso por gesto:**
  - Arrastar para cima e soltar. A velocidade do gesto nos últimos 90 ms dá a força (de 4,5 a 10 m/s), e a inclinação do gesto dá a mira.
  - Arrastar para os lados, sem subir, muda a batata de lugar.
  - Um gesto em curva dá efeito, e a batata curva na segunda metade da pista.
- **Teclado:**
  - ← e → mudam a batata de lugar.
  - A e D mudam a mira.
  - Q e E dão efeito.
  - Segurar e soltar a barra de espaço dá a força.
- **Bamboleio:** cada arremesso tem um desvio lateral aleatório pequeno, além de uma oscilação leve.
- **Pinos:**
  - Um pino cai quando recebe mais de 40 cm/s. Com menos, ele só balança.
  - Pinos caindo ou deslizando derrubam os que estão no caminho.
  - Os pinos batem nas paredes laterais e voltam, e os que passam do fim da área dos pinos caem no fosso.
- **Ajuste (simulação de 400 arremessos):** batendo entre 3 e 13 cm do centro do pino 1 (o "bolso"), cerca de 45% dos arremessos viram strike; de frente, cerca de 20%. Partidas simuladas com gestos razoáveis fazem em média uns 140 pontos.
- **Recordes:** os 5 melhores, com pontos, strikes e spares, em `sobatatas:boliche:recordes`.

## Batatas voando na entrada do site

- **Quando aparecem:**
  - Sempre que a página principal abre, inclusive vindo de outra página do site.
  - Nas outras páginas, em metade das chegadas vindas de fora do site.
  - Não aparecem nas páginas dos jogos. Para quem pede "menos movimento" no sistema (por exemplo, Windows com os efeitos de animação desligados), sai uma versão calma: 3 batatas, sem girar.
- **Como funcionam:**
  - De 4 a 7 batatas sobem do pé da tela e caem de novo, girando.
  - São desenhadas numa camada que não recebe cliques e que some sozinha.
  - Nada é guardado no aparelho.
  - O código fica em `js/site.js`.
- **Para ver na hora:** abra qualquer página com `?batatas` no endereço.

## Música dos jogos

- **As músicas:** duas composições originais, tocadas nota a nota pelo navegador (Web Audio), sem arquivo de áudio nem direito autoral de terceiros.
  - Boliche: "Pista de Batata", um swing tranquilo em dó maior, a 112 batidas por minuto.
  - Canhão: "Feira do Canhão", uma marchinha de parque em fá maior, a 128 batidas por minuto.
- **Repetição:** cada música tem uns 17 segundos e se repete sem emenda.
- **Quando toca:** começa no "Começar", para na pausa e no fim da partida e volta ao continuar.
- **Botão Som:** desliga a música e os efeitos juntos. O som começa ligado, e a escolha de desligar fica guardada no aparelho (`sobatatas:som`).
- **Partituras:** ficam escritas em texto em `js/jogos/comum.js`, uma colcheia por símbolo, fáceis de mudar.

## Como ficou a sinuca

- **Mesa:**
  - A área de jogo tem 240 × 120 cm, e as batatas têm 3,5 cm de raio.
  - As caçapas são mais largas que as de uma mesa de verdade: a boca do canto tem 11 cm ao longo de cada tabela, e a do meio tem 17 cm.
  - As pontas das tabelas ficam um pouco recuadas, para a batata que vem rente à tabela entrar.
- **Física:**
  - Passos de 1/480 s.
  - No choque entre batatas, as duas voltam ao instante exato do toque antes de trocar velocidade, para o ângulo de saída ser o certo.
  - O atrito do pano é de 18 cm/s² mais 0,45 × a velocidade.
  - A tabela devolve 75% da velocidade, com um desvio aleatório de até 2,3°: é a "batata torta".
- **Controles (mudou em relação ao projeto):**
  - A direção vem da mira, não do puxão. Tocar ou arrastar na mesa aponta a mira para o dedo. Os botões ◀ ▶ fazem a mira fina, e segurá-los gira mais rápido.
  - Encostar na batata branca e puxar para trás dá só a força. Assim dá para mirar com calma e depois tacar sem estragar a mira.
- **Batata branca na mão:** só depois de uma falta em que ela cai na caçapa. Nesse caso, ela volta para a cabeceira e pode ser arrastada para qualquer lugar ali antes de mirar.
- **Linha amarela:** mostra o caminho da batata atingida até a tabela, o que ajuda a mirar na caçapa.
- **Ajuste (robô que mira pela linha, com erro aleatório):**

  | Erro da mira | Partidas com mesa limpa | Tacadas usadas para limpar |
  |---|---|---|
  | Nenhum | todas | 19 |
  | 0,3° | 9 de 12 | 21 |
  | 0,6° | 5 de 12 | 23 |

  Pontos de uma partida boa: de 100 a 155. Nenhuma batata escapou da mesa em nenhuma simulação.
- **Música:** "Sinuca de Bar", um samba-jazz em ré menor, a 100 batidas por minuto, com 19 segundos que se repetem.
- **Recordes:** os 5 melhores, com pontos e, quando a mesa foi limpa, quantas tacadas levou, em `sobatatas:sinuca:recordes`.
