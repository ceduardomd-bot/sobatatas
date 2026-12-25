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
      const dt = anterior === null ? 0 : Math.min((agora - anterior) / 1000, 0.05);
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

  /* Sons sintetizados (Web Audio). Começam desligados. */
  const som = (() => {
    let audio = null;
    let ligado = false;
    let ruido = null;
    const contexto = () => {
      if (!audio) {
        const Construtor = window.AudioContext || window.webkitAudioContext;
        if (!Construtor) return null;
        audio = new Construtor();
      }
      if (audio.state === 'suspended') audio.resume();
      return audio;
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
      if (!ruido) {
        ruido = a.createBuffer(1, Math.floor(a.sampleRate * 0.5), a.sampleRate);
        const dados = ruido.getChannelData(0);
        for (let i = 0; i < dados.length; i++) dados[i] = Math.random() * 2 - 1;
      }
      const fonte = a.createBufferSource();
      fonte.buffer = ruido;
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
      fim: () => [880, 660, 520].forEach((f, i) => tom(f, f * 0.98, 0.18, 'triangle', 0.12, i * 0.15))
    };
    return {
      ligar(valor) { ligado = Boolean(valor); if (ligado) contexto(); },
      get ligado() { return ligado; },
      tocar(nome) {
        if (!ligado || !efeitos[nome]) return;
        try { efeitos[nome](); } catch (erro) { /* som é só enfeite */ }
      }
    };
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

  return { reduzirMovimento, prepararTela, laco, recordes, som, retangulo, limitar, dataBR };
})();
