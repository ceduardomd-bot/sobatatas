> Imagens atualizadas em 25/12/2026: 38 novas imagens culinárias; todas as 50 receitas têm imagem específica. Dados e visual preservados. Veja IMAGENS-POR-RECEITA.md. Sem publicação.

> Estado atual: em 25/12/2026, a revisão das 44 receitas antigas foi incorporada às 50 fichas. As seis novas foram preservadas. Veja INTEGRACAO-44-E-IMAGENS.md e REVISAO-RECEITAS-ANTIGAS.md. Sem publicação.

# Só Batatas 🥔

Site estático sobre batatas: receitas práticas e complexas, ciência, variedades, cultivo, história e curiosidades. Para quem ama batatas.

- **Sem dependências:** HTML, CSS e JavaScript puros. Sem frameworks, sem npm. Um único passo de geração: depois de mexer nas receitas, em `js/receitas-app.js` ou em `receita.html`, rode `node ferramentas/gerar-receitas.mjs` e depois `python ferramentas/verificar.py`. Cada receita tem arquivo próprio para os buscadores lerem título, descrição, texto e dados estruturados sem depender de JavaScript.
- **Sem terceiros:** nenhuma fonte, script, imagem ou rastreador externo. Sem cookies.
- **Conteúdo original:** textos e ilustrações SVG criados para o projeto (ver [CREDITOS.md](CREDITOS.md)).
- **Auditável:** ver [AUDITORIA.md](AUDITORIA.md) para revisar o código com ChatGPT, Gemini ou qualquer pessoa.

## Estrutura

```
index.html            Página inicial
receitas.html         Lista de receitas com busca e filtros
receita/<id>.html     Página de cada receita, GERADA por ferramentas/gerar-receitas.mjs (não editar à mão)
receita.html          Modelo das páginas de receita; o endereço antigo receita.html?r=<id> leva à página nova
variedades.html       Tipos de batata e qual usar
ciencia.html          Botânica, nutrição, amido, segurança, ciência na cozinha
cultivo.html          Produção, safras, pragas, armazenamento, plantio em vaso
historia.html         Linha do tempo
curiosidades.html     Fatos curiosos
sobre.html            Princípios, privacidade, licenças, correções
404.html              Página de erro (usada pelo GitHub Pages)
css/estilo.css        Toda a aparência do site
js/site.js            Menu no celular e ano do rodapé
js/receitas-app.js    Lista, filtros e página de receita
js/dados/*.js         As receitas (dados)
img/*.svg             Ilustrações originais
ferramentas/verificar.py  Verificação automática de links, imagens e segurança
ferramentas/gerar-receitas.mjs  Gera receita/<id>.html, a lista fixa de receitas.html e as receitas do sitemap.xml
```

## Ver no computador

Abra `index.html` direto no navegador, ou rode um servidor local (recomendado):

```
python -m http.server 8000
```

e acesse http://localhost:8000.

## Como adicionar receitas

Edite `js/dados/receitas-praticas.js` ou `js/dados/receitas-complexas.js` e acrescente um objeto:

```js
{
  id: 'nome-unico-sem-acento',            // vira o endereço: receita/nome-unico-sem-acento.html
  titulo: 'Nome da receita',
  resumo: 'Uma frase sobre o prato.',
  nivel: 'pratica',                        // 'pratica' ou 'complexa'
  dificuldade: 1,                          // 1 fácil, 2 média, 3 difícil
  categoria: 'assadas',                    // basicos, fritas, pures, assadas, sopas, saladas, petiscos, principais, massas
  tempo: 45,                               // minutos de preparo (sem descansos longos)
  espera: '1 h na geladeira',              // opcional
  rende: '4 porções',
  batata: 'Farinhenta',
  origem: 'Portugal',                      // opcional
  tags: ['forno', 'vegana'],
  ingredientes: ['item', 'item'],          // ou grupos: [{ grupo: 'Massa', itens: ['...'] }]
  preparo: ['passo 1', 'passo 2'],
  dicas: ['opcional'],
  ciencia: 'Opcional: por que funciona.'
}
```

Depois rode `python ferramentas/verificar.py` para conferir se nada quebrou.

## Publicar (GitHub Pages, grátis)

1. Crie uma conta em https://github.com (se ainda não tiver).
2. Crie um repositório **público** (por exemplo, `sobatatas`).
3. Envie estes arquivos para o repositório (pelo botão *Add file → Upload files* do site, ou com `git push`).
4. No repositório: *Settings → Pages → Build and deployment → Source: Deploy from a branch*, escolha a branch `main` e a pasta `/ (root)`. Salve.
5. Em alguns minutos o site estará em `https://SEU-USUARIO.github.io/sobatatas/`.

O arquivo `.nojekyll` faz o GitHub servir os arquivos como estão.

### Domínio próprio

O site oficial fica em **https://sobatatas.com.br**. O arquivo `CNAME` diz ao GitHub Pages qual é o domínio. No DNS do domínio (Registro.br) ficam:

| Tipo | Nome | Valor |
|------|------|-------|
| A | (vazio) | 185.199.108.153 |
| A | (vazio) | 185.199.109.153 |
| A | (vazio) | 185.199.110.153 |
| A | (vazio) | 185.199.111.153 |
| CNAME | www | ceduardomd-bot.github.io |

Depois que o DNS propagar, marque *Settings → Pages → Enforce HTTPS*.

## Licenças

- Código: [MIT](LICENSE).
- Textos, receitas e ilustrações: [CC BY 4.0](LICENCA-CONTEUDO.md).

## Atualização visual — 21/12/2026

Visual Receitas de Casa aplicado a todas as páginas, com cabeçalho bege em tom de batata. Menu simplificado em cinco entradas; receitas em cinco grupos. As quatro imagens realistas de IA têm até 200 KB cada. Veja MAPA-DO-SITE.md, CREDITOS.md e PROMPTS-IMAGENS.md. A revisão de conteúdo (receitas e páginas, com fontes) foi feita em 24/12/2026: veja REVISAO-DE-CONTEUDO.md.

## Seis novas receitas — 25/12/2026

Catálogo ampliado de 44 para 50 receitas, com seis SVGs autorais específicos. O visual Receitas de Casa, as fotos WebP existentes e os identificadores das 44 receitas anteriores foram preservados. Consulte SEIS-NOVAS-RECEITAS.md e VALIDACAO-SEIS-RECEITAS.md. Quantidades, rendimentos e tempos das novas fichas são estimativas editoriais, sem ensaio culinário. A auditoria integral das 44 receitas antigas continua pendente nesta cópia; esta atualização não declara aquela revisão incorporada. Nada foi publicado.
