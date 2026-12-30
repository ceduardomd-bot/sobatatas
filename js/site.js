/* Só Batatas — comportamento comum a todas as páginas:
   menu no celular, ano do rodapé, limpeza opcional de dados locais,
   modo de leitura sem internet (Service Worker) e animação de batatas voando. */
'use strict';
document.documentElement.classList.add('js');

(function () {
  const botao = document.querySelector('.menu-botao');
  const nav = document.getElementById('menu-principal');

  if (botao && nav) {
    const fechar = () => {
      nav.classList.remove('aberto');
      botao.setAttribute('aria-expanded', 'false');
    };

    botao.addEventListener('click', () => {
      const aberto = nav.classList.toggle('aberto');
      botao.setAttribute('aria-expanded', String(aberto));
    });

    document.addEventListener('keydown', (evento) => {
      if (evento.key === 'Escape' && nav.classList.contains('aberto')) {
        fechar();
        botao.focus();
      }
    });
  }

  const ano = document.getElementById('ano');
  if (ano) ano.textContent = String(new Date().getFullYear());

  const apagarReceitas = document.getElementById('apagar-dados-receitas');
  if (apagarReceitas) {
    let confirmar = null;
    let aviso = null;
    apagarReceitas.addEventListener('click', () => {
      clearTimeout(aviso);
      if (!confirmar) {
        apagarReceitas.textContent = 'Clique de novo para confirmar';
        confirmar = setTimeout(() => {
          apagarReceitas.textContent = 'Apagar favoritas e marcações salvas';
          confirmar = null;
        }, 4000);
        return;
      }
      clearTimeout(confirmar);
      confirmar = null;
      try {
        localStorage.removeItem('sobatatas:favoritas');
        const chaves = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith('sobatatas:marcacoes:')) chaves.push(k);
        }
        for (const k of chaves) localStorage.removeItem(k);
      } catch (erro) { /* sem armazenamento */ }
      apagarReceitas.textContent = 'Favoritas e marcações apagadas';
      aviso = setTimeout(() => { apagarReceitas.textContent = 'Apagar favoritas e marcações salvas'; }, 2500);
    });
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      const swUrl = new URL('sw.js', document.baseURI);
      navigator.serviceWorker.register(swUrl.pathname).catch(() => {});
    }, { once: true });
  }
})();

/* Batatas voando: sempre que a página principal abre; nas outras páginas, em metade das
   chegadas vindas de fora do site. Para quem pede "menos movimento" no sistema, é uma versão
   calma (3 batatas, sem girar). Não aparece nas páginas dos jogos,
   não guarda nada no aparelho e não atrapalha cliques. Para ver na hora: endereço com ?batatas */
(function () {
  const pedido = /[?&]batatas\b/.test(location.search);
  const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!pedido) {
    if (document.getElementById('tela')) return;
    let veioDeDentro = false;
    try { veioDeDentro = Boolean(document.referrer) && new URL(document.referrer).host === location.host; } catch (erro) { /* referência estranha: trata como vinda de fora */ }
    const principal = /\/(index\.html)?$/.test(location.pathname);
    if (!principal && (veioDeDentro || Math.random() >= 0.5)) return;
  }

  /* A batata do logotipo (img/batata.svg), desenhada uma vez numa folha de 128 × 128. */
  const desenharBatata = (lado) => {
    const folha = document.createElement('canvas');
    folha.width = lado;
    folha.height = lado;
    const c = folha.getContext('2d');
    c.scale(lado / 64, lado / 64);
    const casca = c.createRadialGradient(24, 20, 2, 24, 20, 48);
    casca.addColorStop(0, '#e8c283');
    casca.addColorStop(0.6, '#c08c50');
    casca.addColorStop(1, '#8f6234');
    const contorno = new Path2D('M9 35C6 21 19 9 35 9c15 0 25 9 23 23-2 15-14 24-29 23C17 54 11 46 9 35Z');
    c.fillStyle = casca;
    c.fill(contorno);
    c.strokeStyle = '#5a3b1f';
    c.lineWidth = 2;
    c.stroke(contorno);
    c.fillStyle = '#7a5230';
    for (const [x, y, rx, ry] of [[22, 24, 2.2, 1.4], [44, 20, 1.8, 1.2], [47, 40, 2, 1.3], [27, 44, 1.6, 1.1], [36, 32, 1.4, 1]]) {
      c.beginPath();
      c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      c.fill();
    }
    c.strokeStyle = 'rgba(246,222,174,.85)';
    c.lineWidth = 2.5;
    c.lineCap = 'round';
    c.stroke(new Path2D('M19 18c5-4 12-5 17-4'));
    return folha;
  };

  const voar = () => {
    const tela = document.createElement('canvas');
    tela.className = 'batatas-voando';
    tela.setAttribute('aria-hidden', 'true');
    const ctx = tela.getContext('2d');
    if (!ctx || typeof Path2D === 'undefined') return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const largura = window.innerWidth;
    const altura = window.innerHeight;
    tela.width = Math.round(largura * dpr);
    tela.height = Math.round(altura * dpr);
    document.body.appendChild(tela);
    ctx.scale(dpr, dpr);
    const folha = desenharBatata(128);
    const gravidade = 2.4 * altura;
    const quantas = calmo ? 3 : 4 + Math.floor(Math.random() * 4);
    const base = Math.min(largura, altura);
    const batatas = Array.from({ length: quantas }, (_, i) => {
      const x = largura * (0.1 + 0.8 * Math.random());
      const subida = altura * (0.45 + 0.45 * Math.random());
      return {
        x,
        y: altura + 60,
        vx: (largura / 2 - x) * (0.2 + Math.random() * 0.5) + (Math.random() - 0.5) * largura * 0.2,
        vy: -Math.sqrt(2 * gravidade * subida),
        tamanho: base * (0.09 + Math.random() * 0.08),
        angulo: Math.random() * Math.PI * 2,
        giro: calmo ? 0 : (Math.random() < 0.5 ? -1 : 1) * (3 + Math.random() * 6),
        espera: i * 0.14 + Math.random() * 0.1
      };
    });
    let anterior = null;
    let total = 0;
    const quadro = (agora) => {
      const dt = anterior === null ? 0 : Math.min((agora - anterior) / 1000, 0.05);
      anterior = agora;
      total += dt;
      ctx.clearRect(0, 0, largura, altura);
      let noAr = false;
      for (const b of batatas) {
        if (b.espera > 0) {
          b.espera -= dt;
          noAr = true;
          continue;
        }
        b.vy += gravidade * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.angulo += b.giro * dt;
        if (b.y < altura + b.tamanho) noAr = true;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angulo);
        ctx.drawImage(folha, -b.tamanho / 2, -b.tamanho / 2, b.tamanho, b.tamanho);
        ctx.restore();
      }
      if (noAr && total < 5) requestAnimationFrame(quadro);
      else tela.remove();
    };
    requestAnimationFrame(quadro);
  };

  const comecar = () => setTimeout(voar, 450);
  if (document.readyState === 'complete') comecar();
  else window.addEventListener('load', comecar, { once: true });
})();
