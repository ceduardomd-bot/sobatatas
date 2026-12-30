/* Só Batatas — Service Worker para leitura sem internet.
   Guarda páginas visitadas, folhas de estilo, scripts e imagens no próprio aparelho.
   Para HTML, CSS e JS usa rede primeiro (para mostrar atualizações na hora) e cai no
   cache se estiver sem sinal; para imagens usa o cache e atualiza em segundo plano. */
'use strict';

const CACHE = 'sobatatas-v1';
const NUCLEO = [
  './',
  'index.html',
  'receitas.html',
  'variedades.html',
  'ciencia.html',
  'cultivo.html',
  'historia.html',
  'curiosidades.html',
  'jogos.html',
  'sobre.html',
  '404.html',
  'manifest.webmanifest',
  'css/estilo.css?v=2',
  'js/site.js?v=3',
  'js/dados/receitas-praticas.js?v=2',
  'js/dados/receitas-complexas.js?v=2',
  'js/dados/curiosidades.js',
  'js/receitas-app.js?v=5',
  'img/batata.svg'
];

self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(NUCLEO))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (evento) => {
  const req = evento.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const ehImagem = /\.(webp|svg|png)$/i.test(url.pathname);
  if (ehImagem) {
    evento.respondWith(
      caches.open(CACHE).then((cache) =>
        cache.match(req).then((guardado) => {
          const buscaRede = fetch(req).then((resp) => {
            if (resp && resp.ok) cache.put(req, resp.clone());
            return resp;
          }).catch(() => guardado);
          return guardado || buscaRede;
        })
      )
    );
    return;
  }

  evento.respondWith(
    fetch(req)
      .then((resp) => {
        if (resp && resp.ok) {
          const copia = resp.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copia));
        }
        return resp;
      })
      .catch(() =>
        caches.match(req).then((guardado) => {
          if (guardado) return guardado;
          if (req.mode === 'navigate') return caches.match('404.html');
          return Response.error();
        })
      )
  );
});
