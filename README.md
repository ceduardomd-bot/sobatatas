# Só Batatas 🥔

Site estático sobre batatas: **50 receitas** práticas e complexas, ciência, variedades, cultivo, história, curiosidades e **3 jogos originais** no navegador. Publicado em **https://sobatatas.com.br**.

- **Sem dependências:** HTML, CSS e JavaScript puros. Sem frameworks, sem npm. Depois de editar `js/dados/*.js`, `js/receitas-app.js` ou `receita.html`, rode `node ferramentas/gerar-receitas.mjs` e em seguida `python3 ferramentas/verificar.py`.
- **Sem terceiros:** nenhuma fonte, script, imagem ou rastreador externo. Sem cookies. Favoritas, caixinhas marcadas e recordes dos jogos ficam apenas no armazenamento local do navegador.
- **Modo offline (PWA):** `manifest.webmanifest` e `sw.js` permitem instalar o site na tela inicial e abrir receitas já visitadas mesmo sem internet na cozinha.
- **Conteúdo original:** textos, ilustrações SVG e imagens culinárias em WebP criados para o projeto (ver [CREDITOS.md](CREDITOS.md)).
- **Auditável e verificado em CI:** ver [AUDITORIA.md](AUDITORIA.md) e `.github/workflows/verificar.yml`.

## Estrutura

```text
index.html                      Página inicial (receitas e curiosidade do dia)
receitas.html                   Lista de receitas com busca, filtros rápidos, favoritas e sorteio
receita/<id>.html               50 páginas de receita GERADAS por ferramentas/gerar-receitas.mjs
receita.html                    Modelo das páginas de receita e redirecionamento de receita.html?r=<id>
variedades.html                 Atlas da Batata e assistente "O que fazer com a batata que tenho?"
ciencia.html                    Botânica, nutrição, amido, segurança e ciência na cozinha
cultivo.html                    Produção, safras, pragas, armazenamento e plantio em vaso
historia.html                   Linha do tempo
curiosidades.html               Fatos curiosos
jogos.html                      Central de jogos (Canhão, Boliche e Sinuca de Batata)
jogo-canhao.html                Jogo Canhão de Batata
jogo-boliche.html               Jogo Boliche de Batata
jogo-sinuca.html                Jogo Sinuca de Batata
sobre.html                      Princípios, privacidade, licenças e contato
404.html                        Página de erro (GitHub Pages)
manifest.webmanifest            Manifesto PWA para instalação na tela inicial
sw.js                           Service Worker para leitura sem internet
css/estilo.css                  Toda a aparência do site
js/site.js                      Menu no celular, ano, limpeza de dados locais, Service Worker e animação
js/receitas-app.js              Busca, filtros, porções, temporizadores, favoritas e assistente do Atlas
js/dados/*.js                   Receitas (50 fichas) e curiosidades (35 itens)
js/jogos/*.js                   Motor comum (canvas, áudio Web Audio, recordes) e os 3 jogos
img/*.svg, *.webp, *.png        Ilustrações vetoriais, fotos ilustrativas WebP e ícones PWA
ferramentas/gerar-receitas.mjs  Gera receita/<id>.html, receitas.html e sitemap.xml
ferramentas/verificar.py        Verificação automática de links, CSP, SEO, JSON-LD e consistência
.github/workflows/verificar.yml Verificação automática a cada push ou pull request
```

## Ver no computador

Rode um servidor local na raiz do projeto:

```bash
python3 -m http.server 8000
```

e acesse `http://localhost:8000`.

## Como adicionar ou editar receitas

Edite `js/dados/receitas-praticas.js` ou `js/dados/receitas-complexas.js` e acrescente ou altere um objeto:

```js
{
  id: 'nome-unico-sem-acento',            // vira o endereço: receita/nome-unico-sem-acento.html
  titulo: 'Nome da receita',
  resumo: 'Uma frase sobre o prato.',
  nivel: 'pratica',                        // 'pratica' ou 'complexa'
  dificuldade: 1,                          // 1 fácil, 2 média, 3 difícil
  categoria: 'assadas',                    // basicos, fritas, pures, assadas, sopas, saladas, petiscos, principais, massas
  tempo: 45,                               // minutos ativos de preparo
  espera: '1 h na geladeira',              // opcional (texto exibido na ficha)
  tempoEspera: 60,                         // opcional (minutos de espera, somado ao totalTime do schema.org)
  rende: '4 porções',
  batata: 'Farinhenta',
  origem: 'Portugal',                      // opcional
  tags: ['forno', 'vegana'],
  ingredientes: ['item', 'item'],          // ou grupos: [{ grupo: 'Massa', itens: ['...'] }]
  preparo: ['passo 1.', 'passo 2.'],
  dicas: ['dica opcional.'],
  ciencia: 'Explicação científica curta sobre por que a técnica funciona.'
}
```

Depois regere as páginas e rode o verificador:

```bash
node ferramentas/gerar-receitas.mjs
python3 ferramentas/verificar.py
```

## Publicação (GitHub Pages e domínio próprio)

O site é servido diretamente da branch `main` pelo GitHub Pages (`.nojekyll` na raiz) sob o domínio oficial **https://sobatatas.com.br** (`CNAME`).

| Tipo | Nome | Valor |
|------|------|-------|
| A | (vazio) | 185.199.108.153 |
| A | (vazio) | 185.199.109.153 |
| A | (vazio) | 185.199.110.153 |
| A | (vazio) | 185.199.111.153 |
| CNAME | www | ceduardomd-bot.github.io |

## Documentação complementar e licenças

- Código-fonte: [MIT](LICENSE).
- Textos, receitas e ilustrações: [CC BY 4.0](LICENCA-CONTEUDO.md).
- Origem de imagens e prompts: [CREDITOS.md](CREDITOS.md), [PROMPTS-IMAGENS.md](PROMPTS-IMAGENS.md), [PROMPTS-INTEGRACAO.md](PROMPTS-INTEGRACAO.md) e [PROMPTS-38-RECEITAS.md](PROMPTS-38-RECEITAS.md).
- Revisão editorial e mapa: [REVISAO-DE-CONTEUDO.md](REVISAO-DE-CONTEUDO.md), [REVISAO-RECEITAS-ANTIGAS.md](REVISAO-RECEITAS-ANTIGAS.md), [SEIS-NOVAS-RECEITAS.md](SEIS-NOVAS-RECEITAS.md) e [MAPA-DO-SITE.md](MAPA-DO-SITE.md).
