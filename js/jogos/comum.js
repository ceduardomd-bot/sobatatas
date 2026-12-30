/* Só Batatas — base comum dos jogos.
   Escala da tela (canvas), laço de animação, recordes no próprio aparelho e sons
   gerados no navegador. Nada é carregado de fora e nada é enviado a lugar nenhum. */
'use strict';

window.Jogos = (function () {
  const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Canvas com resolução lógica fixa (largura × altura), nítido em qualquer tela. */
  const prepararTela = (canvas, largura, altura) => {
    const ctx = canvas.getContext('2d');
    const ajustar = () => {
      const caixa = canvas.getBoundingClientRect();
      if (!caixa.width) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(caixa.width * dpr);
      canvas.height = Math.round(caixa.width * (altura / largura) * dpr);
      ctx.setTransform(canvas.width / largura, 0, 0, canvas.height / altura, 0, 0);
    };
    ajustar();
    window.addEventListener('resize', ajustar);
    document.addEventListener('fullscreenchange', () => setTimeout(ajustar, 50));
    /* Converte a posição do mouse ou do dedo para as coordenadas lógicas do jogo. */
    const ponto = (evento) => {
      const caixa = canvas.getBoundingClientRect();
      return {
        x: ((evento.clientX - caixa.left) / caixa.width) * largura,
        y: ((evento.clientY - caixa.top) / caixa.height) * altura
      };
    };
    return { ctx, ponto, ajustar };
  };

  /* Chama passo(dt) a cada quadro, com dt em segundos (limitado, para não "pular"). */
  const laco = (passo) => {
    let anterior = null;
    const quadro = (agora) => {
      const dt = anterior === null ? 0 : Math.max(0, Math.min((agora - anterior) / 1000, 0.05));
      anterior = agora;
      passo(dt);
      requestAnimationFrame(quadro);
    };
    requestAnimationFrame(quadro);
  };

  /* Os 5 melhores resultados, guardados só neste navegador (localStorage). */
  const recordes = (chave, maximo = 5) => {
    const ler = () => {
      try {
        const lista = JSON.parse(localStorage.getItem(chave) || '[]');
        return Array.isArray(lista)
          ? lista.filter((r) => r && Number.isFinite(r.pontos)).slice(0, maximo)
          : [];
      } catch (erro) {
        return [];
      }
    };
    const salvar = (pontos, extras = {}) => {
      const novo = { ...extras, pontos, data: new Date().toISOString().slice(0, 10) };
      const lista = ler();
      lista.push(novo);
      lista.sort((a, b) => b.pontos - a.pontos);
      const melhores = lista.slice(0, maximo);
      try { localStorage.setItem(chave, JSON.stringify(melhores)); } catch (erro) { /* navegador sem armazenamento */ }
      return { lista: melhores, posicao: melhores.indexOf(novo) };
    };
    const apagar = () => {
      try { localStorage.removeItem(chave); } catch (erro) { /* nada a fazer */ }
    };
    return { ler, salvar, apagar };
  };

  /* Sons e música sintetizados (Web Audio). Começam ligados; se a pessoa desligar,
     a escolha fica guardada no aparelho (sobatatas:som). O navegador só deixa o som
     começar depois de um toque ou clique, o que acontece no botão "Começar". */
  const som = (() => {
    let audio = null;
    let ruido = null;
    const CHAVE_SOM = 'sobatatas:som';
    const CHAVE_MUSICA = 'sobatatas:musica';
    let ligado = true;
    let musicaLigada = true;
    try {
      ligado = localStorage.getItem(CHAVE_SOM) !== '0';
      musicaLigada = localStorage.getItem(CHAVE_MUSICA) !== '0';
    } catch (erro) { /* sem armazenamento: fica ligado */ }
    /* iPhone: com a chave lateral no silencioso, o Safari cala todo som de página.
       Pedir a sessão "playback" (como um vídeo) faz o jogo tocar mesmo assim; com o som
       desligado volta ao normal e não atrapalha a música de outros apps. */
    const sessao = (tipo) => {
      try { if (navigator.audioSession) navigator.audioSession.type = tipo; } catch (erro) { /* navegador sem esse recurso */ }
    };
    if (ligado) sessao('playback');
    const contexto = () => {
      if (!audio) {
        const Construtor = window.AudioContext || window.webkitAudioContext;
        if (!Construtor) return null;
        audio = new Construtor();
      }
      /* "suspended" no começo; no iPhone também "interrupted" depois de ligação ou tela bloqueada. */
      if (audio.state !== 'running' && audio.state !== 'closed') {
        try { const p = audio.resume(); if (p && p.catch) p.catch(() => {}); } catch (erro) { /* tenta no próximo toque */ }
      }
      return audio;
    };
    /* O Safari só solta o som dentro de um toque. A cada toque, clique ou tecla, se o som
       estiver ligado e ainda preso, libera tocando uma amostra muda. */
    const desbloquear = () => {
      if (!ligado) return;
      if (audio && audio.state === 'running') return;
      const a = contexto();
      if (!a) return;
      try {
        const fonte = a.createBufferSource();
        fonte.buffer = a.createBuffer(1, 1, 22050);
        fonte.connect(a.destination);
        fonte.start(0);
      } catch (erro) { /* tenta no próximo toque */ }
    };
    ['touchend', 'pointerdown', 'click', 'keydown'].forEach((tipo) =>
      document.addEventListener(tipo, desbloquear, { capture: true, passive: true }));
    /* Música de fundo: duas composições originais do Só Batatas, tocadas nota a nota.
       Cada linha tem um símbolo por colcheia: nota (C4, F#3, Bb2…), "-" prolonga a anterior,
       "." é pausa e "|" só separa os compassos para facilitar a leitura. */
    const midi = (nome) => {
      const m = /^([A-G])([#b]?)(\d)$/.exec(nome);
      if (!m) throw new Error('nota inválida: ' + nome);
      const base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]];
      return 12 * (Number(m[3]) + 1) + base + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
    };
    const hz = (nome) => 440 * Math.pow(2, (midi(nome) - 69) / 12);
    const linha = (texto) => {
      const notas = [];
      texto.trim().split(/\s+/).filter((s) => s !== '|').forEach((s, i) => {
        const ultima = notas[notas.length - 1];
        if (s === '-') { if (ultima && ultima.passo + ultima.dur === i) ultima.dur += 1; }
        else if (s !== '.') notas.push({ passo: i, dur: 1, f: [hz(s)] });
      });
      return notas;
    };
    /* Acordes: um acorde por trecho de "tamanho" colcheias, tocado nos passos de "toques". */
    const comp = (acordes, tamanho, toques, dur) => acordes.flatMap((acorde, i) =>
      toques.map((t) => ({ passo: i * tamanho + t, dur, f: acorde.split(' ').map(hz) })));
    const batida = (passos, tamanho, total) => {
      const lista = [];
      for (let inicio = 0; inicio < total; inicio += tamanho) passos.forEach((p) => lista.push({ passo: inicio + p, dur: 1 }));
      return lista;
    };

    const MUSICAS = {
      /* "Pista de Batata": um swing tranquilo de boliche antigo, em dó maior. */
      boliche: {
        bpm: 112, swing: 0.32, passos: 64,
        faixas: [
          { voz: 'melodia', forma: 'triangle', volume: 0.3, brilho: 3200, notas: linha(`
            E5 - G5 - A5 G5 E5 . | C5 - . E5 - D5 C5 . | D5 - F5 - A5 - G5 F5 | G5 - - . F5 E5 D5 . |
            E5 - G5 - A5 G5 E5 C5 | C#5 - E5 - G5 - A5 - | A5 G5 F5 D5 G5 F5 D5 B4 | C5 - - - . . . .`) },
          { voz: 'baixo', forma: 'triangle', volume: 0.42, brilho: 900, notas: linha(`
            C3 - E3 - G3 - A3 - | A2 - C3 - E3 - Eb3 - | D3 - F3 - A3 - Ab3 - | G2 - B2 - D3 - Db3 - |
            C3 - E3 - G3 - Bb3 - | A2 - C#3 - E3 - Eb3 - | D3 - F3 - G2 - B2 - | C3 - E3 - G3 - G2 -`) },
          { voz: 'teclado', forma: 'sine', volume: 0.09, brilho: 2000, notas: comp([
            'C4 E4 G4 A4', 'C4 E4 G4 A4', 'A3 C4 E4 G4', 'A3 C4 E4 G4', 'C4 D4 F4 A4', 'C4 D4 F4 A4', 'B3 D4 F4 G4', 'B3 D4 F4 G4',
            'C4 E4 G4 A4', 'C4 E4 G4 A4', 'C#4 E4 G4 A4', 'C#4 E4 G4 A4', 'C4 D4 F4 A4', 'B3 D4 F4 G4', 'C4 E4 G4 A4', 'C4 E4 G4 A4'
          ], 4, [2], 1.6) },
          { voz: 'chimbal', notas: batida([0, 2, 3, 4, 6, 7], 8, 64) },
          { voz: 'caixa', notas: batida([2, 6], 8, 64) },
          { voz: 'bumbo', notas: batida([0, 4], 8, 64) }
        ]
      },
      /* "Sinuca de Bar": um samba-jazz em ré menor. Aqui cada passo é uma semicolcheia
         (por isso o "bpm" é o dobro do andamento real, de 100 por minuto), em 16 compassos de 2/4. */
      sinuca: {
        bpm: 200, swing: 0.1, passos: 128,
        faixas: [
          { voz: 'melodia', forma: 'triangle', volume: 0.26, brilho: 3000, notas: linha(`
            A4 - - C5 - - E5 - | D5 - - - . . A4 C5 | B4 - - D5 - - E5 - | F5 - - E5 - - D5 - |
            E5 - - - - - . . | . . G4 B4 - D5 - E5 | G5 - - F5 - - E5 - | C#5 - - - Bb4 - A4 - |
            A4 - - C5 - - E5 - | F5 - - E5 - D5 - C5 | B4 - - D5 - - F5 - | E5 - - - D5 - . . |
            D5 - - Bb4 - - G4 - | C#5 - - E5 - - G5 - | F5 - - E5 - D5 - - | . . C#5 - E5 - A4 -`) },
          { voz: 'baixo', forma: 'triangle', volume: 0.44, brilho: 800, notas: linha(`
            D2 - - . A2 - - . | D2 - - A2 - - A2 . | G2 - - . D3 - - . | G2 - - D3 - - D3 . |
            C3 - - . G2 - - . | C3 - - G2 - - G2 . | A2 - - . E2 - - . | A2 - - E2 - - E2 . |
            D2 - - . A2 - - . | D2 - - A2 - - A2 . | G2 - - . D3 - - . | G2 - - D3 - - D3 . |
            E2 - - . Bb2 - - . | A2 - - . E2 - - . | D2 - - . A2 - - . | A2 - - E2 - - C#3 .`) },
          { voz: 'teclado', forma: 'sine', volume: 0.075, brilho: 2200, notas: comp([
            'F3 A3 C4 E4', 'F3 A3 C4 E4', 'F3 B3 E4', 'F3 B3 E4', 'E3 G3 B3 D4', 'E3 G3 B3 D4', 'G3 Bb3 C#4 E4', 'G3 Bb3 C#4 E4',
            'F3 A3 C4 E4', 'F3 A3 C4 E4', 'F3 B3 E4', 'F3 B3 E4', 'E3 G3 Bb3 D4', 'G3 C#4 E4', 'F3 A3 C4 E4', 'G3 C#4 E4'
          ], 8, [0, 3, 6], 2) },
          { voz: 'chimbal', volume: 0.45, notas: batida([0, 1, 2, 3, 4, 5, 6, 7], 8, 128) },
          { voz: 'caixa', volume: 0.55, notas: batida([3, 6, 12], 16, 128) },
          { voz: 'bumbo', volume: 0.75, notas: batida([4], 8, 128) }
        ]
      },
      /* "Feira do Canhão": uma marchinha de parque de diversões, em fá maior. */
      canhao: {
        bpm: 128, swing: 0, passos: 64,
        faixas: [
          { voz: 'melodia', forma: 'square', volume: 0.11, brilho: 2600, notas: linha(`
            C5 . A4 C5 | F5 - E5 F5 | G5 - E5 C5 | Bb4 - - . | G4 . Bb4 E5 | G5 - F5 E5 | F5 . C5 A4 | F4 - - . |
            A4 . C5 F5 | A5 - G5 F5 | D5 - F5 Bb5 | A5 G5 F5 D5 | C5 . F5 A5 | G5 E5 C5 Bb4 | A4 C5 F5 A5 | F5 - . .`) },
          { voz: 'baixo', forma: 'triangle', volume: 0.45, brilho: 900, notas: linha(`
            F2 . C3 . | F2 . C3 . | C3 . G2 . | C3 . G2 . | C3 . G2 . | C3 . G2 . | F2 . C3 . | F2 . C3 . |
            F2 . C3 . | F2 . C3 . | Bb2 . F2 . | Bb2 . F2 . | F2 . C3 . | C3 . G2 . | F2 . C3 . | F2 . F2 .`) },
          { voz: 'teclado', forma: 'triangle', volume: 0.08, brilho: 2400, notas: comp([
            'A3 C4 F4', 'A3 C4 F4', 'Bb3 C4 E4', 'Bb3 C4 E4', 'Bb3 C4 E4', 'Bb3 C4 E4', 'A3 C4 F4', 'A3 C4 F4',
            'A3 C4 F4', 'A3 C4 F4', 'Bb3 D4 F4', 'Bb3 D4 F4', 'A3 C4 F4', 'Bb3 C4 E4', 'A3 C4 F4', 'A3 C4 F4'
          ], 4, [1, 3], 0.6) },
          { voz: 'chimbal', notas: batida([1, 3], 4, 64) },
          { voz: 'bumbo', notas: batida([0], 4, 64) },
          { voz: 'caixa', notas: batida([2], 8, 64) }
        ]
      }
    };
    /* Agrupa as notas por passo, uma vez por música. */
    Object.values(MUSICAS).forEach((m) => {
      m.porPasso = Array.from({ length: m.passos }, () => []);
      m.faixas.forEach((faixa) => faixa.notas.forEach((n) => m.porPasso[n.passo % m.passos].push({ faixa, n })));
    });

    const bufferRuido = (a) => {
      if (!ruido) {
        ruido = a.createBuffer(1, Math.floor(a.sampleRate * 0.5), a.sampleRate);
        const dados = ruido.getChannelData(0);
        for (let i = 0; i < dados.length; i++) dados[i] = Math.random() * 2 - 1;
      }
      return ruido;
    };
    const percussao = (a, destino, tipo, t, escala = 1) => {
      if (tipo === 'bumbo') {
        const osc = a.createOscillator();
        const g = a.createGain();
        osc.frequency.setValueAtTime(120, t);
        osc.frequency.exponentialRampToValueAtTime(45, t + 0.14);
        g.gain.setValueAtTime(0.55 * escala, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        osc.connect(g);
        g.connect(destino);
        osc.start(t);
        osc.stop(t + 0.2);
        return;
      }
      const fonte = a.createBufferSource();
      fonte.buffer = bufferRuido(a);
      const filtro = a.createBiquadFilter();
      filtro.type = tipo === 'chimbal' ? 'highpass' : 'bandpass';
      filtro.frequency.value = tipo === 'chimbal' ? 7000 : 1800;
      const g = a.createGain();
      const duracao = tipo === 'chimbal' ? 0.045 : 0.12;
      g.gain.setValueAtTime((tipo === 'chimbal' ? 0.13 : 0.22) * escala, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + duracao);
      fonte.connect(filtro);
      filtro.connect(g);
      g.connect(destino);
      fonte.start(t, Math.random() * 0.3);
      fonte.stop(t + duracao + 0.01);
    };
    const nota = (a, destino, faixa, f, t, duracao) => {
      const osc = a.createOscillator();
      const filtro = a.createBiquadFilter();
      const g = a.createGain();
      osc.type = faixa.forma;
      osc.frequency.value = f;
      filtro.type = 'lowpass';
      filtro.frequency.value = faixa.brilho;
      const v = faixa.volume;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(v, t + 0.012);
      g.gain.setTargetAtTime(v * 0.55, t + 0.012, Math.max(duracao * 0.5, 0.05));
      g.gain.setTargetAtTime(0.0001, t + duracao, 0.04);
      osc.connect(filtro);
      filtro.connect(g);
      g.connect(destino);
      osc.start(t);
      osc.stop(t + duracao + 0.3);
    };
    /* Põe na fila as notas do passo "passo" da música "m", no instante t. */
    const agendarPasso = (a, destino, m, passo, t, colcheia) => {
      m.porPasso[passo].forEach(({ faixa, n }) => {
        if (faixa.forma) n.f.forEach((f) => nota(a, destino, faixa, f, t, n.dur * colcheia * 0.92));
        else percussao(a, destino, faixa.voz, t, faixa.volume || 1);
      });
    };

    let pedida = null;     // música que o jogo quer tocar agora
    let saidaMusica = null;
    let relogio = null;
    let passo = 0;
    let proximo = 0;
    let tocandoNome = null;
    const VOLUME_MUSICA = 0.32;
    const silenciar = () => {
      if (relogio) clearInterval(relogio);
      relogio = null;
      if (saidaMusica && audio) {
        saidaMusica.gain.setTargetAtTime(0, audio.currentTime, 0.06);
        const velha = saidaMusica;
        setTimeout(() => velha.disconnect(), 600);
      }
      saidaMusica = null;
    };
    const soar = () => {
      silenciar();
      const a = contexto();
      if (!a || !pedida || !MUSICAS[pedida]) return;
      const m = MUSICAS[pedida];
      if (tocandoNome !== pedida) passo = 0;
      tocandoNome = pedida;
      saidaMusica = a.createGain();
      saidaMusica.gain.value = VOLUME_MUSICA;
      saidaMusica.connect(a.destination);
      proximo = a.currentTime + 0.08;
      const colcheia = 60 / m.bpm / 2;
      const destino = saidaMusica;
      const agendar = () => {
        if (proximo < a.currentTime) proximo = a.currentTime + 0.03;
        while (proximo < a.currentTime + 0.35) {
          const atraso = passo % 2 ? m.swing * colcheia : 0;
          try { agendarPasso(a, destino, m, passo, proximo + atraso, colcheia); } catch (erro) { /* música é só enfeite */ }
          passo = (passo + 1) % m.passos;
          proximo += colcheia;
        }
      };
      agendar();
      relogio = setInterval(agendar, 60);
    };
    const tom = (inicio, fim, duracao, forma = 'sine', volume = 0.2, atraso = 0) => {
      const a = contexto();
      if (!a) return;
      const t = a.currentTime + atraso;
      const osc = a.createOscillator();
      const ganho = a.createGain();
      osc.type = forma;
      osc.frequency.setValueAtTime(inicio, t);
      osc.frequency.exponentialRampToValueAtTime(Math.max(fim, 1), t + duracao);
      ganho.gain.setValueAtTime(volume, t);
      ganho.gain.exponentialRampToValueAtTime(0.001, t + duracao);
      osc.connect(ganho);
      ganho.connect(a.destination);
      osc.start(t);
      osc.stop(t + duracao + 0.02);
    };
    const chiado = (duracao, volume = 0.25, frequencia = 2000) => {
      const a = contexto();
      if (!a) return;
      const fonte = a.createBufferSource();
      fonte.buffer = bufferRuido(a);
      fonte.loop = true;
      const filtro = a.createBiquadFilter();
      filtro.type = 'bandpass';
      filtro.frequency.value = frequencia;
      const ganho = a.createGain();
      const t = a.currentTime;
      ganho.gain.setValueAtTime(volume, t);
      ganho.gain.exponentialRampToValueAtTime(0.001, t + duracao);
      fonte.connect(filtro);
      filtro.connect(ganho);
      ganho.connect(a.destination);
      fonte.start(t);
      fonte.stop(t + duracao);
    };
    const efeitos = {
      tiro: () => { tom(170, 55, 0.18, 'triangle', 0.35); chiado(0.12, 0.15, 800); },
      acerto: () => tom(520, 880, 0.1, 'square', 0.07),
      quebra: () => { chiado(0.25, 0.3, 3500); tom(1400, 900, 0.08, 'triangle', 0.06); },
      passaro: () => { tom(1200, 1800, 0.08, 'sine', 0.1); tom(1500, 2100, 0.08, 'sine', 0.1, 0.09); },
      palhaco: () => { tom(300, 620, 0.12, 'sawtooth', 0.07); tom(620, 280, 0.16, 'sawtooth', 0.07, 0.12); },
      ploft: () => chiado(0.15, 0.2, 500),
      erro: () => tom(180, 110, 0.3, 'square', 0.08),
      bonus: () => [660, 880, 1100].forEach((f, i) => tom(f, f, 0.1, 'triangle', 0.12, i * 0.08)),
      fim: () => [880, 660, 520].forEach((f, i) => tom(f, f * 0.98, 0.18, 'triangle', 0.12, i * 0.15)),
      rolar: () => { chiado(1.6, 0.12, 160); tom(70, 55, 1.4, 'sine', 0.12); },
      pinos: () => {
        chiado(0.35, 0.3, 2600);
        for (let i = 0; i < 6; i++) tom(700 + Math.random() * 900, 500, 0.07, 'triangle', 0.09, i * 0.035 + Math.random() * 0.02);
      },
      canaleta: () => { chiado(0.4, 0.15, 300); tom(120, 80, 0.3, 'triangle', 0.1); },
      strike: () => [520, 660, 780, 1040].forEach((f, i) => tom(f, f, i === 3 ? 0.35 : 0.12, 'square', 0.06, i * 0.1)),
      taco: (k) => { tom(900, 500, 0.05, 'triangle', 0.12 * k); chiado(0.05, 0.12 * k, 2500); },
      batida: (k) => tom(1500 + Math.random() * 400, 1300, 0.05, 'triangle', 0.04 + 0.16 * k),
      tabela: (k) => tom(140, 90, 0.09, 'sine', 0.06 + 0.2 * k),
      cacapa: () => { tom(240, 90, 0.22, 'triangle', 0.16); chiado(0.12, 0.08, 400); }
    };
    const api = {
      ligar(valor) {
        ligado = Boolean(valor);
        try { localStorage.setItem(CHAVE_SOM, ligado ? '1' : '0'); } catch (erro) { /* sem armazenamento */ }
        sessao(ligado ? 'playback' : 'auto');
        if (ligado) { desbloquear(); if (pedida && musicaLigada) soar(); } else silenciar();
      },
      ligarMusica(valor) {
        musicaLigada = Boolean(valor);
        try { localStorage.setItem(CHAVE_MUSICA, musicaLigada ? '1' : '0'); } catch (erro) { /* sem armazenamento */ }
        if (ligado && musicaLigada && pedida) { desbloquear(); soar(); }
        else silenciar();
      },
      get ligado() { return ligado; },
      get musicaLigada() { return musicaLigada; },
      /* Começa (ou retoma de onde parou) a música do jogo, se o som e a música estiverem ligados. */
      musica(nome) { pedida = nome; if (ligado && musicaLigada) soar(); },
      pararMusica() { pedida = null; silenciar(); },
      get tocandoMusica() { return Boolean(relogio); },
      /* Liga o botão "Som" da página: mostra o estado e alterna ao clicar. */
      botao(elemento) {
        if (!elemento) return;
        const mostrar = () => {
          elemento.setAttribute('aria-pressed', String(ligado));
          elemento.textContent = ligado ? 'Som: ligado' : 'Som: desligado';
        };
        mostrar();
        elemento.addEventListener('click', () => { api.ligar(!ligado); mostrar(); });
      },
      /* Liga o botão "Música" da página: permite desligar só a trilha mantendo os efeitos. */
      botaoMusica(elemento) {
        if (!elemento) return;
        const mostrar = () => {
          elemento.setAttribute('aria-pressed', String(musicaLigada));
          elemento.textContent = musicaLigada ? 'Música: ligada' : 'Música: desligada';
        };
        mostrar();
        elemento.addEventListener('click', () => { api.ligarMusica(!musicaLigada); mostrar(); });
      },
      tocar(nome, intensidade = 1) {
        if (!ligado || !efeitos[nome]) return;
        try { efeitos[nome](intensidade); } catch (erro) { /* som é só enfeite */ }
      }
    };
    return api;
  })();

  /* Retângulo de cantos arredondados (funciona mesmo sem ctx.roundRect). */
  const retangulo = (ctx, x, y, w, h, r) => {
    const raio = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + raio, y);
    ctx.arcTo(x + w, y, x + w, y + h, raio);
    ctx.arcTo(x + w, y + h, x, y + h, raio);
    ctx.arcTo(x, y + h, x, y, raio);
    ctx.arcTo(x, y, x + w, y, raio);
    ctx.closePath();
  };

  const limitar = (valor, minimo, maximo) => Math.max(minimo, Math.min(maximo, valor));

  const dataBR = (iso) => {
    const [a, m, d] = String(iso).split('-');
    return d && m && a ? d + '/' + m + '/' + a : '';
  };

  /* Botão de tela cheia. Usa a tela cheia do navegador quando ela existe (no Android, também
     deita a tela); quando ela não existe ou é recusada (iPhone, navegadores de dentro de
     aplicativos), a área do jogo cobre a página inteira. */
  const telaCheia = ({ caixa, botao, botaoSair, ajustar, aoSair }) => {
    const nativa = Boolean(document.fullscreenEnabled && caixa.requestFullscreen);
    const ligada = () => Boolean(document.fullscreenElement) || caixa.classList.contains('cheia');
    const reajustar = () => {
      ajustar();
      requestAnimationFrame(ajustar);
      setTimeout(ajustar, 300);
    };
    const atualizar = () => {
      botao.textContent = ligada() ? 'Sair da tela cheia' : 'Tela cheia';
    };
    const cobrir = () => {
      caixa.classList.add('cheia');
      document.documentElement.classList.add('jogo-cheio');
      atualizar();
      reajustar();
    };
    const entrar = () => {
      if (!nativa) {
        cobrir();
        return;
      }
      caixa.requestFullscreen({ navigationUI: 'hide' }).then(() => {
        if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
      }).catch(cobrir);
    };
    const sair = () => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
        return;
      }
      caixa.classList.remove('cheia');
      document.documentElement.classList.remove('jogo-cheio');
      atualizar();
      reajustar();
    };
    botao.hidden = false;
    botao.addEventListener('click', () => (ligada() ? sair() : entrar()));
    if (botaoSair) {
      botaoSair.addEventListener('click', () => {
        if (aoSair) aoSair();
        sair();
      });
    }
    document.addEventListener('fullscreenchange', () => {
      atualizar();
      reajustar();
    });
    document.addEventListener('keydown', (evento) => {
      if (evento.key === 'Escape' && caixa.classList.contains('cheia')) sair();
    });
    window.addEventListener('orientationchange', reajustar);
  };

  /* Ao abrir a página de um jogo, deixa a tela do jogo inteira à vista (o título fica logo acima). */
  const mostrarAoAbrir = (caixa) => {
    const mostrar = () => {
      if (location.hash || window.scrollY > 0) return;
      const area = caixa.getBoundingClientRect();
      if (area.bottom > window.innerHeight) caixa.scrollIntoView({ block: 'end', behavior: 'instant' });
    };
    if (document.readyState === 'complete') requestAnimationFrame(mostrar);
    else window.addEventListener('load', () => setTimeout(mostrar, 0), { once: true });
  };

  return { reduzirMovimento, prepararTela, laco, recordes, som, retangulo, limitar, dataBR, telaCheia, mostrarAoAbrir };
})();
