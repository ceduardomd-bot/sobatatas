/* Só Batatas — comportamento comum a todas as páginas.
   Apenas: abrir/fechar o menu no celular e preencher o ano do rodapé. */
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
})();
