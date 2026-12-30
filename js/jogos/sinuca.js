/* Só Batatas — jogo Sinuca de Batata
   Mesa de sinuca vista de cima, com 15 batatas e uma batata descascada no lugar da bola branca.
   Joga-se sozinho: limpar a mesa em até 25 tacadas, somando pontos e sequências.
   A física é simples: círculos num plano, medidos em centímetros, em passos fixos pequenos.
   Tudo é desenhado em <canvas> por código; nada é carregado de fora.
   Os recordes ficam só neste navegador (ver js/jogos/comum.js). */
'use strict';

(function () {
  const canvas = document.getElementById('tela');
  if (!canvas || !window.Jogos) return;

  const J = window.Jogos;
  const W = 960;
  const H = 540;
  const { ctx, ponto, ajustar } = J.prepararTela(canvas, W, H);
  const reduzir = J.reduzirMovimento;
  const recordes = J.recordes('sobatatas:sinuca:recordes');
  const sorte = (a, b) => a + Math.random() * (b - a);

  /* ---------- mesa (centímetros) ---------- */
  const L = 240;                 // comprimento da área de jogo
  const A = 120;                 // largura da área de jogo
  const R = 3.5;                 // raio das batatas
  const S = 3.4;                 // pixels por centímetro
  const X0 = (W - L * S) / 2;    // canto da área de jogo na tela
  const Y0 = 82;
  const BORDA = 30;              // tabela + madeira, em pixels
  const BOCA_CANTO = 11;         // abertura das caçapas de canto, ao longo de cada tabela
  const BOCA_MEIO = 8.5;         // meia abertura das caçapas do meio
  const PONTA = 1;               // raio das pontas das tabelas (onde a batata pode bater na boca)
  const QUIQUE = 0.75;           // quanto da velocidade a tabela devolve
  const CHOQUE = 0.94;           // quanto do choque entre batatas é elástico
  const ATRITO_FIXO = 18;        // cm/s²
  const ATRITO_PROPORCIONAL = 0.45;
  const V_MIN = 20;              // cm/s
  const V_MAX = 520;
  const PASSO = 1 / 480;         // passo fixo da física (s)
  const TACADAS = 25;
  const CABECEIRA = L / 4;       // a batata descascada começa (e volta) até esta linha
  const PE = (3 * L) / 4;        // ponta do triângulo

  const TIPOS = {
    inglesa: { nome: 'Inglesa', valor: 1, cor: '#dcb46c', escura: '#9a7438', clara: '#f3dca2', olho: '#a27a3e' },
    rosada: { nome: 'Rosada', valor: 2, cor: '#c8606a', escura: '#8a3a42', clara: '#e9a0a6', olho: '#7e333b' },
    roxa: { nome: 'Roxa', valor: 3, cor: '#6e4580', escura: '#43234f', clara: '#a07ab0', olho: '#3a1d45' },
    doce: { nome: 'Batata-doce', valor: 5, cor: '#d9773a', escura: '#9a4a1c', clara: '#f2ad78', olho: '#8c4318' },
    dourada: { nome: 'Dourada', valor: 10, cor: '#f0c23e', escura: '#a87b0c', clara: '#fff1b0', olho: '#a87b0c' },
    branca: { nome: 'Descascada', valor: 0, cor: '#f3ead0', escura: '#c4b386', clara: '#fffaf0', olho: '#d8c89c' }
  };

  /* Caçapas: o ponto do canto (ou do meio) da área de jogo e o buraco desenhado. */
  const CACAPAS = [
    { x: 0, y: 0, cx: -2.2, cy: -2.2, r: 8.4 },
    { x: L / 2, y: 0, cx: L / 2, cy: -3.2, r: 7.6 },
    { x: L, y: 0, cx: L + 2.2, cy: -2.2, r: 8.4 },
    { x: 0, y: A, cx: -2.2, cy: A + 2.2, r: 8.4 },
    { x: L / 2, y: A, cx: L / 2, cy: A + 3.2, r: 7.6 },
    { x: L, y: A, cx: L + 2.2, cy: A + 2.2, r: 8.4 }
  ];
  /* Pontas das tabelas, ao lado de cada boca. Ficam um pouco para fora da linha das tabelas
     (como o corte em diagonal de uma mesa de verdade), para a batata que vem rente à tabela entrar. */
  const FUNDO_CANTO = 2.2;
  const FUNDO_MEIO = 1.2;
  const PONTAS = [
    [BOCA_CANTO, -FUNDO_CANTO], [-FUNDO_CANTO, BOCA_CANTO], [L - BOCA_CANTO, -FUNDO_CANTO], [L + FUNDO_CANTO, BOCA_CANTO],
    [BOCA_CANTO, A + FUNDO_CANTO], [-FUNDO_CANTO, A - BOCA_CANTO], [L - BOCA_CANTO, A + FUNDO_CANTO], [L + FUNDO_CANTO, A - BOCA_CANTO],
    [L / 2 - BOCA_MEIO, -FUNDO_MEIO], [L / 2 + BOCA_MEIO, -FUNDO_MEIO], [L / 2 - BOCA_MEIO, A + FUNDO_MEIO], [L / 2 + BOCA_MEIO, A + FUNDO_MEIO]
  ];

  const tela = (x, y) => ({ x: X0 + x * S, y: Y0 + y * S });
  const mesa = (px, py) => ({ x: (px - X0) / S, y: (py - Y0) / S });

  /* ---------- estado ---------- */
  let estado = 'inicio';         // inicio | mirando | rolando | fim
  let pausado = false;
  let relogio = 0;
  let acumulado = 0;
  let bolas = [];
  let branca = null;
  let pontos = 0;
  let tacadas = TACADAS;
  let usadas = 0;
  let sequencia = 0;
  let melhor = 0;
  let mira = 0;                  // ângulo da tacada (radianos; 0 = para a direita)
  let forca = 0.5;               // força do teclado (0 a 1)
  let efeito = 0;                // −1 (batata volta) a +1 (batata segue)
  let naMao = false;             // depois de uma falta, a descascada pode ir para qualquer lugar da cabeceira
  let tRolando = 0;
  let calma = 0;
  let tocou = false;
  let efeitoVivo = 0;            // efeito que ainda resta na batata descascada
  let dirTacada = { x: 1, y: 0 };
  let caidas = [];               // batatas encaçapadas nesta tacada
  let particulas = [];
  let flutuantes = [];
  let aviso = null;
  let dica = 1;
  let teclado = false;
  let girando = 0;               // botões ◀ ▶ apertados
  let tGirando = 0;
  let ultimoSom = 0;
  const teclas = new Set();
  const gesto = { modo: null, puxada: 0 };

  /* ---------- montar a mesa ---------- */
  const novaBola = (tipo, x, y) => ({
    tipo, valor: TIPOS[tipo].valor, x, y, vx: 0, vy: 0, ativa: true, caindo: 0, cacapa: null,
    ang: Math.random() * Math.PI * 2, sentido: Math.random() < 0.5 ? -1 : 1,
    forma: Array.from({ length: 10 }, () => sorte(0.93, 1.07)),
    alongada: tipo === 'doce' ? 1.28 : tipo === 'branca' ? 1.04 : sorte(1.08, 1.18)
  });

  const armarMesa = () => {
    const sacola = [];
    [['inglesa', 5], ['rosada', 4], ['roxa', 3], ['doce', 2]].forEach(([tipo, n]) => {
      for (let i = 0; i < n; i++) sacola.push(tipo);
    });
    for (let i = sacola.length - 1; i > 0; i--) {
      const k = Math.floor(Math.random() * (i + 1));
      [sacola[i], sacola[k]] = [sacola[k], sacola[i]];
    }
    bolas = [];
    const passoX = 2 * R * Math.cos(Math.PI / 6) + 0.05;
    for (let fila = 0; fila < 5; fila++) {
      for (let k = 0; k <= fila; k++) {
        const x = PE + fila * passoX;
        const y = A / 2 + (k - fila / 2) * (2 * R + 0.05);
        const tipo = fila === 2 && k === 1 ? 'dourada' : sacola.pop();
        bolas.push(novaBola(tipo, x, y));
      }
    }
    branca = novaBola('branca', CABECEIRA - 8, A / 2);
    bolas.push(branca);
    naMao = false;
    mira = 0;
  };

  const livre = (x, y, ignorar) => bolas.every((b) => b === ignorar || !b.ativa || Math.hypot(b.x - x, b.y - y) >= 2 * R + 0.3);

  /* Põe a batata descascada de volta na cabeceira, no primeiro lugar livre. */
  const devolverBranca = () => {
    branca.vx = 0;
    branca.vy = 0;
    branca.caindo = 0;
    for (let d = 0; d < 60; d += 1) {
      for (const sinal of [1, -1]) {
        const y = A / 2 + sinal * d;
        if (y < R || y > A - R) continue;
        if (livre(CABECEIRA - 8, y, branca)) {
          branca.x = CABECEIRA - 8;
          branca.y = y;
          branca.ativa = true;
          naMao = true;
          return;
        }
      }
    }
    branca.x = R + 1;
    branca.y = A / 2;
    branca.ativa = true;
    naMao = true;
  };

  /* ---------- tacada ---------- */
  const velocidadeDaForca = (f) => V_MIN + (V_MAX - V_MIN) * Math.pow(J.limitar(f, 0, 1), 1.4);

  const tacar = (angulo, f, efeitoTacada) => {
    if (estado !== 'mirando') return;
    const v = velocidadeDaForca(f);
    dirTacada = { x: Math.cos(angulo), y: Math.sin(angulo) };
    branca.vx = dirTacada.x * v;
    branca.vy = dirTacada.y * v;
    efeitoVivo = J.limitar(efeitoTacada, -1, 1);
    tocou = false;
    caidas = [];
    tacadas -= 1;
    usadas += 1;
    naMao = false;
    tRolando = 0;
    calma = 0;
    acumulado = 0;
    estado = 'rolando';
    gesto.modo = null;
    gesto.puxada = 0;
    J.som.tocar('taco', 0.3 + f * 0.7);
  };

  /* ---------- física ---------- */
  const somDeChoque = (nome, intensidade) => {
    if (relogio - ultimoSom < 0.03 || intensidade < 0.04) return;
    ultimoSom = relogio;
    J.som.tocar(nome, Math.min(1, intensidade));
  };

  const encacapar = (b) => {
    let melhorCacapa = CACAPAS[0];
    let menor = Infinity;
    for (const c of CACAPAS) {
      const d = Math.hypot(c.x - b.x, c.y - b.y);
      if (d < menor) { menor = d; melhorCacapa = c; }
    }
    b.ativa = false;
    b.caindo = 0.0001;
    b.cacapa = melhorCacapa;
    b.caiuDe = { x: b.x, y: b.y };
    caidas.push(b);
    J.som.tocar('cacapa');
    if (b !== branca && !reduzir) {
      const p = tela(melhorCacapa.cx, melhorCacapa.cy);
      for (let i = 0; i < 8; i++) {
        particulas.push({ x: p.x, y: p.y, vx: sorte(-90, 90), vy: sorte(-140, -40), vida: sorte(0.4, 0.8), cor: TIPOS[b.tipo].clara, tam: sorte(3, 6), giro: 0 });
      }
    }
  };

  const tabelas = (b) => {
    const { x, y } = b;
    const longeDosCantos = y > BOCA_CANTO && y < A - BOCA_CANTO;
    const foraDoMeio = x > BOCA_CANTO && x < L - BOCA_CANTO && Math.abs(x - L / 2) > BOCA_MEIO;
    const quique = (normalX, normalY) => {
      const vn = b.vx * normalX + b.vy * normalY;
      if (vn >= 0) return;
      somDeChoque('tabela', -vn / 400);
      b.vx -= (1 + QUIQUE) * vn * normalX;
      b.vy -= (1 + QUIQUE) * vn * normalY;
      // a batata é torta: a tabela a devolve com um desvio pequeno
      const desvio = sorte(-0.04, 0.04);
      const c = Math.cos(desvio);
      const s = Math.sin(desvio);
      const vx = b.vx * c - b.vy * s;
      b.vy = b.vx * s + b.vy * c;
      b.vx = vx * 0.97;
      b.vy *= 0.97;
    };
    if (longeDosCantos) {
      if (x < R) { b.x = R; quique(1, 0); }
      if (x > L - R) { b.x = L - R; quique(-1, 0); }
    }
    if (foraDoMeio) {
      if (y < R) { b.y = R; quique(0, 1); }
      if (y > A - R) { b.y = A - R; quique(0, -1); }
    }
    for (const [px, py] of PONTAS) {
      const dx = b.x - px;
      const dy = b.y - py;
      const d = Math.hypot(dx, dy);
      if (d < R + PONTA && d > 0) {
        const nx = dx / d;
        const ny = dy / d;
        b.x = px + nx * (R + PONTA);
        b.y = py + ny * (R + PONTA);
        const vn = b.vx * nx + b.vy * ny;
        if (vn < 0) {
          somDeChoque('tabela', -vn / 500);
          b.vx -= (1 + 0.6) * vn * nx;
          b.vy -= (1 + 0.6) * vn * ny;
        }
      }
    }
    if (b.x < 0 || b.x > L || b.y < 0 || b.y > A) encacapar(b);
  };

  const choques = (h) => {
    const ativas = bolas.filter((b) => b.ativa);
    for (let i = 0; i < ativas.length; i++) {
      const a = ativas[i];
      for (let k = i + 1; k < ativas.length; k++) {
        const b = ativas[k];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d2 = dx * dx + dy * dy;
        if (d2 >= 4 * R * R || d2 === 0) continue;
        // volta as duas no tempo até o instante exato em que se tocaram
        const rvx = b.vx - a.vx;
        const rvy = b.vy - a.vy;
        const qa = rvx * rvx + rvy * rvy;
        let volta = 0;
        if (qa > 1e-9) {
          const qb = -2 * (dx * rvx + dy * rvy);
          const qc = d2 - 4 * R * R;
          volta = J.limitar((-qb + Math.sqrt(Math.max(0, qb * qb - 4 * qa * qc))) / (2 * qa), 0, h * 2);
        }
        a.x -= a.vx * volta;
        a.y -= a.vy * volta;
        b.x -= b.vx * volta;
        b.y -= b.vy * volta;
        const cx = b.x - a.x;
        const cy = b.y - a.y;
        const d = Math.hypot(cx, cy) || 2 * R;
        const nx = cx / d;
        const ny = cy / d;
        const aproxima = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
        if (aproxima <= 0) {
          a.x += a.vx * volta;
          a.y += a.vy * volta;
          b.x += b.vx * volta;
          b.y += b.vy * volta;
          const sobra = Math.max(0, (2 * R - Math.hypot(b.x - a.x, b.y - a.y)) / 2);
          a.x -= nx * sobra;
          a.y -= ny * sobra;
          b.x += nx * sobra;
          b.y += ny * sobra;
          continue;
        }
        const brancaAqui = a === branca || b === branca;
        const vBrancaAntes = Math.hypot(branca.vx, branca.vy);
        const impulso = ((1 + CHOQUE) / 2) * aproxima;
        a.vx -= impulso * nx;
        a.vy -= impulso * ny;
        b.vx += impulso * nx;
        b.vy += impulso * ny;
        a.x += a.vx * volta;
        a.y += a.vy * volta;
        b.x += b.vx * volta;
        b.y += b.vy * volta;
        somDeChoque('batida', aproxima / 350);
        if (brancaAqui && !tocou) {
          tocou = true;
          // efeito: a batata descascada segue em frente (alto) ou volta (baixo) depois do choque
          if (efeitoVivo !== 0) {
            const extra = efeitoVivo * vBrancaAntes * 0.55;
            branca.vx += dirTacada.x * extra;
            branca.vy += dirTacada.y * extra;
          }
        }
      }
    }
  };

  const fisica = (h) => {
    for (const b of bolas) {
      if (!b.ativa) continue;
      b.x += b.vx * h;
      b.y += b.vy * h;
      tabelas(b);
    }
    choques(h);
    for (const b of bolas) {
      if (!b.ativa) continue;
      const v = Math.hypot(b.vx, b.vy);
      if (v === 0) continue;
      const nova = v - (ATRITO_FIXO + ATRITO_PROPORCIONAL * v) * h;
      if (nova < 1.2) {
        b.vx = 0;
        b.vy = 0;
      } else {
        b.vx *= nova / v;
        b.vy *= nova / v;
      }
      b.ang += (v * h * b.sentido) / (R * 2.2);
    }
    efeitoVivo *= 1 - 0.5 * h;
  };

  /* ---------- pontos e fim da tacada ---------- */
  const avisar = (texto, cor, vida = 1.6, tamanho = 40) => {
    aviso = { texto, cor, vida, total: vida, tamanho };
  };

  const restantes = () => bolas.filter((b) => b !== branca && b.ativa).length;

  const avaliar = () => {
    const batatas = caidas.filter((b) => b !== branca);
    const caiuBranca = caidas.includes(branca);
    const falta = caiuBranca || !tocou;
    let mult = 1;
    if (falta) {
      sequencia = 0;
    } else if (batatas.length) {
      sequencia += 1;
      mult = Math.min(sequencia, 3);
    } else {
      sequencia = 0;
    }
    let ganho = 0;
    for (const b of batatas) {
      const valor = b.valor * mult;
      ganho += valor;
      const p = tela(b.cacapa.cx, b.cacapa.cy);
      flutuantes.push({ texto: '+' + valor, x: J.limitar(p.x, 40, W - 40), y: J.limitar(p.y + (b.cacapa.y === 0 ? 30 : -30), 70, H - 20), vida: 1.4, cor: b.tipo === 'dourada' ? '#ffd75e' : '#fff8ea' });
    }
    pontos += ganho;
    if (falta) {
      tacadas = Math.max(0, tacadas - 2);
      avisar(caiuBranca ? 'Falta: a descascada caiu! −2 tacadas' : 'Falta: não tocou em nada! −2 tacadas', '#ffb4a0', 2, 30);
      J.som.tocar('erro');
    } else if (batatas.some((b) => b.tipo === 'dourada')) {
      avisar('Dourada! +' + 10 * mult, '#ffd75e', 1.6, 44);
      J.som.tocar('bonus');
    } else if (batatas.length && mult > 1) {
      avisar('Sequência ×' + mult + '!', '#fff1b0', 1.2, 40);
      J.som.tocar('bonus');
    }
    if (caiuBranca) devolverBranca();
    caidas = [];
    if (restantes() === 0) {
      terminar(true);
      return;
    }
    if (tacadas <= 0) {
      terminar(false);
      return;
    }
    estado = 'mirando';
  };

  /* ---------- laço ---------- */
  const mirarTeclado = (dt) => {
    const devagar = teclas.has('Shift');
    const giro = devagar ? 0.05 : 0.9;
    if (teclas.has('ArrowLeft')) mira -= giro * dt;
    if (teclas.has('ArrowRight')) mira += giro * dt;
    if (teclas.has('ArrowUp')) forca = J.limitar(forca + 0.6 * dt, 0.02, 1);
    if (teclas.has('ArrowDown')) forca = J.limitar(forca - 0.6 * dt, 0.02, 1);
    if (naMao) {
      let dx = 0;
      let dy = 0;
      if (teclas.has('j') || teclas.has('J')) dx -= 1;
      if (teclas.has('l') || teclas.has('L')) dx += 1;
      if (teclas.has('i') || teclas.has('I')) dy -= 1;
      if (teclas.has('k') || teclas.has('K')) dy += 1;
      if (dx || dy) moverBranca(branca.x + dx * 40 * dt, branca.y + dy * 40 * dt);
    }
    if (girando) {
      tGirando += dt;
      const vel = tGirando > 1 ? 0.25 : 0.04;
      mira += girando * vel * dt;
    }
  };

  const passo = (dt) => {
    relogio += dt;
    if (!pausado) {
      if (estado === 'mirando') mirarTeclado(dt);
      if (estado === 'rolando') {
        acumulado += dt;
        while (acumulado >= PASSO) {
          fisica(PASSO);
          acumulado -= PASSO;
        }
        tRolando += dt;
        const parado = bolas.every((b) => !b.ativa || (b.vx === 0 && b.vy === 0));
        const caindo = bolas.some((b) => b.caindo > 0 && b.caindo < 0.3);
        calma = parado && !caindo ? calma + dt : 0;
        if (calma > 0.25 || tRolando > 14) {
          for (const b of bolas) { b.vx = 0; b.vy = 0; }
          avaliar();
        }
      }
      for (const b of bolas) if (b.caindo > 0 && b.caindo < 1) b.caindo += dt;
      for (const q of particulas) {
        q.vy += 500 * dt;
        q.x += q.vx * dt;
        q.y += q.vy * dt;
        q.vida -= dt;
        q.giro += dt * 8;
      }
      particulas = particulas.filter((q) => q.vida > 0);
      for (const f of flutuantes) {
        f.vida -= dt;
        f.y -= 30 * dt;
      }
      flutuantes = flutuantes.filter((f) => f.vida > 0);
      if (aviso) {
        aviso.vida -= dt;
        if (aviso.vida <= 0) aviso = null;
      }
      if (usadas > 0) dica = Math.max(0, dica - dt * 2);
    }
    desenhar();
  };

  /* ---------- mira: até onde a linha vai e o que ela acerta ---------- */
  const tracarMira = () => {
    const dx = Math.cos(mira);
    const dy = Math.sin(mira);
    let t = Infinity;
    if (dx > 0) t = Math.min(t, (L - R - branca.x) / dx);
    if (dx < 0) t = Math.min(t, (R - branca.x) / dx);
    if (dy > 0) t = Math.min(t, (A - R - branca.y) / dy);
    if (dy < 0) t = Math.min(t, (R - branca.y) / dy);
    let alvo = null;
    for (const b of bolas) {
      if (b === branca || !b.ativa) continue;
      const ox = b.x - branca.x;
      const oy = b.y - branca.y;
      const proj = ox * dx + oy * dy;
      if (proj <= 0) continue;
      const perp2 = ox * ox + oy * oy - proj * proj;
      if (perp2 >= 4 * R * R) continue;
      const tb = proj - Math.sqrt(4 * R * R - perp2);
      if (tb < t) { t = tb; alvo = b; }
    }
    return { t: Math.max(0, t), alvo, dx, dy };
  };

  /* ---------- desenho ---------- */
  const desenharMesa = () => {
    ctx.fillStyle = '#2a1a12';
    ctx.fillRect(0, 0, W, H);
    const luz = ctx.createRadialGradient(W / 2, H / 2, 60, W / 2, H / 2, 560);
    luz.addColorStop(0, '#4a3020');
    luz.addColorStop(1, '#1c110b');
    ctx.fillStyle = luz;
    ctx.fillRect(0, 0, W, H);
    const c0 = tela(0, 0);
    const c1 = tela(L, A);
    // madeira
    const madeira = ctx.createLinearGradient(0, c0.y - BORDA, 0, c1.y + BORDA);
    madeira.addColorStop(0, '#8a5a32');
    madeira.addColorStop(0.5, '#6e4426');
    madeira.addColorStop(1, '#5a361d');
    ctx.fillStyle = madeira;
    J.retangulo(ctx, c0.x - BORDA, c0.y - BORDA, c1.x - c0.x + 2 * BORDA, c1.y - c0.y + 2 * BORDA, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,220,170,.25)';
    ctx.lineWidth = 2;
    J.retangulo(ctx, c0.x - BORDA + 3, c0.y - BORDA + 3, c1.x - c0.x + 2 * BORDA - 6, c1.y - c0.y + 2 * BORDA - 6, 13);
    ctx.stroke();
    // marcas (diamantes) na madeira
    ctx.fillStyle = '#efe2c4';
    for (let i = 1; i < 8; i++) {
      if (i === 4) continue;
      const x = c0.x + ((c1.x - c0.x) * i) / 8;
      for (const y of [c0.y - BORDA / 2 - 3, c1.y + BORDA / 2 + 3]) {
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    for (let i = 1; i < 4; i++) {
      const y = c0.y + ((c1.y - c0.y) * i) / 4;
      for (const x of [c0.x - BORDA / 2 - 3, c1.x + BORDA / 2 + 3]) {
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // tabelas (borracha)
    ctx.fillStyle = '#1d5a35';
    ctx.fillRect(c0.x - 8, c0.y - 8, c1.x - c0.x + 16, c1.y - c0.y + 16);
    // pano
    const pano = ctx.createRadialGradient((c0.x + c1.x) / 2, (c0.y + c1.y) / 2, 40, (c0.x + c1.x) / 2, (c0.y + c1.y) / 2, 480);
    pano.addColorStop(0, '#2f8a52');
    pano.addColorStop(1, '#1f6b3d');
    ctx.fillStyle = pano;
    ctx.fillRect(c0.x, c0.y, c1.x - c0.x, c1.y - c0.y);
    // linha da cabeceira e marca do pé
    const cab = tela(CABECEIRA, 0);
    ctx.strokeStyle = 'rgba(255,255,255,.14)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cab.x, c0.y);
    ctx.lineTo(cab.x, c1.y);
    ctx.stroke();
    const pe = tela(PE, A / 2);
    ctx.fillStyle = 'rgba(255,255,255,.25)';
    ctx.beginPath();
    ctx.arc(pe.x, pe.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
    // caçapas
    for (const c of CACAPAS) {
      const p = tela(c.cx, c.cy);
      ctx.fillStyle = '#0d0907';
      ctx.beginPath();
      ctx.arc(p.x, p.y, c.r * S, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3a2416';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    // placa
    const placa = tela(L / 4, A);
    const py = placa.y + BORDA / 2 + 1;
    ctx.fillStyle = '#c9a24a';
    J.retangulo(ctx, placa.x - 50, py - 8, 100, 16, 3);
    ctx.fill();
    ctx.strokeStyle = '#7a5a1a';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#4a3208';
    ctx.font = 'bold 10px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SÓ BATATAS', placa.x, py + 0.5);
  };

  const desenharBatata = (b) => {
    let { x, y } = tela(b.x, b.y);
    let escala = 1;
    if (!b.ativa) {
      if (!(b.caindo > 0) || b.caindo >= 0.3) return;
      const t = b.caindo / 0.3;
      const alvo = tela(b.cacapa.cx, b.cacapa.cy);
      const de = tela(b.caiuDe.x, b.caiuDe.y);
      x = de.x + (alvo.x - de.x) * t;
      y = de.y + (alvo.y - de.y) * t;
      escala = 1 - t * 0.6;
    }
    const tipo = TIPOS[b.tipo];
    const r = R * S * escala;
    // sombra
    if (b.ativa) {
      ctx.fillStyle = 'rgba(0,0,0,.28)';
      ctx.beginPath();
      ctx.ellipse(x + 2.5, y + 3, r * 1.05, r * 0.9, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(b.ang * 0.35);
    const rx = r * Math.sqrt(b.alongada);
    const ry = r / Math.sqrt(b.alongada);
    const n = b.forma.length;
    const pontoForma = (i) => {
      const a = (i / n) * Math.PI * 2;
      return [Math.cos(a) * rx * b.forma[i % n], Math.sin(a) * ry * b.forma[i % n]];
    };
    ctx.beginPath();
    let atual = pontoForma(0);
    const ultimo = pontoForma(n - 1);
    ctx.moveTo((ultimo[0] + atual[0]) / 2, (ultimo[1] + atual[1]) / 2);
    for (let i = 0; i < n; i++) {
      const seguinte = pontoForma(i + 1);
      ctx.quadraticCurveTo(atual[0], atual[1], (atual[0] + seguinte[0]) / 2, (atual[1] + seguinte[1]) / 2);
      atual = seguinte;
    }
    ctx.closePath();
    const cor = ctx.createRadialGradient(-rx * 0.35, -ry * 0.4, 1, 0, 0, rx * 1.2);
    cor.addColorStop(0, tipo.clara);
    cor.addColorStop(0.55, tipo.cor);
    cor.addColorStop(1, tipo.escura);
    ctx.fillStyle = cor;
    ctx.fill();
    ctx.strokeStyle = tipo.escura;
    ctx.lineWidth = 1;
    ctx.stroke();
    // olhinhos da batata (os pontos da casca), que giram quando ela rola
    ctx.fillStyle = tipo.olho;
    for (let k = 0; k < 3; k++) {
      const a = b.ang + k * 2.1;
      const frente = Math.cos(a);
      if (frente <= 0.15) continue;
      ctx.beginPath();
      ctx.arc(Math.sin(a) * rx * 0.55, (k - 1) * ry * 0.45, 1.1 * frente * escala, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    if (b.tipo === 'dourada' && !reduzir) {
      const brilho = (Math.sin(relogio * 4 + b.x) + 1) / 2;
      ctx.fillStyle = 'rgba(255,255,230,' + (0.35 + brilho * 0.5).toFixed(2) + ')';
      ctx.beginPath();
      ctx.arc(x - r * 0.35, y - r * 0.4, 1.6 + brilho * 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
    if (b.valor && escala === 1) {
      ctx.font = 'bold 10px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(29,20,16,.75)';
      ctx.strokeText(String(b.valor), x, y + 0.5);
      ctx.fillStyle = '#fff8ea';
      ctx.fillText(String(b.valor), x, y + 0.5);
    }
  };

  const desenharMira = () => {
    if (estado !== 'mirando' || pausado) return;
    const c = tela(branca.x, branca.y);
    if (naMao) {
      const cab = tela(CABECEIRA, A);
      const c0 = tela(0, 0);
      ctx.fillStyle = 'rgba(255,255,255,.05)';
      ctx.fillRect(c0.x, c0.y, cab.x - c0.x, cab.y - c0.y);
      ctx.strokeStyle = 'rgba(255,248,234,.6)';
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(c.x, c.y, R * S + 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    const { t, alvo, dx, dy } = tracarMira();
    const fim = tela(branca.x + dx * t, branca.y + dy * t);
    ctx.strokeStyle = 'rgba(255,248,234,.75)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(c.x, c.y);
    ctx.lineTo(fim.x, fim.y);
    ctx.stroke();
    ctx.setLineDash([]);
    if (alvo) {
      // batata-fantasma no ponto do choque e para onde vão as duas
      ctx.strokeStyle = 'rgba(255,248,234,.8)';
      ctx.beginPath();
      ctx.arc(fim.x, fim.y, R * S, 0, Math.PI * 2);
      ctx.stroke();
      const gx = branca.x + dx * t;
      const gy = branca.y + dy * t;
      const nx = (alvo.x - gx) / (2 * R);
      const ny = (alvo.y - gy) / (2 * R);
      const a = tela(alvo.x, alvo.y);
      // caminho da batata atingida, até a tabela (ou a boca da caçapa)
      let ta = Infinity;
      if (nx > 0) ta = Math.min(ta, (L - alvo.x) / nx);
      if (nx < 0) ta = Math.min(ta, -alvo.x / nx);
      if (ny > 0) ta = Math.min(ta, (A - alvo.y) / ny);
      if (ny < 0) ta = Math.min(ta, -alvo.y / ny);
      ta = Math.max(0, Math.min(ta, 160));
      ctx.strokeStyle = 'rgba(255,215,94,.9)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(a.x + nx * ta * S, a.y + ny * ta * S);
      ctx.stroke();
      const dot = dx * nx + dy * ny;
      const tx = dx - dot * nx;
      const ty = dy - dot * ny;
      const tl = Math.hypot(tx, ty);
      if (tl > 0.05) {
        ctx.strokeStyle = 'rgba(255,248,234,.45)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.moveTo(fim.x, fim.y);
        ctx.lineTo(fim.x + (tx / tl) * 45 * tl, fim.y + (ty / tl) * 45 * tl);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    } else {
      // bate na tabela: mostra um pedacinho da volta
      let rx = dx;
      let ry = dy;
      const ponto = { x: branca.x + dx * t, y: branca.y + dy * t };
      if (ponto.x <= R + 0.01 || ponto.x >= L - R - 0.01) rx = -rx;
      if (ponto.y <= R + 0.01 || ponto.y >= A - R - 0.01) ry = -ry;
      ctx.strokeStyle = 'rgba(255,248,234,.4)';
      ctx.setLineDash([4, 5]);
      ctx.beginPath();
      ctx.moveTo(fim.x, fim.y);
      ctx.lineTo(fim.x + rx * 50, fim.y + ry * 50);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  };

  const desenharTaco = () => {
    if (estado !== 'mirando' || pausado) return;
    const c = tela(branca.x, branca.y);
    const dx = Math.cos(mira);
    const dy = Math.sin(mira);
    const puxada = gesto.modo === 'puxar' ? gesto.puxada : teclado ? forca * 0.6 : 0;
    const recuo = R * S + 6 + puxada * 90;
    const comprimento = 330;
    const x1 = c.x - dx * recuo;
    const y1 = c.y - dy * recuo;
    const x2 = x1 - dx * comprimento;
    const y2 = y1 - dy * comprimento;
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(0,0,0,.3)';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(x1 + 4, y1 + 5);
    ctx.lineTo(x2 + 4, y2 + 5);
    ctx.stroke();
    const madeira = ctx.createLinearGradient(x1, y1, x2, y2);
    madeira.addColorStop(0, '#f3e3c0');
    madeira.addColorStop(0.55, '#d4a865');
    madeira.addColorStop(0.7, '#5a361d');
    madeira.addColorStop(1, '#3a2214');
    ctx.strokeStyle = madeira;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.strokeStyle = '#3d6fa8';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - dx * 4, y1 - dy * 4);
    ctx.stroke();
    ctx.lineCap = 'butt';
  };

  const pilula = (x, y, w, rotulo, valor) => {
    ctx.fillStyle = 'rgba(40,26,18,.88)';
    J.retangulo(ctx, x, y, w, 36, 18);
    ctx.fill();
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillStyle = '#e8d3ad';
    ctx.fillText(rotulo, x + 14, y + 18);
    ctx.textAlign = 'right';
    ctx.font = 'bold 19px system-ui, sans-serif';
    ctx.fillStyle = '#fff8ea';
    ctx.fillText(valor, x + w - 14, y + 19);
  };

  const BOTAO_ESQ = { x: 716, y: 6, w: 46, h: 36 };
  const BOTAO_DIR = { x: 768, y: 6, w: 46, h: 36 };
  const EFEITO = { x: 904, y: 24, r: 18 };
  const dentro = (p, r) => p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;

  const desenharPainel = () => {
    pilula(10, 6, 140, 'PONTOS', String(pontos));
    pilula(156, 6, 140, 'TACADAS', String(tacadas));
    pilula(302, 6, 140, 'SEQUÊNCIA', sequencia > 0 ? '×' + Math.min(sequencia + 1, 3) : '×1');
    pilula(448, 6, 140, 'RECORDE', String(Math.max(melhor, pontos)));
    // força
    const mostrada = gesto.modo === 'puxar' ? gesto.puxada : forca;
    ctx.fillStyle = 'rgba(40,26,18,.88)';
    J.retangulo(ctx, 594, 6, 116, 36, 18);
    ctx.fill();
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#e8d3ad';
    ctx.fillText('FORÇA', 608, 24);
    ctx.fillStyle = 'rgba(255,255,255,.15)';
    ctx.fillRect(656, 18, 42, 12);
    ctx.fillStyle = mostrada > 0.8 ? '#ff8a5c' : '#ffd75e';
    ctx.fillRect(656, 18, 42 * mostrada, 12);
    // botões de mira fina
    for (const [bt, seta, lado] of [[BOTAO_ESQ, '◀', -1], [BOTAO_DIR, '▶', 1]]) {
      ctx.fillStyle = girando === lado ? 'rgba(255,215,94,.9)' : 'rgba(40,26,18,.88)';
      J.retangulo(ctx, bt.x, bt.y, bt.w, bt.h, 12);
      ctx.fill();
      ctx.strokeStyle = 'rgba(232,211,173,.45)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = girando === lado ? '#2a1a12' : '#fff8ea';
      ctx.font = 'bold 16px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(seta, bt.x + bt.w / 2, bt.y + bt.h / 2 + 1);
    }
    // efeito: onde o taco bate na batata descascada
    ctx.fillStyle = 'rgba(40,26,18,.88)';
    ctx.beginPath();
    ctx.arc(EFEITO.x, EFEITO.y, EFEITO.r + 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = TIPOS.branca.cor;
    ctx.beginPath();
    ctx.arc(EFEITO.x, EFEITO.y, EFEITO.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(EFEITO.x - EFEITO.r, EFEITO.y);
    ctx.lineTo(EFEITO.x + EFEITO.r, EFEITO.y);
    ctx.stroke();
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.arc(EFEITO.x, EFEITO.y - efeito * EFEITO.r * 0.65, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 10px system-ui, sans-serif';
    ctx.fillStyle = '#e8d3ad';
    ctx.textAlign = 'right';
    ctx.fillText('EFEITO', EFEITO.x - EFEITO.r - 8, EFEITO.y + 1);
  };

  const desenharTextos = () => {
    if (estado === 'mirando' && !pausado && (dica > 0 || naMao)) {
      ctx.globalAlpha = naMao ? 1 : dica;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 17px system-ui, sans-serif';
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(29,20,16,.85)';
      let texto = teclado ? '← → miram · ↑ ↓ força · espaço dá a tacada' : 'Toque na mesa para mirar · puxe a batata branca para trás e solte';
      if (naMao) texto = teclado ? 'I J K L mudam a batata branca de lugar na cabeceira' : 'Arraste a batata branca para mudar de lugar na cabeceira';
      const y = H - 10;
      ctx.strokeText(texto, W / 2, y);
      ctx.fillStyle = '#fff8ea';
      ctx.fillText(texto, W / 2, y);
      ctx.globalAlpha = 1;
    }
    for (const f of flutuantes) {
      ctx.globalAlpha = Math.min(1, f.vida * 2);
      ctx.font = 'bold 22px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(29,20,16,.9)';
      ctx.strokeText(f.texto, f.x, f.y);
      ctx.fillStyle = f.cor;
      ctx.fillText(f.texto, f.x, f.y);
    }
    ctx.globalAlpha = 1;
    if (aviso) {
      const t = 1 - aviso.vida / aviso.total;
      const escala = reduzir ? 1 : Math.min(1, 0.6 + t * 4);
      ctx.save();
      ctx.globalAlpha = Math.min(1, aviso.vida * 2.5);
      ctx.translate(W / 2, Y0 + (A * S) / 2);
      ctx.scale(escala, escala);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold ' + aviso.tamanho + 'px Georgia, serif';
      ctx.lineWidth = 8;
      ctx.strokeStyle = 'rgba(29,20,16,.9)';
      ctx.strokeText(aviso.texto, 0, 0);
      ctx.fillStyle = aviso.cor;
      ctx.fillText(aviso.texto, 0, 0);
      ctx.restore();
    }
    for (const q of particulas) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, q.vida * 2);
      ctx.translate(q.x, q.y);
      ctx.rotate(q.giro);
      ctx.fillStyle = q.cor;
      ctx.fillRect(-q.tam / 2, -q.tam / 4, q.tam, q.tam / 2);
      ctx.restore();
    }
  };

  const desenhar = () => {
    desenharMesa();
    desenharMira();
    for (const b of bolas) if (!b.ativa) desenharBatata(b);
    for (const b of bolas) if (b.ativa) desenharBatata(b);
    desenharTaco();
    desenharPainel();
    desenharTextos();
  };

  /* ---------- telas, botões e recordes (HTML) ---------- */
  const caixa = canvas.closest('.tela-jogo');
  const painel = document.getElementById('painel');
  const painelTitulo = document.getElementById('painel-titulo');
  const painelTexto = document.getElementById('painel-texto');
  const botaoPainel = document.getElementById('botao-painel');
  const botaoPausa = document.getElementById('botao-pausa');
  const botaoSom = document.getElementById('botao-som');
  const botaoMusica = document.getElementById('botao-musica');
  const botaoTelaCheia = document.getElementById('botao-tela-cheia');
  const listaRecordes = document.getElementById('lista-recordes');
  const botaoApagar = document.getElementById('apagar-recordes');

  const mostrarPainel = (titulo, linhas, rotulo) => {
    painel.setAttribute('data-estado', pausado ? 'pausado' : estado);
    painelTitulo.textContent = titulo;
    painelTexto.replaceChildren(...linhas.map((texto) => {
      const p = document.createElement('p');
      p.textContent = texto;
      return p;
    }));
    botaoPainel.textContent = rotulo;
    painel.hidden = false;
    caixa.classList.remove('jogando');
    botaoPainel.focus({ preventScroll: true });
  };

  const mostrarRecordes = () => {
    const lista = recordes.ler();
    melhor = lista.length ? lista[0].pontos : 0;
    if (!lista.length) {
      const li = document.createElement('li');
      li.textContent = 'Nenhum recorde ainda. Jogue uma partida!';
      listaRecordes.replaceChildren(li);
      return;
    }
    listaRecordes.replaceChildren(...lista.map((r) => {
      const li = document.createElement('li');
      const detalhe = r.limpou && Number.isFinite(r.tacadas) ? ' · mesa limpa em ' + r.tacadas + ' tacadas' : '';
      li.textContent = r.pontos + ' pontos' + detalhe + ', em ' + J.dataBR(r.data);
      return li;
    }));
  };

  const comecar = () => {
    armarMesa();
    pontos = 0;
    tacadas = TACADAS;
    usadas = 0;
    sequencia = 0;
    efeito = 0;
    forca = 0.5;
    particulas = [];
    flutuantes = [];
    aviso = null;
    dica = 1;
    girando = 0;
    teclas.clear();
    gesto.modo = null;
    mostrarRecordes();
    estado = 'mirando';
    pausado = false;
    painel.hidden = true;
    caixa.classList.add('jogando');
    const area = caixa.getBoundingClientRect();
    if (area.top < 0 || area.bottom > window.innerHeight) caixa.scrollIntoView({ block: 'center', behavior: reduzir ? 'auto' : 'smooth' });
    botaoPausa.disabled = false;
    botaoPausa.textContent = 'Pausar';
    canvas.focus({ preventScroll: true });
    J.som.musica('sinuca');
  };

  const pausar = () => {
    if (pausado || estado === 'inicio' || estado === 'fim') return;
    pausado = true;
    teclas.clear();
    girando = 0;
    gesto.modo = null;
    botaoPausa.textContent = 'Continuar';
    J.som.pararMusica();
    mostrarPainel('Pausado', ['A mesa espera por você.'], 'Continuar');
  };

  const continuar = () => {
    pausado = false;
    painel.hidden = true;
    caixa.classList.add('jogando');
    botaoPausa.textContent = 'Pausar';
    canvas.focus({ preventScroll: true });
    J.som.musica('sinuca');
  };

  const terminar = (limpou) => {
    estado = 'fim';
    teclas.clear();
    girando = 0;
    botaoPausa.disabled = true;
    const bonus = limpou ? tacadas * 5 : 0;
    pontos += bonus;
    const resultado = recordes.salvar(pontos, { tacadas: usadas, limpou });
    J.som.pararMusica();
    J.som.tocar(limpou ? 'strike' : 'fim');
    mostrarRecordes();
    let titulo = limpou ? 'Mesa limpa!' : 'Fim de jogo';
    if (resultado.posicao === 0 && pontos > 0) titulo = (limpou ? 'Mesa limpa e ' : '') + 'novo recorde!';
    else if (resultado.posicao > 0) titulo += ': ' + (resultado.posicao + 1) + 'º lugar nos seus recordes';
    const sobra = restantes();
    const detalheLimpa = tacadas === 0
      ? 'Mesa limpa em ' + usadas + ' tacadas'
      : tacadas === 1
        ? 'Mesa limpa em ' + usadas + ' tacadas · bônus de 5 pela tacada que sobrou'
        : 'Mesa limpa em ' + usadas + ' tacadas · bônus de ' + bonus + ' pelas ' + tacadas + ' tacadas que sobraram';
    mostrarPainel(titulo.charAt(0).toUpperCase() + titulo.slice(1), [
      pontos + ' pontos',
      limpou
        ? detalheLimpa
        : 'As tacadas acabaram com ' + sobra + (sobra === 1 ? ' batata' : ' batatas') + ' na mesa'
    ], 'Jogar de novo');
  };

  botaoPainel.addEventListener('click', () => {
    if (pausado) continuar();
    else comecar();
  });

  botaoPausa.addEventListener('click', () => {
    if (pausado) continuar();
    else pausar();
  });

  J.som.botao(botaoSom);
  J.som.botaoMusica(botaoMusica);

  J.telaCheia({
    caixa,
    botao: botaoTelaCheia,
    botaoSair: document.getElementById('sair-tela-cheia'),
    ajustar,
    aoSair: pausar
  });

  let confirmarApagar = null;
  let avisoApagar = null;
  botaoApagar.addEventListener('click', () => {
    clearTimeout(avisoApagar);
    if (!confirmarApagar) {
      botaoApagar.textContent = 'Clique de novo para confirmar';
      confirmarApagar = setTimeout(() => {
        botaoApagar.textContent = 'Apagar meus recordes';
        confirmarApagar = null;
      }, 4000);
      return;
    }
    clearTimeout(confirmarApagar);
    confirmarApagar = null;
    recordes.apagar();
    botaoApagar.textContent = 'Recordes apagados';
    avisoApagar = setTimeout(() => { botaoApagar.textContent = 'Apagar meus recordes'; }, 2500);
    mostrarRecordes();
  });

  /* ---------- controles: mouse e dedo ---------- */
  const podeMirar = () => estado === 'mirando' && !pausado;

  const moverBranca = (x, y) => {
    const nx = J.limitar(x, R, CABECEIRA);
    const ny = J.limitar(y, R, A - R);
    if (livre(nx, ny, branca)) {
      branca.x = nx;
      branca.y = ny;
    }
  };

  const apontar = (p) => {
    const c = tela(branca.x, branca.y);
    if (Math.hypot(p.x - c.x, p.y - c.y) > 4) mira = Math.atan2(p.y - c.y, p.x - c.x);
  };

  canvas.addEventListener('pointerdown', (evento) => {
    if (!podeMirar()) return;
    evento.preventDefault();
    teclado = false;
    const p = ponto(evento);
    if (canvas.setPointerCapture && evento.pointerId !== undefined) {
      try { canvas.setPointerCapture(evento.pointerId); } catch (erro) { /* sem captura, segue igual */ }
    }
    if (dentro(p, BOTAO_ESQ) || dentro(p, BOTAO_DIR)) {
      girando = dentro(p, BOTAO_ESQ) ? -1 : 1;
      tGirando = 0;
      mira += girando * 0.0035;
      gesto.modo = 'girar';
      return;
    }
    if (Math.hypot(p.x - EFEITO.x, p.y - EFEITO.y) < EFEITO.r + 10) {
      efeito = J.limitar(Math.round((-(p.y - EFEITO.y) / (EFEITO.r * 0.65)) * 2) / 2, -1, 1);
      gesto.modo = null;
      return;
    }
    if (p.y < 48) return;
    const c = tela(branca.x, branca.y);
    if (Math.hypot(p.x - c.x, p.y - c.y) < 46) {
      gesto.modo = naMao ? 'mover' : 'puxar';
      gesto.inicio = p;
      gesto.origem = { x: branca.x, y: branca.y };
      gesto.puxada = 0;
      return;
    }
    naMao = false;
    gesto.modo = 'mirar';
    apontar(p);
  });

  canvas.addEventListener('pointermove', (evento) => {
    if (!gesto.modo || !podeMirar()) return;
    const p = ponto(evento);
    if (gesto.modo === 'mirar') apontar(p);
    else if (gesto.modo === 'mover') {
      const m = mesa(p.x, p.y);
      const m0 = mesa(gesto.inicio.x, gesto.inicio.y);
      moverBranca(gesto.origem.x + m.x - m0.x, gesto.origem.y + m.y - m0.y);
    } else if (gesto.modo === 'puxar') {
      const c = tela(branca.x, branca.y);
      const recuo = -((p.x - c.x) * Math.cos(mira) + (p.y - c.y) * Math.sin(mira));
      gesto.puxada = J.limitar((recuo - 12) / 160, 0, 1);
    }
  });

  const soltar = (evento) => {
    const modo = gesto.modo;
    gesto.modo = null;
    girando = 0;
    if (modo === 'puxar' && podeMirar() && gesto.puxada > 0.03) {
      tacar(mira, gesto.puxada, efeito);
      if (evento) evento.preventDefault();
    }
    gesto.puxada = 0;
  };
  canvas.addEventListener('pointerup', soltar);
  canvas.addEventListener('pointercancel', () => { gesto.modo = null; gesto.puxada = 0; girando = 0; });

  /* ---------- controles: teclado ---------- */
  const TECLAS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' ', 'Shift', 'w', 'W', 's', 'S', 'i', 'I', 'j', 'J', 'k', 'K', 'l', 'L'];
  document.addEventListener('keydown', (evento) => {
    if (estado === 'inicio' || estado === 'fim') return;
    if (evento.key === 'p' || evento.key === 'P') {
      if (pausado) continuar();
      else pausar();
      return;
    }
    if (evento.key === 'Escape') {
      pausar();
      return;
    }
    if (pausado || !TECLAS.includes(evento.key)) return;
    evento.preventDefault();
    teclado = true;
    if (estado !== 'mirando') return;
    teclas.add(evento.key);
    if (evento.key === 'w' || evento.key === 'W') efeito = J.limitar(efeito + 0.5, -1, 1);
    if (evento.key === 's' || evento.key === 'S') efeito = J.limitar(efeito - 0.5, -1, 1);
    if (evento.key === ' ' && !evento.repeat) tacar(mira, forca, efeito);
  });
  document.addEventListener('keyup', (evento) => { teclas.delete(evento.key); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pausar(); });
  window.addEventListener('blur', () => { teclas.clear(); girando = 0; });

  /* Gancho só para os testes automáticos (fica desligado no site). */
  if (window.__testeSinuca) {
    window.__sinuca = {
      get estado() { return estado; },
      get bolas() { return bolas.filter((b) => b.ativa).map((b) => ({ tipo: b.tipo, x: b.x, y: b.y })); },
      get pontos() { return pontos; },
      get tacadas() { return tacadas; },
      get usadas() { return usadas; },
      get mira() { return mira; },
      get naMao() { return naMao; },
      tacar: (angulo, f, e) => { mira = angulo; tacar(angulo, f, e || 0); },
      tela, R, L, A, V_MIN, V_MAX, ATRITO_FIXO, ATRITO_PROPORCIONAL, CACAPAS
    };
  }

  /* ---------- início ---------- */
  armarMesa();
  mostrarRecordes();
  mostrarPainel('Pronto para jogar?', [
    'Toque na mesa para mirar. Depois puxe a batata branca para trás e solte: quanto mais puxar, mais forte.',
    'Encaçape as 15 batatas em até 25 tacadas. A dourada vale 10.'
  ], 'Começar');
  J.laco(passo);
  J.mostrarAoAbrir(caixa);
})();
