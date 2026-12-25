/* Só Batatas — jogo Canhão de Batata
   Tiro ao alvo de feira: o canhão dispara batatas em arco até o ponto mirado.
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
  const recordes = J.recordes('sobatatas:canhao:recordes');

  /* ---------- regras ---------- */
  const DURACAO = 60;          // segundos de partida
  const V = 1100;              // velocidade de saída da batata (px/s)
  const G = 900;               // gravidade (px/s²)
  const RECARGA = 0.35;        // segundos entre disparos
  const CANHAO = { x: W / 2, y: 505, cano: 72 };
  const BALCAO = 488;          // topo do balcão
  const CHAO = 470;            // pés do palhaço
  const TRILHO = 205;          // centro dos alvos e das placas
  const LINHA_TRILHO = 244;
  const PRATELEIRA = 320;      // base das xícaras
  const BARRIS = [300, 660].map((x) => ({ x: x - 36, y: 400, w: 72, h: 78 }));
  const PONTOS = { alvo: 10, centro: 25, xicara: 15, passaro: 30, palhaco: 50, dourado: 100, placa: -20 };

  /* ---------- estado ---------- */
  let estado = 'inicio';       // inicio | jogando | pausado | fim
  let tempo = DURACAO;
  let decorrido = 0;
  let pontos = 0;
  let combo = 0;
  let maiorCombo = 0;
  let tiros = 0;
  let acertos = 0;
  let recarga = 0;
  let recuo = 0;
  let tremor = 0;
  let relogio = 0;
  let melhor = 0;
  let alvos = [];
  let batatas = [];
  let particulas = [];
  let avisos = [];
  let contadores = {};
  let douradasRestantes = 0;
  const mira = { x: W / 2, y: 250, visivel: false };
  let toque = false;
  const teclas = new Set();

  const dificuldade = () => Math.min(decorrido / DURACAO, 1);
  const ritmo = () => 1 + 0.8 * dificuldade();
  const sorte = (a, b) => a + Math.random() * (b - a);

  /* ---------- criação dos alvos ---------- */
  const novoAlvo = () => ({ tipo: 'alvo', x: W + 40, y: TRILHO, vx: -125 * ritmo(), morto: 0 });
  const novaPlaca = () => ({ tipo: 'placa', x: W + 50, y: TRILHO, vx: -125 * ritmo(), morto: 0 });
  const novaXicara = () => {
    const cores = [['#eef3f6', '#4f86c6'], ['#f6dcd2', '#c4472f'], ['#f3ecd2', '#3f8f6b']];
    const [corpo, faixa] = cores[Math.floor(Math.random() * cores.length)];
    return { tipo: 'xicara', x: -30, y: PRATELEIRA, vx: 105 * ritmo(), corpo, faixa };
  };
  const novoPassaro = () => {
    const daEsquerda = Math.random() < 0.5;
    return {
      tipo: 'passaro', x: daEsquerda ? -30 : W + 30, base: sorte(70, 135), y: 100,
      fase: sorte(0, 6), asa: 0, giro: 0,
      vx: (daEsquerda ? 1 : -1) * sorte(170, 240) * ritmo(),
      cor: Math.random() < 0.5 ? '#4f86c6' : '#d9902f', fugindo: false
    };
  };
  const novoPalhaco = (dourado) => {
    const daEsquerda = Math.random() < 0.5;
    return {
      tipo: 'palhaco', dourado, x: daEsquerda ? -40 : W + 40, y: CHAO, dir: daEsquerda ? 1 : -1,
      vel: (dourado ? 250 : 150) * ritmo(), troca: sorte(1, 2.5), passo: 0, parado: 0,
      vida: dourado ? 7 : Infinity, entrou: false, fugindo: false, atingido: false
    };
  };
  const novaDourada = () => {
    const x = sorte(140, W - 140);
    return { tipo: 'dourada', x, x0: x, y: -20, fase: sorte(0, 6) };
  };

  /* Não deixa um alvo nascer em cima de outro no mesmo trilho. */
  const trilhoLivre = () => !alvos.some((a) => (a.tipo === 'alvo' || a.tipo === 'placa') && a.x > W - 40);
  const prateleiraLivre = () => !alvos.some((a) => a.tipo === 'xicara' && a.x < 40);

  /* ---------- partículas e avisos ---------- */
  const quantas = (n) => (reduzir ? Math.ceil(n / 3) : n);
  const espirrar = (x, y, n = 12) => {
    for (let i = 0; i < quantas(n); i++) {
      const ang = sorte(0, Math.PI * 2);
      const vel = sorte(80, 260);
      particulas.push({ tipo: 'pure', x, y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel - 80, vida: sorte(0.4, 0.8), r: sorte(2.5, 5.5), cor: Math.random() < 0.6 ? '#f1dca8' : '#c99a5b' });
    }
  };
  const estilhacar = (a) => {
    for (let i = 0; i < quantas(10); i++) {
      particulas.push({ tipo: 'caco', x: a.x + sorte(-12, 12), y: a.y - sorte(5, 25), vx: sorte(-180, 180), vy: sorte(-260, -60), vida: sorte(0.6, 1.1), r: sorte(4, 8), giro: sorte(0, 6), cor: Math.random() < 0.7 ? a.corpo : a.faixa });
    }
  };
  const penas = (a) => {
    for (let i = 0; i < quantas(8); i++) {
      particulas.push({ tipo: 'pena', x: a.x, y: a.y, vx: sorte(-90, 90), vy: sorte(-120, 20), vida: sorte(0.8, 1.4), r: sorte(4, 7), giro: sorte(0, 6), cor: a.cor });
    }
  };
  const brilhos = (x, y, n = 10) => {
    for (let i = 0; i < quantas(n); i++) {
      const ang = sorte(0, Math.PI * 2);
      particulas.push({ tipo: 'brilho', x, y, vx: Math.cos(ang) * 140, vy: Math.sin(ang) * 140, vida: sorte(0.4, 0.8), r: sorte(3, 6), giro: 0, cor: '#ffd36b' });
    }
  };
  const fumaca = (x, y) => {
    for (let i = 0; i < quantas(5); i++) {
      particulas.push({ tipo: 'fumaca', x, y, vx: sorte(-30, 30), vy: sorte(-60, -20), vida: sorte(0.35, 0.6), r: sorte(6, 10), cor: '#d9cfc2' });
    }
  };
  const aviso = (texto, x, y, cor) => avisos.push({ texto, x, y, cor, vida: 0.9 });

  /* ---------- mira e disparo ---------- */
  /* Ângulo (na tela) que faz a batata passar exatamente pelo ponto mirado, já contando a gravidade. */
  const anguloPara = (tx, ty) => {
    const dx = tx - CANHAO.x;
    const dyCima = CANHAO.y - ty;
    const v2 = V * V;
    const disc = v2 * v2 - G * (G * dx * dx + 2 * dyCima * v2);
    const teta = disc < 0 ? Math.atan2(dyCima, dx) : Math.atan2(v2 - Math.sqrt(disc), G * dx);
    return -teta;
  };

  const disparar = () => {
    if (estado !== 'jogando' || recarga > 0) return;
    recarga = RECARGA;
    tiros++;
    const ang = anguloPara(mira.x, mira.y);
    batatas.push({ x: CANHAO.x, y: CANHAO.y, vx: Math.cos(ang) * V, vy: Math.sin(ang) * V, giro: sorte(0, 6), fim: false });
    recuo = 1;
    J.som.tocar('tiro');
    fumaca(CANHAO.x + Math.cos(ang) * CANHAO.cano, CANHAO.y + Math.sin(ang) * CANHAO.cano);
  };

  /* ---------- colisões ---------- */
  const acerta = (a, x, y, folga) => {
    switch (a.tipo) {
      case 'alvo': {
        const d = Math.hypot(x - a.x, y - a.y);
        if (d < 9 + folga / 2) return 'centro';
        return d < 30 + folga ? 'borda' : null;
      }
      case 'placa':
        return Math.abs(x - a.x) < 42 + folga && Math.abs(y - a.y) < 23 + folga ? 'sim' : null;
      case 'xicara':
        return x > a.x - 20 - folga && x < a.x + 25 + folga && y > a.y - 32 - folga && y < a.y + 2 ? 'sim' : null;
      case 'passaro':
        return Math.hypot(x - a.x, y - a.y) < 22 + folga ? 'sim' : null;
      case 'palhaco': {
        const cabeca = Math.hypot(x - a.x, y - (a.y - 84)) < 22 + folga;
        const corpo = Math.abs(x - a.x) < 22 + folga && y > a.y - 68 - folga && y < a.y - 8;
        return cabeca || corpo ? 'sim' : null;
      }
      case 'dourada':
        return Math.hypot(x - a.x, y - a.y) < 18 + folga ? 'sim' : null;
      default:
        return null;
    }
  };

  const atingivel = (a) => !a.remover && !a.morto && !a.fugindo;

  const marcar = (valor, x, y, cor) => {
    combo++;
    maiorCombo = Math.max(maiorCombo, combo);
    acertos++;
    const mult = combo >= 6 ? 3 : combo >= 3 ? 2 : 1;
    pontos += valor * mult;
    aviso('+' + valor * mult + (mult > 1 ? ' ×' + mult : ''), x, y, cor);
  };

  const atingir = (a, como) => {
    switch (a.tipo) {
      case 'alvo':
        a.morto = 0.001;
        J.som.tocar('acerto');
        marcar(como === 'centro' ? PONTOS.centro : PONTOS.alvo, a.x, a.y - 44, como === 'centro' ? '#ffd36b' : '#fff8ea');
        break;
      case 'xicara':
        a.remover = true;
        estilhacar(a);
        J.som.tocar('quebra');
        marcar(PONTOS.xicara, a.x, a.y - 46, '#fff8ea');
        break;
      case 'passaro':
        a.fugindo = true;
        penas(a);
        J.som.tocar('passaro');
        marcar(PONTOS.passaro, a.x, a.y - 30, '#bfe3ff');
        break;
      case 'palhaco':
        a.fugindo = true;
        a.atingido = true;
        a.dir = a.x < W / 2 ? -1 : 1;
        tremor = reduzir ? 0 : 0.18;
        J.som.tocar('palhaco');
        if (a.dourado) brilhos(a.x, a.y - 84, 14);
        marcar(a.dourado ? PONTOS.dourado : PONTOS.palhaco, a.x, a.y - 120, a.dourado ? '#ffd36b' : '#ffb3a7');
        break;
      case 'dourada':
        a.remover = true;
        tempo += 5;
        acertos++;
        brilhos(a.x, a.y, 16);
        J.som.tocar('bonus');
        aviso('+5 segundos', a.x, a.y - 26, '#ffd36b');
        break;
      case 'placa':
        a.morto = 0.001;
        pontos = Math.max(0, pontos + PONTOS.placa);
        combo = 0;
        J.som.tocar('erro');
        aviso(String(PONTOS.placa).replace('-', '−'), a.x, a.y - 40, '#ff9d8f');
        break;
      default:
        break;
    }
  };

  /* ---------- atualização ---------- */
  const atualizarAlvos = (dt) => {
    for (const a of alvos) {
      switch (a.tipo) {
        case 'alvo':
        case 'placa':
          a.x += a.vx * dt;
          if (a.morto) { a.morto += dt; if (a.morto > 0.3) a.remover = true; }
          if (a.x < -70) a.remover = true;
          break;
        case 'xicara':
          a.x += a.vx * dt;
          if (a.x > W + 40) a.remover = true;
          break;
        case 'passaro':
          a.asa += dt * 14;
          if (a.fugindo) {
            a.y -= 380 * dt;
            a.x += Math.sign(a.vx) * 140 * dt;
            a.giro += dt * 5;
            if (a.y < -50) a.remover = true;
          } else {
            a.fase += dt * 3;
            a.x += a.vx * dt;
            a.y = a.base + Math.sin(a.fase) * 22;
            if (a.x < -50 || a.x > W + 50) a.remover = true;
          }
          break;
        case 'dourada':
          a.fase += dt * 2.5;
          a.y += 85 * dt;
          a.x = a.x0 + Math.sin(a.fase) * 30;
          if (a.y > BALCAO - 10) { a.remover = true; brilhos(a.x, a.y, 6); }
          break;
        case 'palhaco':
          atualizarPalhaco(a, dt);
          break;
        default:
          break;
      }
    }
    alvos = alvos.filter((a) => !a.remover);
  };

  const atualizarPalhaco = (a, dt) => {
    if (a.fugindo) {
      a.x += a.dir * 520 * dt;
      a.passo += dt * 16;
      if (a.x < -90 || a.x > W + 90) {
        a.remover = true;
        contadores.palhaco = Math.max(contadores.palhaco || 0, 1.4);
      }
      return;
    }
    a.vida -= dt;
    if (a.vida <= 0) { a.fugindo = true; a.dir = a.x < W / 2 ? -1 : 1; return; }
    if (a.parado > 0) { a.parado -= dt; return; }
    a.x += a.dir * a.vel * dt;
    a.passo += dt * a.vel / 14;
    if (a.x > 80 && a.x < W - 80) a.entrou = true;
    if (!a.entrou) return;
    if (a.x < 80) a.dir = 1;
    if (a.x > W - 80) a.dir = -1;
    a.troca -= dt;
    if (a.troca <= 0) {
      a.troca = sorte(0.8, 2.4);
      const r = Math.random();
      if (r < 0.35) a.dir *= -1;
      else if (r < 0.55) a.parado = sorte(0.35, 0.9);
      a.vel = (a.dourado ? 250 : sorte(130, 240)) * ritmo();
    }
  };

  const surgir = (dt) => {
    for (const chave of Object.keys(contadores)) contadores[chave] -= dt;
    const d = dificuldade();
    if (contadores.alvo <= 0) {
      if (trilhoLivre()) { alvos.push(novoAlvo()); contadores.alvo = 1.7 - 0.7 * d + sorte(0, 0.5); } else contadores.alvo = 0.3;
    }
    if (contadores.placa <= 0) {
      if (trilhoLivre()) { alvos.push(novaPlaca()); contadores.placa = sorte(8, 12); } else contadores.placa = 0.4;
    }
    if (contadores.xicara <= 0) {
      if (prateleiraLivre()) { alvos.push(novaXicara()); contadores.xicara = 2.1 - 0.8 * d + sorte(0, 0.6); } else contadores.xicara = 0.3;
    }
    if (contadores.passaro <= 0) {
      alvos.push(novoPassaro());
      contadores.passaro = 3.8 - 1.6 * d + sorte(0, 1.2);
    }
    if (contadores.dourada <= 0 && douradasRestantes > 0) {
      alvos.push(novaDourada());
      douradasRestantes--;
      contadores.dourada = sorte(16, 24);
    }
    if (contadores.palhaco <= 0 && !alvos.some((a) => a.tipo === 'palhaco')) {
      alvos.push(novoPalhaco(decorrido > 15 && Math.random() < 0.25));
    }
  };

  const errou = () => { combo = 0; };

  const atualizarBatatas = (dt) => {
    const folga = toque ? 8 : 0;
    const sub = 3;
    for (const b of batatas) {
      for (let i = 0; i < sub && !b.fim; i++) {
        const h = dt / sub;
        b.vy += G * h;
        b.x += b.vx * h;
        b.y += b.vy * h;
        if (Math.hypot(b.x - CANHAO.x, b.y - CANHAO.y) < CANHAO.cano - 4) continue;
        for (const barril of BARRIS) {
          if (b.x > barril.x && b.x < barril.x + barril.w && b.y > barril.y && b.y < barril.y + barril.h) {
            b.fim = true;
            espirrar(b.x, b.y, 8);
            J.som.tocar('ploft');
            errou();
            break;
          }
        }
        if (b.fim) break;
        for (const a of alvos) {
          if (!atingivel(a)) continue;
          const como = acerta(a, b.x, b.y, folga);
          if (como) {
            b.fim = true;
            espirrar(b.x, b.y);
            atingir(a, como);
            break;
          }
        }
        if (!b.fim && b.vy > 0 && b.y > BALCAO) {
          b.fim = true;
          espirrar(b.x, BALCAO, 6);
          errou();
        }
      }
      if (!b.fim && (b.x < -40 || b.x > W + 40 || b.y < -500)) { b.fim = true; errou(); }
      b.giro += dt * 12;
    }
    batatas = batatas.filter((b) => !b.fim);
  };

  const atualizarParticulas = (dt) => {
    for (const p of particulas) {
      p.vida -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.tipo === 'fumaca') { p.r += dt * 18; }
      else if (p.tipo === 'pena') { p.vy += 120 * dt; p.vx *= 0.98; p.giro += dt * 4; }
      else { p.vy += 600 * dt; if (p.giro !== undefined) p.giro += dt * 8; }
    }
    particulas = particulas.filter((p) => p.vida > 0);
    for (const a of avisos) { a.vida -= dt; a.y -= 45 * dt; }
    avisos = avisos.filter((a) => a.vida > 0);
  };

  const moverMiraPeloTeclado = (dt) => {
    const vel = 520 * dt;
    if (teclas.has('ArrowLeft')) mira.x -= vel;
    if (teclas.has('ArrowRight')) mira.x += vel;
    if (teclas.has('ArrowUp')) mira.y -= vel;
    if (teclas.has('ArrowDown')) mira.y += vel;
    mira.x = J.limitar(mira.x, 10, W - 10);
    mira.y = J.limitar(mira.y, 40, CHAO);
  };

  const passo = (dt) => {
    relogio += dt;
    if (estado === 'jogando') {
      tempo -= dt;
      decorrido += dt;
      recarga = Math.max(0, recarga - dt);
      moverMiraPeloTeclado(dt);
      surgir(dt);
      atualizarAlvos(dt);
      atualizarBatatas(dt);
      atualizarParticulas(dt);
      if (tempo <= 0) { tempo = 0; terminar(); }
    } else if (estado !== 'pausado') {
      atualizarAlvos(dt);
      atualizarParticulas(dt);
      if (!alvos.some((a) => a.tipo === 'palhaco')) alvos.push(novoPalhaco(false));
    }
    recuo = Math.max(0, recuo - dt * 6);
    tremor = Math.max(0, tremor - dt);
    desenhar();
  };

  /* ---------- desenho ---------- */
  const desenharFundo = () => {
    ctx.fillStyle = '#3a2a22';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(0,0,0,.2)';
    ctx.lineWidth = 2;
    for (let x = 24; x < W; x += 48) {
      ctx.beginPath(); ctx.moveTo(x, 40); ctx.lineTo(x, BALCAO); ctx.stroke();
    }
    // toldo listrado
    const faixa = 60;
    for (let i = 0; i * faixa < W; i++) {
      ctx.fillStyle = i % 2 ? '#f3e3c3' : '#c4472f';
      ctx.fillRect(i * faixa, 0, faixa, 30);
      ctx.beginPath();
      ctx.arc(i * faixa + faixa / 2, 30, faixa / 2, 0, Math.PI);
      ctx.fill();
    }
    // lâmpadas
    for (let x = 20, i = 0; x < W; x += 40, i++) {
      const acesa = reduzir || Math.floor(relogio * 3 + i) % 3 !== 0;
      ctx.fillStyle = acesa ? '#ffd36b' : '#8a6a3a';
      ctx.beginPath(); ctx.arc(x, 70, 4, 0, Math.PI * 2); ctx.fill();
    }
    // trilho dos alvos
    ctx.fillStyle = '#8c6239';
    ctx.fillRect(0, LINHA_TRILHO, W, 7);
    ctx.fillStyle = '#5e3f24';
    ctx.fillRect(0, LINHA_TRILHO + 7, W, 3);
    // prateleira das xícaras
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.fillRect(0, PRATELEIRA + 12, W, 8);
    ctx.fillStyle = '#a0703f';
    ctx.fillRect(0, PRATELEIRA, W, 12);
    ctx.fillStyle = '#c48a50';
    ctx.fillRect(0, PRATELEIRA, W, 3);
    // chão
    ctx.fillStyle = '#2b1e18';
    ctx.fillRect(0, CHAO - 4, W, BALCAO - CHAO + 4);
  };

  const desenharBalcao = () => {
    ctx.fillStyle = '#a8683a';
    ctx.fillRect(0, BALCAO, W, H - BALCAO);
    ctx.fillStyle = '#d29a5c';
    ctx.fillRect(0, BALCAO, W, 8);
    ctx.strokeStyle = 'rgba(0,0,0,.18)';
    ctx.lineWidth = 2;
    for (let x = 40; x < W; x += 80) {
      ctx.beginPath(); ctx.moveTo(x, BALCAO + 8); ctx.lineTo(x, H); ctx.stroke();
    }
  };

  const desenharAlvo = (a) => {
    const escala = a.morto ? Math.max(0, 1 - a.morto / 0.3) : 1;
    ctx.fillStyle = '#5e3f24';
    ctx.fillRect(a.x - 3, a.y + 26 * escala, 6, LINHA_TRILHO - a.y - 26 * escala);
    ctx.save();
    ctx.translate(a.x, a.y);
    ctx.scale(1, escala);
    const aneis = [[30, '#c4472f'], [23, '#f6ead2'], [16, '#c4472f'], [9, '#f6ead2']];
    for (const [r, cor] of aneis) { ctx.fillStyle = cor; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#c4472f';
    ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  const desenharPlaca = (a) => {
    const escala = a.morto ? Math.max(0, 1 - a.morto / 0.3) : 1;
    ctx.fillStyle = '#5e3f24';
    ctx.fillRect(a.x - 3, a.y + 23 * escala, 6, LINHA_TRILHO - a.y - 23 * escala);
    ctx.save();
    ctx.translate(a.x, a.y);
    ctx.scale(1, escala);
    ctx.fillStyle = '#fff8ea';
    J.retangulo(ctx, -44, -25, 88, 50, 7); ctx.fill();
    ctx.fillStyle = '#b8322a';
    J.retangulo(ctx, -40, -21, 80, 42, 5); ctx.fill();
    ctx.fillStyle = '#fff8ea';
    ctx.font = 'bold 14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('NÃO', 0, -8);
    ctx.fillText('ACERTE', 0, 9);
    ctx.restore();
  };

  const desenharXicara = (a) => {
    ctx.save();
    ctx.translate(a.x, a.y);
    ctx.fillStyle = '#e8e2d6';
    ctx.beginPath(); ctx.ellipse(2, -2, 24, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = a.corpo;
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(19, -18, 8, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    ctx.fillStyle = a.corpo;
    ctx.beginPath();
    ctx.moveTo(-17, -32); ctx.lineTo(19, -32); ctx.lineTo(14, -4); ctx.lineTo(-12, -4); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = a.faixa;
    ctx.fillRect(-15.5, -25, 33, 5);
    ctx.fillStyle = 'rgba(255,255,255,.6)';
    ctx.fillRect(-11, -30, 4, 20);
    ctx.restore();
  };

  const desenharPassaro = (a) => {
    ctx.save();
    ctx.translate(a.x, a.y);
    ctx.scale(Math.sign(a.vx) || 1, 1);
    ctx.rotate(a.fugindo ? -0.6 + Math.sin(a.giro * 3) * 0.2 : 0);
    const bater = Math.sin(a.asa) * 12;
    ctx.fillStyle = a.cor;
    ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(-30, -7); ctx.lineTo(-30, 7); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 0, 18, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(14, -6, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.45)';
    ctx.beginPath(); ctx.ellipse(2, 5, 10, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2a33a';
    ctx.beginPath(); ctx.moveTo(21, -8); ctx.lineTo(31, -4); ctx.lineTo(21, -1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(16, -8, a.fugindo ? 4 : 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1d1410';
    ctx.beginPath(); ctx.arc(17, -8, a.fugindo ? 1.6 : 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.beginPath(); ctx.moveTo(-6, -4); ctx.lineTo(8, -4); ctx.lineTo(-2, -16 - bater); ctx.closePath(); ctx.fill();
    ctx.restore();
  };

  const desenharDourada = (a) => {
    ctx.save();
    ctx.translate(a.x, a.y);
    ctx.rotate(Math.sin(a.fase) * 0.3);
    const grad = ctx.createRadialGradient(-5, -5, 2, 0, 0, 18);
    grad.addColorStop(0, '#fff1b8');
    grad.addColorStop(1, '#d9a21f');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.ellipse(0, 0, 17, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#a87812';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    for (let i = 0; i < 4; i++) {
      const ang = relogio * 2 + (i * Math.PI) / 2;
      estrela(a.x + Math.cos(ang) * 26, a.y + Math.sin(ang) * 22, 4, '#ffd36b');
    }
  };

  const estrela = (x, y, r, cor) => {
    ctx.fillStyle = cor;
    ctx.beginPath();
    ctx.moveTo(x, y - r); ctx.lineTo(x + r * 0.3, y - r * 0.3); ctx.lineTo(x + r, y);
    ctx.lineTo(x + r * 0.3, y + r * 0.3); ctx.lineTo(x, y + r); ctx.lineTo(x - r * 0.3, y + r * 0.3);
    ctx.lineTo(x - r, y); ctx.lineTo(x - r * 0.3, y - r * 0.3);
    ctx.closePath();
    ctx.fill();
  };

  const desenharPalhaco = (a) => {
    const d = a.dir;
    const anda = a.parado > 0 ? 0 : Math.sin(a.passo);
    const terno = a.dourado ? '#f2c14e' : '#d8483a';
    ctx.save();
    ctx.translate(a.x, a.y);
    ctx.lineCap = 'round';
    // pernas e sapatos
    ctx.strokeStyle = '#2f5d8a';
    ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(-8, -24); ctx.lineTo(-8 + anda * 10, -4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, -24); ctx.lineTo(8 - anda * 10, -4); ctx.stroke();
    ctx.fillStyle = '#b8322a';
    ctx.beginPath(); ctx.ellipse(-8 + anda * 10 + d * 6, -1, 12, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(8 - anda * 10 + d * 6, -1, 12, 5, 0, 0, Math.PI * 2); ctx.fill();
    // braços
    ctx.strokeStyle = terno;
    ctx.lineWidth = 8;
    const braco = a.atingido ? -1 : -anda;
    ctx.beginPath(); ctx.moveTo(-20, -60); ctx.lineTo(-30, a.atingido ? -82 : -42 + braco * 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, -60); ctx.lineTo(30, a.atingido ? -82 : -42 - braco * 8); ctx.stroke();
    ctx.fillStyle = '#fff4e6';
    ctx.beginPath(); ctx.arc(-30, a.atingido ? -84 : -42 + braco * 8, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(30, a.atingido ? -84 : -42 - braco * 8, 5, 0, Math.PI * 2); ctx.fill();
    // corpo com bolinhas
    ctx.fillStyle = terno;
    J.retangulo(ctx, -22, -68, 44, 48, 12); ctx.fill();
    ctx.fillStyle = a.dourado ? '#fff8ea' : '#fff4e6';
    for (const [bx, by] of [[-10, -54], [8, -46], [-6, -32], [12, -28], [-14, -40]]) {
      ctx.beginPath(); ctx.arc(bx, by, 3.2, 0, Math.PI * 2); ctx.fill();
    }
    // gola
    ctx.fillStyle = '#fff8ea';
    ctx.beginPath();
    for (let i = 0; i <= 6; i++) {
      const x = -24 + i * 8;
      ctx.lineTo(x, -68);
      ctx.lineTo(x + 4, -61);
    }
    ctx.lineTo(24, -68);
    ctx.closePath();
    ctx.fill();
    // cabeça
    ctx.fillStyle = '#e0532f';
    ctx.beginPath(); ctx.arc(-19, -88, 10, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(19, -88, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff4e6';
    ctx.beginPath(); ctx.arc(0, -84, 20, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1d1410';
    ctx.fillStyle = '#1d1410';
    ctx.lineWidth = 2;
    if (a.atingido) {
      for (const ox of [-7, 7]) {
        ctx.beginPath(); ctx.moveTo(d * 3 + ox - 3, -92); ctx.lineTo(d * 3 + ox + 3, -86);
        ctx.moveTo(d * 3 + ox + 3, -92); ctx.lineTo(d * 3 + ox - 3, -86); ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(d * 3, -73, 5, 0, Math.PI * 2); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(d * 3 - 7, -89, 2.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(d * 3 + 7, -89, 2.4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#b8322a';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(d * 3, -78, 8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    }
    ctx.fillStyle = '#e0322a';
    ctx.beginPath(); ctx.arc(d * 3, -82, 5.5, 0, Math.PI * 2); ctx.fill();
    // chapéu
    ctx.fillStyle = a.dourado ? '#f2c14e' : '#4f86c6';
    ctx.beginPath(); ctx.moveTo(-12, -101); ctx.lineTo(12, -101); ctx.lineTo(d * 4, -128); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff8ea';
    ctx.beginPath(); ctx.arc(d * 4, -129, 4.5, 0, Math.PI * 2); ctx.fill();
    // purê na cara
    if (a.atingido) {
      ctx.fillStyle = '#f1dca8';
      ctx.beginPath(); ctx.arc(-6, -90, 8, 0, Math.PI * 2); ctx.arc(2, -95, 6, 0, Math.PI * 2); ctx.arc(-11, -82, 5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    if (a.atingido) {
      ctx.fillStyle = '#fff8ea';
      J.retangulo(ctx, a.x - 22, a.y - 162, 44, 26, 8); ctx.fill();
      ctx.beginPath(); ctx.moveTo(a.x - 4, a.y - 137); ctx.lineTo(a.x + 4, a.y - 137); ctx.lineTo(a.x, a.y - 129); ctx.fill();
      ctx.fillStyle = '#392c23';
      ctx.font = 'bold 15px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Ei!', a.x, a.y - 149);
    }
    if (a.dourado && !a.fugindo) {
      for (let i = 0; i < 3; i++) {
        const ang = relogio * 3 + (i * 2 * Math.PI) / 3;
        estrela(a.x + Math.cos(ang) * 34, a.y - 84 + Math.sin(ang) * 30, 4, '#ffd36b');
      }
    }
  };

  const desenharBarris = () => {
    for (const b of BARRIS) {
      ctx.fillStyle = '#8b5a2b';
      J.retangulo(ctx, b.x, b.y, b.w, b.h, 10); ctx.fill();
      ctx.fillStyle = '#4a3220';
      ctx.fillRect(b.x, b.y + 14, b.w, 6);
      ctx.fillRect(b.x, b.y + b.h - 20, b.w, 6);
      ctx.fillStyle = 'rgba(255,255,255,.12)';
      ctx.fillRect(b.x + 12, b.y + 4, 8, b.h - 8);
    }
  };

  const desenharBatata = (b) => {
    if (Math.hypot(b.x - CANHAO.x, b.y - CANHAO.y) < CANHAO.cano - 4) return;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.giro);
    ctx.fillStyle = '#c99a5b';
    ctx.beginPath(); ctx.ellipse(0, 0, 12, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a6236';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#9c7040';
    for (const [x, y] of [[-4, -2], [5, 2], [1, -4]]) { ctx.beginPath(); ctx.arc(x, y, 1.4, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  };

  const desenharCanhao = () => {
    const ang = anguloPara(mira.x, mira.y);
    ctx.save();
    ctx.translate(CANHAO.x, CANHAO.y);
    ctx.save();
    ctx.rotate(ang);
    ctx.translate(-recuo * 8, 0);
    ctx.fillStyle = '#3b3b44';
    J.retangulo(ctx, -12, -15, 84, 30, 10); ctx.fill();
    ctx.fillStyle = '#5b5b66';
    ctx.fillRect(-4, -11, 66, 5);
    ctx.fillStyle = '#26262c';
    J.retangulo(ctx, 64, -18, 14, 36, 4); ctx.fill();
    if (recarga <= 0 && estado === 'jogando') {
      ctx.fillStyle = '#c99a5b';
      ctx.beginPath(); ctx.ellipse(70, 0, 8, 10, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle = '#7a4a28';
    ctx.beginPath(); ctx.arc(0, 10, 30, Math.PI, 0); ctx.fill();
    for (const rx of [-24, 24]) {
      ctx.fillStyle = '#5b3a22';
      ctx.beginPath(); ctx.arc(rx, 16, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c48a50';
      ctx.beginPath(); ctx.arc(rx, 16, 4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };

  const desenharParticulas = () => {
    for (const p of particulas) {
      ctx.globalAlpha = Math.max(0, Math.min(1, p.vida * 2));
      ctx.fillStyle = p.cor;
      if (p.tipo === 'caco') {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.giro);
        ctx.beginPath(); ctx.moveTo(-p.r, -p.r / 2); ctx.lineTo(p.r, -p.r / 3); ctx.lineTo(0, p.r); ctx.closePath(); ctx.fill();
        ctx.restore();
      } else if (p.tipo === 'pena') {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.giro);
        ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r / 3, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (p.tipo === 'brilho') {
        estrela(p.x, p.y, p.r, p.cor);
      } else {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  };

  const desenharAvisos = () => {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 22px system-ui, sans-serif';
    for (const a of avisos) {
      ctx.globalAlpha = Math.min(1, a.vida * 2);
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(29,20,16,.85)';
      ctx.strokeText(a.texto, a.x, a.y);
      ctx.fillStyle = a.cor;
      ctx.fillText(a.texto, a.x, a.y);
    }
    ctx.globalAlpha = 1;
  };

  const pilula = (x, w, rotulo, valor, destaque) => {
    ctx.fillStyle = 'rgba(40,26,18,.82)';
    J.retangulo(ctx, x, 497, w, 36, 18); ctx.fill();
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.fillStyle = '#e8d3ad';
    ctx.fillText(rotulo, x + 14, 515);
    ctx.textAlign = 'right';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillStyle = destaque || '#fff8ea';
    ctx.fillText(valor, x + w - 14, 516);
  };

  const desenharPainel = () => {
    const seg = Math.ceil(tempo);
    const relogioTexto = Math.floor(seg / 60) + ':' + String(seg % 60).padStart(2, '0');
    const mult = combo >= 6 ? 3 : combo >= 3 ? 2 : 1;
    pilula(14, 176, 'PONTOS', String(pontos));
    pilula(198, 150, 'TEMPO', relogioTexto, tempo <= 10 && estado === 'jogando' ? '#ff9d8f' : null);
    pilula(612, 150, 'COMBO', mult > 1 ? '×' + mult : String(combo), mult > 1 ? '#ffd36b' : null);
    pilula(770, 176, 'RECORDE', String(Math.max(melhor, pontos)));
  };

  const desenharMira = () => {
    if (!mira.visivel || estado !== 'jogando') return;
    ctx.lineWidth = 5;
    ctx.strokeStyle = 'rgba(29,20,16,.6)';
    ctx.beginPath(); ctx.arc(mira.x, mira.y, 15, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = recarga > 0 ? '#c9b48f' : '#fff8ea';
    ctx.beginPath(); ctx.arc(mira.x, mira.y, 15, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(mira.x - 22, mira.y); ctx.lineTo(mira.x - 8, mira.y);
    ctx.moveTo(mira.x + 8, mira.y); ctx.lineTo(mira.x + 22, mira.y);
    ctx.moveTo(mira.x, mira.y - 22); ctx.lineTo(mira.x, mira.y - 8);
    ctx.moveTo(mira.x, mira.y + 8); ctx.lineTo(mira.x, mira.y + 22);
    ctx.stroke();
  };

  const desenhar = () => {
    ctx.save();
    if (tremor > 0) ctx.translate(sorte(-4, 4), sorte(-3, 3));
    desenharFundo();
    for (const a of alvos) {
      if (a.tipo === 'alvo') desenharAlvo(a);
      else if (a.tipo === 'placa') desenharPlaca(a);
      else if (a.tipo === 'xicara') desenharXicara(a);
    }
    for (const a of alvos) if (a.tipo === 'palhaco') desenharPalhaco(a);
    desenharBarris();
    for (const a of alvos) {
      if (a.tipo === 'passaro') desenharPassaro(a);
      else if (a.tipo === 'dourada') desenharDourada(a);
    }
    desenharBalcao();
    desenharCanhao();
    for (const b of batatas) desenharBatata(b);
    desenharParticulas();
    desenharAvisos();
    desenharPainel();
    desenharMira();
    ctx.restore();
  };

  /* ---------- telas, botões e recordes (HTML) ---------- */
  const caixa = canvas.closest('.tela-jogo');
  const painel = document.getElementById('painel');
  const painelTitulo = document.getElementById('painel-titulo');
  const painelTexto = document.getElementById('painel-texto');
  const botaoPainel = document.getElementById('botao-painel');
  const botaoPausa = document.getElementById('botao-pausa');
  const botaoSom = document.getElementById('botao-som');
  const botaoTelaCheia = document.getElementById('botao-tela-cheia');
  const listaRecordes = document.getElementById('lista-recordes');
  const botaoApagar = document.getElementById('apagar-recordes');

  const mostrarPainel = (titulo, linhas, rotulo) => {
    painelTitulo.textContent = titulo;
    painelTexto.replaceChildren(...linhas.map((linha) => {
      const p = document.createElement('p');
      p.textContent = linha;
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
      const extras = Number.isFinite(r.precisao) ? ' · precisão de ' + r.precisao + '%' : '';
      li.textContent = r.pontos + ' pontos, em ' + J.dataBR(r.data) + extras;
      return li;
    }));
  };

  const comecar = () => {
    tempo = DURACAO;
    decorrido = 0;
    pontos = 0;
    combo = 0;
    maiorCombo = 0;
    tiros = 0;
    acertos = 0;
    recarga = 0;
    alvos = [];
    batatas = [];
    particulas = [];
    avisos = [];
    contadores = { alvo: 0.3, xicara: 1.2, passaro: 4, placa: 9, dourada: sorte(16, 24), palhaco: 0.5 };
    douradasRestantes = 2;
    mostrarRecordes();
    estado = 'jogando';
    painel.hidden = true;
    caixa.classList.add('jogando');
    const area = caixa.getBoundingClientRect();
    if (area.top < 0 || area.bottom > window.innerHeight) caixa.scrollIntoView({ block: 'center', behavior: reduzir ? 'auto' : 'smooth' });
    botaoPausa.disabled = false;
    botaoPausa.textContent = 'Pausar';
    canvas.focus({ preventScroll: true });
  };

  const pausar = () => {
    if (estado !== 'jogando') return;
    estado = 'pausado';
    teclas.clear();
    botaoPausa.textContent = 'Continuar';
    mostrarPainel('Pausado', ['O tempo parou. Respire e mire com calma.'], 'Continuar');
  };

  const continuar = () => {
    estado = 'jogando';
    painel.hidden = true;
    caixa.classList.add('jogando');
    botaoPausa.textContent = 'Pausar';
    canvas.focus({ preventScroll: true });
  };

  const terminar = () => {
    estado = 'fim';
    teclas.clear();
    botaoPausa.disabled = true;
    const precisao = tiros ? Math.round((acertos / tiros) * 100) : 0;
    const resultado = recordes.salvar(pontos, { precisao, combo: maiorCombo });
    J.som.tocar('fim');
    mostrarRecordes();
    let titulo = 'Fim de jogo';
    if (resultado.posicao === 0 && pontos > 0) titulo = 'Novo recorde!';
    else if (resultado.posicao > 0) titulo = 'Fim de jogo: ' + (resultado.posicao + 1) + 'º lugar nos seus recordes';
    mostrarPainel(titulo, [
      pontos + ' pontos',
      'Precisão de ' + precisao + '% · maior sequência de acertos: ' + maiorCombo
    ], 'Jogar de novo');
  };

  botaoPainel.addEventListener('click', () => {
    if (estado === 'pausado') continuar();
    else comecar();
  });

  botaoPausa.addEventListener('click', () => {
    if (estado === 'jogando') pausar();
    else if (estado === 'pausado') continuar();
  });

  botaoSom.addEventListener('click', () => {
    J.som.ligar(!J.som.ligado);
    botaoSom.setAttribute('aria-pressed', String(J.som.ligado));
    botaoSom.textContent = J.som.ligado ? 'Som: ligado' : 'Som: desligado';
  });

  /* Tela cheia: usa a do navegador quando existe (e, no Android, deita a tela);
     no iPhone, que não deixa, a área do jogo cobre a página inteira. */
  const botaoSairTela = document.getElementById('sair-tela-cheia');
  const telaCheiaNativa = Boolean(document.fullscreenEnabled && caixa.requestFullscreen);
  const emTelaCheia = () => Boolean(document.fullscreenElement) || caixa.classList.contains('cheia');
  const reajustar = () => {
    ajustar();
    requestAnimationFrame(ajustar);
    setTimeout(ajustar, 300);
  };
  const atualizarBotaoTela = () => {
    botaoTelaCheia.textContent = emTelaCheia() ? 'Sair da tela cheia' : 'Tela cheia';
  };
  const cobrirPagina = () => {
    caixa.classList.add('cheia');
    document.documentElement.classList.add('jogo-cheio');
    atualizarBotaoTela();
    reajustar();
  };
  const entrarTelaCheia = () => {
    if (!telaCheiaNativa) {
      cobrirPagina();
      return;
    }
    caixa.requestFullscreen({ navigationUI: 'hide' }).then(() => {
      if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
    }).catch(cobrirPagina);
  };
  const sairTelaCheia = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      return;
    }
    caixa.classList.remove('cheia');
    document.documentElement.classList.remove('jogo-cheio');
    atualizarBotaoTela();
    reajustar();
  };
  botaoTelaCheia.hidden = false;
  botaoTelaCheia.addEventListener('click', () => (emTelaCheia() ? sairTelaCheia() : entrarTelaCheia()));
  botaoSairTela.addEventListener('click', () => {
    pausar();
    sairTelaCheia();
  });
  document.addEventListener('fullscreenchange', () => {
    atualizarBotaoTela();
    reajustar();
  });
  window.addEventListener('orientationchange', reajustar);

  let confirmarApagar = null;
  botaoApagar.addEventListener('click', () => {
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
    setTimeout(() => { botaoApagar.textContent = 'Apagar meus recordes'; }, 2500);
    mostrarRecordes();
  });

  /* ---------- controles ---------- */
  const mirarEm = (evento) => {
    const p = ponto(evento);
    mira.x = J.limitar(p.x, 10, W - 10);
    mira.y = J.limitar(p.y, 40, CHAO);
    mira.visivel = true;
    toque = evento.pointerType !== 'mouse';
  };

  canvas.addEventListener('pointermove', mirarEm);
  canvas.addEventListener('pointerdown', (evento) => {
    mirarEm(evento);
    if (estado === 'jogando') { evento.preventDefault(); disparar(); }
  });
  canvas.addEventListener('pointerleave', () => { if (!toque) mira.visivel = false; });

  document.addEventListener('keydown', (evento) => {
    if (estado !== 'jogando') return;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(evento.key)) {
      evento.preventDefault();
      teclas.add(evento.key);
      mira.visivel = true;
      toque = false;
    }
    if (evento.key === ' ') disparar();
    if (evento.key === 'p' || evento.key === 'P' || evento.key === 'Escape') pausar();
  });
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && caixa.classList.contains('cheia')) sairTelaCheia();
  });
  document.addEventListener('keyup', (evento) => teclas.delete(evento.key));
  document.addEventListener('visibilitychange', () => { if (document.hidden) pausar(); });
  window.addEventListener('blur', () => teclas.clear());

  /* ---------- início ---------- */
  mostrarRecordes();
  mostrarPainel('Pronto para disparar?', [
    'Mire com o mouse ou o dedo e dispare. A batata vai em arco até onde você mirou.',
    'Você tem 60 segundos. Não acerte a placa vermelha!'
  ], 'Começar');
  alvos.push(novoPalhaco(false));
  J.laco(passo);
  /* Ao abrir a página, deixa a tela do jogo inteira à vista (o título continua logo acima). */
  const mostrarJogo = () => {
    if (location.hash || window.scrollY > 0) return;
    const area = caixa.getBoundingClientRect();
    if (area.bottom > window.innerHeight) caixa.scrollIntoView({ block: 'end', behavior: 'instant' });
  };
  if (document.readyState === 'complete') requestAnimationFrame(mostrarJogo);
  else window.addEventListener('load', () => setTimeout(mostrarJogo, 0), { once: true });
})();
