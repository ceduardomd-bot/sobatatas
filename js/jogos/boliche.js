/* Só Batatas — jogo Boliche de Batata
   Boliche de 10 pinos com uma batata no lugar da bola. A física é simples: tudo se move
   num plano visto de cima, medido em centímetros, e o desenho projeta a pista em perspectiva.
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
  const recordes = J.recordes('sobatatas:boliche:recordes');
  const sorte = (a, b) => a + Math.random() * (b - a);
  const agora = (evento) => (evento && Number.isFinite(evento.timeStamp) && evento.timeStamp > 0 ? evento.timeStamp : performance.now());

  /* ---------- pista (centímetros) ---------- */
  const MEIA = 52.5;                         // meia largura da pista (105 cm)
  const CANALETA = 24;
  const ENTRE_PISTAS = 2 * MEIA + 2 * CANALETA + 16;
  const PINO1 = 1800;                        // da linha de falta até o pino 1
  const ESPACO = 30.5;                       // entre pinos vizinhos
  const FILA = (ESPACO * Math.sqrt(3)) / 2;  // entre fileiras de pinos
  const FIM_DECK = PINO1 + 3 * FILA + 45;    // depois daqui vem o fosso
  const PAREDE = FIM_DECK + 80;
  const R_BATATA = 13;
  const R_PINO = 6;
  const ALT_PINO = 38;
  const M_BATATA = 9;
  const M_PINO = 1.5;
  const V_MIN = 450;                         // cm/s
  const V_MAX = 1000;
  const CURVA = 75;                          // força do efeito (cm/s²) no fim da pista
  const DERRUBA = 40;                        // velocidade mínima (cm/s) para um pino cair
  const PASSO = 1 / 240;                     // passo fixo da física (s)
  const LATERAL = MEIA + CANALETA + 8;      // paredes dos lados da área dos pinos
  const ALCANCE = R_PINO + 7;                // um pino em movimento derruba quem chega a esta distância
  const Z_INICIO = -10;

  /* ---------- câmera: atrás da batata, um pouco acima, olhando para baixo ---------- */
  const CAM_ALTURA = 150;
  const INCLINA = 0.21;
  const SEN = Math.sin(INCLINA);
  const COS = Math.cos(INCLINA);
  const FOCO = 1033;
  const CENTRO_Y = 296;
  const CAM_INICIO = -350;
  const CAM_FIM = PINO1 - 500;
  let camZ = CAM_INICIO;

  /* (x, altura, z) da pista → ponto na tela, com a escala (pixels por centímetro) naquele lugar. */
  const projetar = (x, h, z) => {
    const dz = z - camZ;
    const dy = h - CAM_ALTURA;
    const prof = Math.max(dz * COS - dy * SEN, 5);
    const s = FOCO / prof;
    return { x: W / 2 + x * s, y: CENTRO_Y - (dy * COS + dz * SEN) * s, s };
  };

  /* ---------- estado ---------- */
  let estado = 'inicio';        // inicio | mirando | rolando | resultado | fim
  let pausado = false;
  let relogio = 0;
  let acumulado = 0;
  let tremor = 0;
  let jogadas = [];             // pinos derrubados em cada bola
  let rodada = 0;               // 0 a 9
  let bola = 0;                 // bola dentro da rodada
  let emPeAntes = 10;
  let proxima = null;
  let espera = 0;
  let tRolando = 0;
  let calma = 0;
  let tocouPinos = false;
  let lugar = 0;                // onde o jogador deixou a batata (x)
  let melhor = 0;
  let pinos = [];
  let particulas = [];
  let aviso = null;
  let dica = 1;                 // opacidade da dica do primeiro arremesso
  let batata = null;
  // teclado
  let teclado = false;
  let mira = 0;                 // tangente do ângulo de saída
  let efeitoTeclado = 0;
  let carregando = false;
  let forca = 0;
  let forcaSobe = true;
  const teclas = new Set();
  // gesto (mouse ou dedo)
  const gesto = { ativo: false, amostras: [], lancando: false, base: 0, x0: 0 };

  /* ---------- pinos e batata ---------- */
  const armarPinos = () => {
    pinos = [];
    for (let fila = 0; fila < 4; fila++) {
      for (let i = 0; i <= fila; i++) {
        pinos.push({
          n: (fila * (fila + 1)) / 2 + i + 1,
          x: (i - fila / 2) * ESPACO,
          z: PINO1 + fila * FILA,
          vx: 0, vz: 0,
          estado: 'pe',           // pe | caindo | deitado | fora
          inclina: 0, dirx: 0, dirz: 1,
          balanco: 0, fase: 0, empurrado: false, afunda: 0
        });
      }
    }
  };

  const limparCaidos = () => {
    pinos = pinos.filter((p) => p.estado === 'pe');
    for (const p of pinos) { p.vx = 0; p.vz = 0; p.balanco = 0; }
  };

  const prepararBatata = () => {
    batata = { x: lugar, z: Z_INICIO, vx: 0, vz: 0, giro: 0, fase: 0, vies: 0, efeito: 0, ativa: false, canaleta: false, lado: 0, visivel: true };
  };

  const emPe = () => pinos.filter((p) => p.estado === 'pe').length;

  /* ---------- pontuação (a do boliche de verdade) ---------- */
  const marca = (n) => (n === 0 ? '−' : String(n));
  const pontuar = (lista) => {
    const quadros = [];
    let i = 0;
    let soma = 0;
    let conhecido = true;
    for (let f = 0; f < 10; f++) {
      const a = lista[i];
      const b = lista[i + 1];
      const c = lista[i + 2];
      let marcas = [];
      let pts = null;
      if (a === undefined) {
        quadros.push({ marcas, total: null });
        conhecido = false;
        continue;
      }
      if (f < 9) {
        if (a === 10) {
          marcas = ['', 'X'];
          if (b !== undefined && c !== undefined) pts = 10 + b + c;
          i += 1;
        } else if (b === undefined) {
          marcas = [marca(a)];
          i += 1;
        } else {
          marcas = [marca(a), a + b === 10 ? '/' : marca(b)];
          if (a + b < 10) pts = a + b;
          else if (c !== undefined) pts = 10 + c;
          i += 2;
        }
      } else {
        marcas.push(a === 10 ? 'X' : marca(a));
        if (b !== undefined) {
          if (a === 10) marcas.push(b === 10 ? 'X' : marca(b));
          else marcas.push(a + b === 10 ? '/' : marca(b));
        }
        if (c !== undefined) {
          if (a === 10 && b !== 10) marcas.push(b + c === 10 ? '/' : marca(c));
          else marcas.push(c === 10 ? 'X' : marca(c));
        }
        const extra = a === 10 || (b !== undefined && a + b === 10);
        const completa = extra ? c !== undefined : b !== undefined;
        if (completa) pts = a + b + (c || 0);
      }
      if (pts === null) conhecido = false;
      if (conhecido) soma += pts;
      quadros.push({ marcas, total: conhecido ? soma : null });
    }
    return { quadros, total: soma };
  };
  /* fim da pontuação */

  /* ---------- arremesso ---------- */
  const lancar = (velocidade, tangente, efeito) => {
    const vz = velocidade / Math.sqrt(1 + tangente * tangente);
    Object.assign(batata, {
      vz, vx: vz * tangente, efeito,
      vies: sorte(-5, 5), fase: sorte(0, Math.PI * 2), ativa: true
    });
    lugar = batata.x;
    estado = 'rolando';
    tRolando = 0;
    calma = 0;
    acumulado = 0;
    tocouPinos = false;
    emPeAntes = emPe();
    if (efeito) avisar(efeito < 0 ? 'Efeito para a esquerda' : 'Efeito para a direita', '#ffd36b', 0.9, 300, 24);
    J.som.tocar('rolar');
  };

  /* ---------- física ---------- */
  const pontoNoSegmento = (ax, az, bx, bz, px, pz) => {
    const dx = bx - ax;
    const dz = bz - az;
    const comp2 = dx * dx + dz * dz;
    const t = comp2 ? J.limitar(((px - ax) * dx + (pz - az) * dz) / comp2, 0, 1) : 0;
    return { x: ax + dx * t, z: az + dz * t };
  };

  const derrubar = (p) => {
    // pinos nunca caem exatamente na mesma direção
    const giro = sorte(-0.45, 0.45);
    const vx = p.vx * Math.cos(giro) - p.vz * Math.sin(giro);
    p.vz = p.vx * Math.sin(giro) + p.vz * Math.cos(giro);
    p.vx = vx;
    const v = Math.hypot(p.vx, p.vz) || 1;
    p.estado = 'caindo';
    p.dirx = p.vx / v;
    p.dirz = p.vz / v;
    p.inclina = 0;
    if (!tocouPinos) {
      tocouPinos = true;
      J.som.tocar('pinos');
      if (!reduzir) tremor = 0.15;
    }
  };

  /* Um pino em pé que levou um empurrão: cai, ou só balança se o toque foi fraco. */
  const golpe = (p) => {
    const v = Math.hypot(p.vx, p.vz);
    if (v >= DERRUBA) {
      derrubar(p);
      return;
    }
    if (v > 0) {
      p.dirx = p.vx / v;
      p.dirz = p.vz / v;
    }
    p.balanco = Math.min(0.3, p.balanco + v / 150);
    p.vx = 0;
    p.vz = 0;
  };

  const colidirBatata = () => {
    const b = batata;
    if (b.z < PINO1 - 40) return;
    for (const p of pinos) {
      if (p.estado === 'fora') continue;
      if (p.estado === 'pe') {
        const dx = p.x - b.x;
        const dz = p.z - b.z;
        const d = Math.hypot(dx, dz);
        const minimo = R_BATATA + R_PINO;
        if (d >= minimo || d === 0) continue;
        const nx = dx / d;
        const nz = dz / d;
        const rel = (b.vx - p.vx) * nx + (b.vz - p.vz) * nz;
        if (rel > 0) {
          const j = (1.6 * rel) / (1 / M_BATATA + 1 / M_PINO);
          b.vx -= (j / M_BATATA) * nx;
          b.vz -= (j / M_BATATA) * nz;
          p.vx += (j / M_PINO) * nx * sorte(0.9, 1.1);
          p.vz += (j / M_PINO) * nz * sorte(0.9, 1.1);
        }
        const sobra = minimo - d;
        b.x -= nx * sobra * 0.2;
        b.z -= nz * sobra * 0.2;
        p.x += nx * sobra * 0.8;
        p.z += nz * sobra * 0.8;
        golpe(p);
      } else if (!p.empurrado) {
        const alcance = ALT_PINO * Math.sin(p.inclina);
        const q = pontoNoSegmento(p.x, p.z, p.x + p.dirx * alcance, p.z + p.dirz * alcance, b.x, b.z);
        const dx = q.x - b.x;
        const dz = q.z - b.z;
        const d = Math.hypot(dx, dz);
        if (d > R_BATATA + 3.5) continue;
        const nx = d ? dx / d : 0;
        const nz = d ? dz / d : 1;
        p.empurrado = true;
        p.vx += b.vx * 0.5 + nx * 80;
        p.vz += b.vz * 0.5 + nz * 80;
        b.vz *= 0.97;
      }
    }
  };

  const moverPino = (p, h) => {
    if (p.estado === 'pe') return;
    if (p.estado === 'fora') {         // no fosso: afunda e para na almofada do fundo
      p.z = Math.min(p.z + p.vz * h, PAREDE - 10);
      p.x += p.vx * h;
      p.vx *= 1 - h * 3;
      p.vz *= 1 - h * 3;
      p.afunda = Math.min(40, p.afunda + h * 160);
      p.inclina = Math.min(Math.PI / 2, p.inclina + h * 7);
      return;
    }
    if (p.estado === 'caindo') {
      p.inclina += h * 7;
      if (p.inclina >= Math.PI / 2) {
        p.inclina = Math.PI / 2;
        p.estado = 'deitado';
      }
    }
    const v = Math.hypot(p.vx, p.vz);
    if (v > 0) {
      const nova = Math.max(0, v - (p.estado === 'deitado' ? 180 : 100) * h);
      p.vx *= nova / v;
      p.vz *= nova / v;
    }
    p.x += p.vx * h;
    p.z += p.vz * h;
    if (p.z > FIM_DECK + 5) {
      p.estado = 'fora';               // caiu no fosso
      return;
    }
    if (Math.abs(p.x) > LATERAL - 5) { // bate na parede do lado e volta
      p.x = Math.sign(p.x) * (LATERAL - 5);
      p.vx = -p.vx * 0.6;
      p.dirx = -p.dirx;
    }
    // o corpo do pino, caindo ou deslizando, derruba quem está em pé no caminho
    const vel = Math.max(Math.hypot(p.vx, p.vz), p.estado === 'caindo' ? 90 : 0);
    if (vel < 15) return;
    const alcance = ALT_PINO * Math.sin(p.inclina);
    const bx = p.x + p.dirx * alcance;
    const bz = p.z + p.dirz * alcance;
    for (const q of pinos) {
      if (q.estado !== 'pe') continue;
      const c = pontoNoSegmento(p.x, p.z, bx, bz, q.x, q.z);
      const dx = q.x - c.x;
      const dz = q.z - c.z;
      const d = Math.hypot(dx, dz);
      if (d > ALCANCE) continue;
      const nx = d ? dx / d : p.dirx;
      const nz = d ? dz / d : p.dirz;
      q.vx = nx * vel * 0.7 + p.vx * 0.3;
      q.vz = nz * vel * 0.7 + p.vz * 0.3;
      golpe(q);
      p.vx *= 0.85;
      p.vz *= 0.85;
    }
  };

  const fisica = (h) => {
    const b = batata;
    if (b.ativa) {
      b.fase += h * 6;
      let ax = 0;
      if (!b.canaleta) {
        const gancho = J.limitar((b.z - 600) / 1000, 0, 1);
        ax = b.vies + Math.sin(b.fase) * 10 + b.efeito * CURVA * gancho;
      }
      b.vx += ax * h;
      b.x += b.vx * h;
      b.z += b.vz * h;
      b.vz = Math.max(b.vz - 8 * h, 60);
      b.giro += (Math.hypot(b.vx, b.vz) / R_BATATA) * h;
      if (!b.canaleta && Math.abs(b.x) > MEIA && b.z < FIM_DECK) {
        b.canaleta = true;
        b.lado = Math.sign(b.x);
        b.vx = 0;
        J.som.tocar('canaleta');
      }
      if (b.canaleta) b.x += (b.lado * (MEIA + CANALETA / 2) - b.x) * Math.min(1, h * 12);
      else colidirBatata();
      if (b.z > PAREDE - 14) {
        b.z = PAREDE - 14;
        b.ativa = false;
      }
    }
    for (const p of pinos) moverPino(p, h);
  };

  /* ---------- rodadas ---------- */
  const avisar = (texto, cor, vida, y, tamanho) => {
    aviso = { texto, cor, vida, total: vida, y, tamanho };
  };

  const confete = () => {
    if (reduzir) return;
    const cores = ['#f2c14e', '#c99a5b', '#fff8ea', '#e07a5f'];
    for (let i = 0; i < 70; i++) {
      particulas.push({
        x: W / 2 + sorte(-80, 80), y: 230, vx: sorte(-420, 420), vy: sorte(-520, -120),
        vida: sorte(1, 1.8), cor: cores[i % cores.length], tam: sorte(3, 7), giro: sorte(0, 6)
      });
    }
  };

  /* Depois de cada bola: decide se a rodada acabou, se os pinos voltam todos e se o jogo terminou. */
  const decidir = (restantes) => {
    if (rodada < 9) {
      if (bola === 0 && restantes > 0) return { fimDaRodada: false, rackNovo: false };
      return { fimDaRodada: true };
    }
    const r = jogadas.slice(jogadas.length - bola - 1);
    if (bola === 0) return { fimDaRodada: false, rackNovo: restantes === 0 };
    if (bola === 1 && (r[0] === 10 || r[0] + r[1] === 10)) return { fimDaRodada: false, rackNovo: restantes === 0 };
    return { fimDoJogo: true };
  };

  const avaliar = () => {
    const restantes = emPe();
    const n = emPeAntes - restantes;
    jogadas.push(n);
    if (emPeAntes === 10 && n === 10) {
      avisar('STRIKE!', '#ffd36b', 2, 230, 72);
      J.som.tocar('strike');
      confete();
    } else if (restantes === 0) {
      avisar('SPARE!', '#ffd36b', 1.8, 230, 64);
      J.som.tocar('bonus');
      confete();
    } else if (n === 0) {
      avisar(batata.canaleta ? 'Canaleta!' : 'Nenhum pino', '#fff8ea', 1.6, 230, 48);
    } else {
      avisar(n === 1 ? '1 pino' : n + ' pinos', '#fff8ea', 1.6, 230, 48);
    }
    proxima = decidir(restantes);
    estado = 'resultado';
    espera = n === 10 ? 2 : 1.6;
  };

  const proximaBola = () => {
    if (proxima.fimDoJogo) {
      terminar();
      return;
    }
    if (proxima.fimDaRodada) {
      rodada += 1;
      bola = 0;
      armarPinos();
    } else {
      bola += 1;
      if (proxima.rackNovo) armarPinos();
      else limparCaidos();
    }
    prepararBatata();
    estado = 'mirando';
  };

  /* ---------- laço ---------- */
  const mirar = (dt) => {
    if (teclas.has('ArrowLeft')) batata.x -= 45 * dt;
    if (teclas.has('ArrowRight')) batata.x += 45 * dt;
    batata.x = J.limitar(batata.x, -MEIA + R_BATATA, MEIA - R_BATATA);
    if (teclas.has('a') || teclas.has('A')) mira -= 0.03 * dt;
    if (teclas.has('d') || teclas.has('D')) mira += 0.03 * dt;
    mira = J.limitar(mira, -0.06, 0.06);
    if (carregando) {
      forca += dt * 1.25 * (forcaSobe ? 1 : -1);
      if (forca >= 1) { forca = 1; forcaSobe = false; }
      if (forca <= 0) { forca = 0; forcaSobe = true; }
    }
  };

  const passo = (dt) => {
    relogio += dt;
    if (!pausado) {
      if (estado === 'mirando') mirar(dt);
      if (estado === 'rolando') {
        acumulado += dt;
        while (acumulado >= PASSO) {
          fisica(PASSO);
          acumulado -= PASSO;
        }
        tRolando += dt;
        const mexendo = pinos.some((p) => p.estado === 'caindo' || (p.estado === 'deitado' && Math.hypot(p.vx, p.vz) > 8));
        calma = !batata.ativa && !mexendo ? calma + dt : 0;
        if (calma > 0.5 || tRolando > 9) avaliar();
      } else if (estado === 'resultado') {
        espera -= dt;
        if (espera <= 0) proximaBola();
      }
      for (const p of pinos) {
        if (p.balanco > 0) {
          p.fase += dt * 14;
          p.balanco = Math.max(0, p.balanco - dt * 0.35);
        }
      }
      for (const q of particulas) {
        q.vy += 900 * dt;
        q.x += q.vx * dt;
        q.y += q.vy * dt;
        q.vida -= dt;
        q.giro += dt * 8;
      }
      particulas = particulas.filter((q) => q.vida > 0 && q.y < H + 20);
      if (aviso) {
        aviso.vida -= dt;
        if (aviso.vida <= 0) aviso = null;
      }
      if (tremor > 0) tremor -= dt;
      if (jogadas.length > 0 || estado === 'rolando') dica = Math.max(0, dica - dt * 2);
      let alvo = CAM_INICIO;
      if (estado === 'rolando') alvo = J.limitar(batata.z - 350, CAM_INICIO, CAM_FIM);
      else if (estado === 'resultado') alvo = camZ;
      camZ += (alvo - camZ) * Math.min(1, dt * (estado === 'rolando' ? 8 : 4));
    }
    desenhar();
  };

  /* ---------- desenho ---------- */
  const poligono = (pontos, cor) => {
    ctx.beginPath();
    pontos.forEach(([x, h, z], i) => {
      const p = projetar(x, h, z);
      if (i) ctx.lineTo(p.x, p.y);
      else ctx.moveTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.fillStyle = cor;
    ctx.fill();
  };
  const faixa = (x1, x2, z1, z2, cor) => {
    const perto = camZ + 60;
    const a = Math.max(z1, perto);
    if (z2 <= a) return;
    poligono([[x1, 0, a], [x2, 0, a], [x2, 0, z2], [x1, 0, z2]], cor);
  };
  const linha = (x1, z1, x2, z2, cor, largura) => {
    const perto = camZ + 60;
    const a = Math.max(z1, perto);
    if (z2 <= a) return;
    const p = projetar(x1, 0, a);
    const q = projetar(x2, 0, z2);
    ctx.strokeStyle = cor;
    ctx.lineWidth = largura;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(q.x, q.y);
    ctx.stroke();
  };

  const desenharPista = (k) => {
    const o = k * ENTRE_PISTAS;
    const principal = k === 0;
    const borda = MEIA + CANALETA;
    faixa(o - borda - 8, o + borda + 8, -2000, FIM_DECK, principal ? '#2b1e18' : '#241913');
    faixa(o - borda, o + borda, -2000, 0, principal ? '#d4a76a' : '#8a6a45');
    faixa(o - borda, o - MEIA, 0, FIM_DECK, principal ? '#4a3a33' : '#33271f');
    faixa(o + MEIA, o + borda, 0, FIM_DECK, principal ? '#4a3a33' : '#33271f');
    faixa(o - MEIA, o + MEIA, 0, FIM_DECK, principal ? '#e2b577' : '#93714a');
    faixa(o - MEIA, o + MEIA, PINO1 - 40, FIM_DECK, principal ? 'rgba(255,240,210,.18)' : 'rgba(255,240,210,.06)');
    faixa(o - borda, o + borda, FIM_DECK, PAREDE, '#120c09');
    faixa(o - borda, o + borda, 0, 3, principal ? '#8c3b2a' : '#5a2a1e');
    if (!principal) return;
    // tábuas
    for (let t = 1; t < 39; t++) {
      const x = -MEIA + (t * 2 * MEIA) / 39;
      linha(x, 0, x, FIM_DECK, t % 5 === 0 ? 'rgba(122,84,44,.35)' : 'rgba(122,84,44,.14)', 1);
    }
    // setas de mira, a 4,6 m da linha de falta
    ctx.fillStyle = '#7a4f2a';
    for (let t = 5; t <= 35; t += 5) {
      const x = -MEIA + (t * 2 * MEIA) / 39;
      const zBase = 460 + Math.abs(t - 20) * 3;
      poligono([[x, 0, zBase + 26], [x - 2.4, 0, zBase], [x + 2.4, 0, zBase]], '#8a5a30');
    }
    // marcas do lugar de cada pino
    ctx.fillStyle = 'rgba(122,84,44,.5)';
    for (let fila = 0; fila < 4; fila++) {
      for (let i = 0; i <= fila; i++) {
        const p = projetar((i - fila / 2) * ESPACO, 0, PINO1 + fila * FILA);
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, 3 * p.s, 1.2 * p.s, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  const desenharCenario = () => {
    const fundo = ctx.createLinearGradient(0, 0, 0, H);
    fundo.addColorStop(0, '#1d1410');
    fundo.addColorStop(1, '#3a2a22');
    ctx.fillStyle = fundo;
    ctx.fillRect(0, 0, W, H);
    // parede do fundo, com uma placa sobre cada pista
    poligono([[-1200, 0, PAREDE], [1200, 0, PAREDE], [1200, 220, PAREDE], [-1200, 220, PAREDE]], '#5a2e22');
    poligono([[-1200, 150, PAREDE], [1200, 150, PAREDE], [1200, 158, PAREDE], [-1200, 158, PAREDE]], '#7a3d2c');
    for (let k = -2; k <= 2; k++) {
      const o = k * ENTRE_PISTAS;
      poligono([[o - 70, 100, PAREDE], [o + 70, 100, PAREDE], [o + 70, 140, PAREDE], [o - 70, 140, PAREDE]], k === 0 ? '#f2c14e' : '#8c6a3a');
    }
    const placa = projetar(0, 120, PAREDE);
    ctx.fillStyle = '#392c23';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold ' + Math.max(5, Math.round(13 * placa.s)) + 'px Georgia, serif';
    ctx.fillText('SÓ BATATAS', placa.x, placa.y);
    for (const k of [-2, 2, -1, 1, 0]) desenharPista(k);
    // laterais da área dos pinos
    for (const lado of [-1, 1]) {
      const x = lado * LATERAL;
      poligono([[x, 0, PINO1 - 160], [x, 0, PAREDE], [x, 70, PAREDE], [x, 70, PINO1 - 160]], '#3d2b22');
    }
  };

  const PERFIL = [[0, 2.6], [0.08, 4.6], [0.3, 6.05], [0.48, 4.8], [0.62, 2.5], [0.7, 2.3], [0.82, 3.1], [0.92, 2.9], [0.98, 1.6], [1, 0.4]];
  const raioEm = (t) => {
    for (let i = 1; i < PERFIL.length; i++) {
      if (t <= PERFIL[i][0]) {
        const [t0, r0] = PERFIL[i - 1];
        const [t1, r1] = PERFIL[i];
        return r0 + ((r1 - r0) * (t - t0)) / (t1 - t0);
      }
    }
    return 0;
  };

  const desenharPino = (p) => {
    const inc = p.estado === 'pe' ? p.balanco * Math.sin(p.fase) : p.inclina;
    const sen = Math.sin(inc);
    const cos = Math.cos(inc);
    const h0 = -p.afunda;
    const base = projetar(p.x, h0, p.z);
    const topo = projetar(p.x + p.dirx * sen * ALT_PINO, h0 + cos * ALT_PINO, p.z + p.dirz * sen * ALT_PINO);
    if (!p.afunda) {
      ctx.fillStyle = 'rgba(29,20,16,.28)';
      ctx.beginPath();
      ctx.ellipse(base.x + (topo.x - base.x) * 0.3, base.y, 7 * base.s, 2.4 * base.s, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const ax = topo.x - base.x;
    const ay = topo.y - base.y;
    const comp = Math.hypot(ax, ay) || 1;
    const nx = -ay / comp;
    const ny = ax / comp;
    const borda = (t, lado) => {
      const s = base.s + (topo.s - base.s) * t;
      const r = raioEm(t) * s * lado;
      return [base.x + ax * t + nx * r, base.y + ay * t + ny * r];
    };
    ctx.beginPath();
    PERFIL.forEach(([t], i) => {
      const [x, y] = borda(t, 1);
      if (i) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    });
    for (let i = PERFIL.length - 1; i >= 0; i--) {
      const [x, y] = borda(PERFIL[i][0], -1);
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = '#fbf6ea';
    ctx.fill();
    ctx.strokeStyle = '#7d6a58';
    ctx.lineWidth = Math.max(0.8, base.s * 0.5);
    ctx.stroke();
    // brilho e faixas vermelhas no pescoço
    ctx.strokeStyle = 'rgba(255,255,255,.7)';
    ctx.lineWidth = Math.max(0.8, base.s * 0.9);
    ctx.beginPath();
    const b1 = borda(0.18, 0.45);
    const b2 = borda(0.42, 0.45);
    ctx.moveTo(b1[0], b1[1]);
    ctx.lineTo(b2[0], b2[1]);
    ctx.stroke();
    ctx.strokeStyle = '#c0392b';
    ctx.lineWidth = Math.max(1, base.s * 1.1);
    for (const t of [0.6, 0.67]) {
      const e = borda(t, 0.95);
      const d = borda(t, -0.95);
      ctx.beginPath();
      ctx.moveTo(e[0], e[1]);
      ctx.lineTo(d[0], d[1]);
      ctx.stroke();
    }
  };

  const FORMA = Array.from({ length: 14 }, (_, i) => 1 + Math.sin(i * 2.3) * 0.06 + Math.cos(i * 1.7) * 0.05);
  const desenharBatata = () => {
    const b = batata;
    if (!b.visivel) return;
    let h = 9;
    if (b.z > FIM_DECK) h -= Math.min(45, (b.z - FIM_DECK) * 0.8);
    const c = projetar(b.x, h, b.z);
    if (h >= 0) {
      const chao = projetar(b.x, 0, b.z);
      ctx.fillStyle = 'rgba(29,20,16,.3)';
      ctx.beginPath();
      ctx.ellipse(chao.x, chao.y, 12 * chao.s, 3.5 * chao.s, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const tombo = Math.abs(Math.cos(b.giro));
    const rx = 12.5 * c.s;
    const ry = (6.5 + 3 * tombo) * c.s;
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(Math.sin(b.giro * 0.5) * 0.25 + Math.sin(b.fase) * 0.06);
    ctx.beginPath();
    const n = FORMA.length;
    const pontoForma = (i) => {
      const a = (i / n) * Math.PI * 2;
      return [Math.cos(a) * rx * FORMA[i % n], Math.sin(a) * ry * FORMA[i % n]];
    };
    let anterior = pontoForma(n - 1);
    let atual = pontoForma(0);
    ctx.moveTo((anterior[0] + atual[0]) / 2, (anterior[1] + atual[1]) / 2);
    for (let i = 0; i < n; i++) {
      const seguinte = pontoForma(i + 1);
      ctx.quadraticCurveTo(atual[0], atual[1], (atual[0] + seguinte[0]) / 2, (atual[1] + seguinte[1]) / 2);
      anterior = atual;
      atual = seguinte;
    }
    ctx.closePath();
    ctx.fillStyle = '#c99a5b';
    ctx.fill();
    ctx.strokeStyle = '#8a6236';
    ctx.lineWidth = Math.max(1, c.s * 0.8);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,236,200,.35)';
    ctx.beginPath();
    ctx.ellipse(-rx * 0.3, -ry * 0.35, rx * 0.4, ry * 0.25, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#9c7040';
    for (let k = 0; k < 3; k++) {
      const a = b.giro + k * 2.1;
      const frente = Math.cos(a);
      if (frente <= 0.1) continue;
      ctx.beginPath();
      ctx.arc(Math.sin(a) * rx * 0.6, (k - 1) * ry * 0.4, 1.4 * c.s * frente, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  const desenharObjetos = () => {
    const lista = pinos.map((p) => ({ z: p.z, pino: p, fosso: p.estado === 'fora' }));
    if (batata.visivel) lista.push({ z: batata.z, pino: null, fosso: batata.z > FIM_DECK });
    lista.sort((a, b) => b.z - a.z);
    const borda = projetar(0, 0, FIM_DECK).y;
    for (const item of lista) {
      if (item.fosso) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, W, borda);
        ctx.clip();
      }
      if (item.pino) desenharPino(item.pino);
      else desenharBatata();
      if (item.fosso) ctx.restore();
    }
  };

  const desenharMira = () => {
    if (estado !== 'mirando' || !teclado) return;
    ctx.fillStyle = 'rgba(255,248,234,.75)';
    for (let z = batata.z + 60; z < PINO1 - 30; z += 70) {
      const p = projetar(batata.x + (z - batata.z) * mira, 0, z);
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1.5, 2.2 * p.s), 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const pilula = (x, y, w, rotulo, valor) => {
    ctx.fillStyle = 'rgba(40,26,18,.82)';
    J.retangulo(ctx, x, y, w, 36, 18);
    ctx.fill();
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.fillStyle = '#e8d3ad';
    ctx.fillText(rotulo, x + 14, y + 18);
    ctx.textAlign = 'right';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillStyle = '#fff8ea';
    ctx.fillText(valor, x + w - 14, y + 19);
  };

  const desenharPlacar = () => {
    const { quadros, total } = pontuar(jogadas);
    const x0 = 14;
    const y0 = 10;
    const larg = 60;
    const larg10 = 84;
    const alt = 54;
    ctx.fillStyle = 'rgba(29,20,16,.8)';
    J.retangulo(ctx, x0 - 6, y0 - 5, 9 * larg + larg10 + 104, alt + 10, 12);
    ctx.fill();
    for (let f = 0; f < 10; f++) {
      const x = x0 + f * larg;
      const w = f === 9 ? larg10 : larg;
      const atual = f === rodada && estado !== 'fim' && estado !== 'inicio';
      ctx.fillStyle = atual ? '#ffe7a8' : '#fff8ea';
      ctx.fillRect(x + 1, y0, w - 2, alt);
      ctx.strokeStyle = '#392c23';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 1.5, y0 + 0.5, w - 3, alt - 1);
      ctx.fillStyle = '#5c4b39';
      ctx.font = 'bold 10px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(String(f + 1), x + 5, y0 + 4);
      const caixas = f === 9 ? 3 : 2;
      for (let k = 0; k < caixas; k++) {
        const bx = x + w - 2 - (caixas - k) * 19;
        ctx.strokeRect(bx + 0.5, y0 + 0.5, 19, 19);
        const m = quadros[f].marcas[k];
        if (m) {
          ctx.fillStyle = m === 'X' || m === '/' ? '#b5341f' : '#392c23';
          ctx.font = 'bold 14px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(m, bx + 10, y0 + 11);
        }
      }
      if (quadros[f].total !== null) {
        ctx.fillStyle = '#392c23';
        ctx.font = 'bold 18px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(quadros[f].total), x + w / 2, y0 + 38);
      }
    }
    const xt = x0 + 9 * larg + larg10 + 6;
    ctx.fillStyle = '#f2c14e';
    ctx.fillRect(xt, y0, 86, alt);
    ctx.fillStyle = '#392c23';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.fillText('TOTAL', xt + 43, y0 + 12);
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillText(String(total), xt + 43, y0 + 36);
  };

  const desenharMapaPinos = () => {
    const x0 = 760;
    ctx.fillStyle = 'rgba(29,20,16,.8)';
    J.retangulo(ctx, x0, 5, 186, 64, 12);
    ctx.fill();
    const emPeAgora = new Set(pinos.filter((p) => p.estado === 'pe').map((p) => p.n));
    for (let fila = 0; fila < 4; fila++) {
      for (let i = 0; i <= fila; i++) {
        const n = (fila * (fila + 1)) / 2 + i + 1;
        const x = x0 + 93 + (i - fila / 2) * 30;
        const y = 58 - fila * 14;
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        if (emPeAgora.has(n)) {
          ctx.fillStyle = '#fff8ea';
          ctx.fill();
        } else {
          ctx.strokeStyle = 'rgba(232,211,173,.45)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }
    }
  };

  const desenharRodape = () => {
    const textoRodada = estado === 'inicio' ? '1' : Math.min(rodada + 1, 10) + ' · bola ' + (bola + 1);
    pilula(14, 492, 200, 'RODADA', textoRodada);
    pilula(746, 492, 200, 'RECORDE', String(Math.max(melhor, pontuar(jogadas).total)));
    if (estado === 'mirando' && teclado) {
      const nomes = { '-1': 'esquerda forte', '-0.5': 'esquerda', 0: 'nenhum', '0.5': 'direita', 1: 'direita forte' };
      pilula(226, 492, 230, 'EFEITO (Q/E)', nomes[String(efeitoTeclado)] || 'nenhum');
    }
    if (carregando) {
      ctx.fillStyle = 'rgba(29,20,16,.8)';
      J.retangulo(ctx, 900, 250, 34, 220, 10);
      ctx.fill();
      const alt = 200 * forca;
      ctx.fillStyle = forca > 0.8 ? '#e07a5f' : '#f2c14e';
      ctx.fillRect(908, 460 - alt, 18, alt);
      ctx.fillStyle = '#e8d3ad';
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('FORÇA', 917, 238);
    }
  };

  const desenharTextos = () => {
    if (dica > 0 && estado === 'mirando') {
      ctx.globalAlpha = dica;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 22px system-ui, sans-serif';
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(29,20,16,.85)';
      const texto = teclado ? 'Segure a barra de espaço e solte' : 'Arraste a batata para cima e solte';
      const y = 400 + Math.sin(relogio * 4) * (reduzir ? 0 : 5);
      ctx.strokeText(texto, W / 2, y);
      ctx.fillStyle = '#fff8ea';
      ctx.fillText(texto, W / 2, y);
      ctx.globalAlpha = 1;
    }
    if (aviso) {
      const t = 1 - aviso.vida / aviso.total;
      const escala = reduzir ? 1 : Math.min(1, 0.6 + t * 4);
      ctx.save();
      ctx.globalAlpha = Math.min(1, aviso.vida * 2.5);
      ctx.translate(W / 2, aviso.y);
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
    ctx.save();
    if (tremor > 0) ctx.translate(sorte(-3, 3), sorte(-2, 2));
    desenharCenario();
    desenharMira();
    desenharObjetos();
    ctx.restore();
    desenharPlacar();
    desenharMapaPinos();
    desenharRodape();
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
      const strikes = Number.isFinite(r.strikes) ? ' · ' + r.strikes + (r.strikes === 1 ? ' strike' : ' strikes') : '';
      li.textContent = r.pontos + ' pontos' + strikes + ', em ' + J.dataBR(r.data);
      return li;
    }));
  };

  const comecar = () => {
    jogadas = [];
    rodada = 0;
    bola = 0;
    particulas = [];
    aviso = null;
    dica = 1;
    carregando = false;
    teclas.clear();
    armarPinos();
    prepararBatata();
    camZ = CAM_INICIO;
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
    J.som.musica('boliche');
  };

  const pausar = () => {
    if (pausado || estado === 'inicio' || estado === 'fim') return;
    pausado = true;
    teclas.clear();
    carregando = false;
    gesto.ativo = false;
    botaoPausa.textContent = 'Continuar';
    J.som.pararMusica();
    mostrarPainel('Pausado', ['A pista espera por você.'], 'Continuar');
  };

  const continuar = () => {
    pausado = false;
    painel.hidden = true;
    caixa.classList.add('jogando');
    botaoPausa.textContent = 'Pausar';
    canvas.focus({ preventScroll: true });
    J.som.musica('boliche');
  };

  const terminar = () => {
    estado = 'fim';
    teclas.clear();
    botaoPausa.disabled = true;
    const { quadros, total } = pontuar(jogadas);
    const marcas = quadros.flatMap((q) => q.marcas);
    const strikes = marcas.filter((m) => m === 'X').length;
    const spares = marcas.filter((m) => m === '/').length;
    const resultado = recordes.salvar(total, { strikes, spares });
    J.som.pararMusica();
    J.som.tocar('fim');
    mostrarRecordes();
    let titulo = 'Fim de jogo';
    if (resultado.posicao === 0 && total > 0) titulo = 'Novo recorde!';
    else if (resultado.posicao > 0) titulo = 'Fim de jogo: ' + (resultado.posicao + 1) + 'º lugar nos seus recordes';
    mostrarPainel(titulo, [
      total + ' pontos',
      strikes + (strikes === 1 ? ' strike' : ' strikes') + ' · ' + spares + (spares === 1 ? ' spare' : ' spares')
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

  /* ---------- controles: gesto ---------- */
  const podeMirar = () => estado === 'mirando' && !pausado;

  canvas.addEventListener('pointerdown', (evento) => {
    if (!podeMirar()) return;
    evento.preventDefault();
    teclado = false;
    const p = ponto(evento);
    gesto.ativo = true;
    gesto.lancando = false;
    gesto.base = 0;
    gesto.x0 = batata.x;
    gesto.amostras = [{ x: p.x, y: p.y, t: agora(evento) }];
    if (canvas.setPointerCapture && evento.pointerId !== undefined) {
      try { canvas.setPointerCapture(evento.pointerId); } catch (erro) { /* sem captura, segue igual */ }
    }
  });

  canvas.addEventListener('pointermove', (evento) => {
    if (!gesto.ativo || !podeMirar()) return;
    const p = ponto(evento);
    const inicio = gesto.amostras[0];
    gesto.amostras.push({ x: p.x, y: p.y, t: agora(evento) });
    if (gesto.amostras.length > 60) {
      gesto.amostras.splice(1, 1);
      gesto.base = Math.max(0, gesto.base - 1);
    }
    if (!gesto.lancando) {
      if (inicio.y - p.y > 22) {
        gesto.lancando = true;
        gesto.base = Math.max(0, gesto.amostras.length - 2);
      } else {
        // arrastar para os lados, sem subir, muda a batata de lugar
        const escala = projetar(0, 0, batata.z).s;
        batata.x = J.limitar(gesto.x0 + (p.x - inicio.x) / escala, -MEIA + R_BATATA, MEIA - R_BATATA);
        lugar = batata.x;
      }
    }
  });

  const soltar = (evento) => {
    if (!gesto.ativo) return;
    gesto.ativo = false;
    if (!gesto.lancando || !podeMirar()) return;
    const a = gesto.amostras;
    const fim = a[a.length - 1];
    let ref = a.find((s) => s.t >= fim.t - 90) || a[0];
    if (fim.t - ref.t < 12) ref = a[Math.max(0, a.indexOf(ref) - 1)];
    const dt = Math.max(fim.t - ref.t, 8) / 1000;
    const subida = -(fim.y - ref.y) / dt;
    if (subida < 250) {
      avisar('Solte ainda subindo, com o gesto em movimento', '#fff8ea', 1.6, 300, 22);
      return;
    }
    const inicio = a[gesto.base];
    const cx = fim.x - inicio.x;
    const cy = fim.y - inicio.y;
    if (cy > -10) return;
    const comp = Math.hypot(cx, cy);
    // curvatura do gesto: o quanto o caminho se afastou da linha reta, e para que lado
    let desvio = 0;
    for (let i = gesto.base; i < a.length; i++) {
      const d = ((a[i].x - inicio.x) * -cy + (a[i].y - inicio.y) * cx) / comp;
      if (Math.abs(d) > Math.abs(desvio)) desvio = d;
    }
    const curvatura = desvio / comp;
    const efeito = Math.abs(curvatura) > 0.05 ? J.limitar(-curvatura * 5, -1, 1) : 0;
    const forcaGesto = J.limitar((subida - 250) / 1800, 0, 1);
    lancar(V_MIN + forcaGesto * (V_MAX - V_MIN), J.limitar((cx / -cy) * 0.1, -0.08, 0.08), efeito);
    if (evento) evento.preventDefault();
  };
  canvas.addEventListener('pointerup', soltar);
  canvas.addEventListener('pointercancel', () => { gesto.ativo = false; });

  /* ---------- controles: teclado ---------- */
  const TECLAS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' ', 'a', 'A', 'd', 'D', 'q', 'Q', 'e', 'E'];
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
    if (evento.key === 'q' || evento.key === 'Q') efeitoTeclado = J.limitar(efeitoTeclado - 0.5, -1, 1);
    if (evento.key === 'e' || evento.key === 'E') efeitoTeclado = J.limitar(efeitoTeclado + 0.5, -1, 1);
    if (evento.key === ' ' && !carregando && !evento.repeat) {
      carregando = true;
      forca = 0;
      forcaSobe = true;
    }
  });
  document.addEventListener('keyup', (evento) => {
    teclas.delete(evento.key);
    if (evento.key === ' ' && carregando) {
      carregando = false;
      if (podeMirar()) lancar(V_MIN + forca * (V_MAX - V_MIN), mira, efeitoTeclado);
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pausar(); });
  window.addEventListener('blur', () => { teclas.clear(); carregando = false; });

  /* ---------- início ---------- */
  armarPinos();
  prepararBatata();
  mostrarRecordes();
  mostrarPainel('Pronto para jogar?', [
    'Arraste a batata para cima e solte: a direção e a velocidade do gesto viram a direção e a força.',
    'A batata é torta, então bamboleia um pouco no caminho. Faça o gesto em curva para dar efeito.'
  ], 'Começar');
  J.laco(passo);
  J.mostrarAoAbrir(caixa);
})();
