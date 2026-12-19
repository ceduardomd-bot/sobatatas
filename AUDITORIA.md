# Guia de auditoria

Este projeto foi feito para ser fácil de revisar por pessoas e por assistentes de IA (ChatGPT, Gemini, Claude etc.).
Tudo é texto puro: não há código minificado, compilado ou baixado de fora.

## Como pedir uma auditoria a uma IA

1. Publique o repositório no GitHub como **público** (ou gere um .zip da pasta).
2. Envie o link do repositório (ou o .zip) à IA junto com o pedido abaixo.

### Pedido sugerido (copie e cole)

> Audite o repositório do site estático "Só Batatas" (HTML/CSS/JS puros, sem dependências). Verifique e liste problemas por gravidade:
>
> 1. **Segurança:** uso de `innerHTML`/`eval`/handlers inline, Content-Security-Policy, links externos (`rel="noopener"`), dependências externas.
> 2. **Acessibilidade (WCAG 2.2 AA):** contraste, ordem de títulos, textos alternativos, navegação por teclado, foco visível, `aria-*`, leitores de tela.
> 3. **Responsividade:** comportamento em telas de 320 px a 1920 px.
> 4. **Desempenho:** peso das páginas, carregamento de scripts (`defer`), imagens.
> 5. **SEO:** títulos, meta descrições, dados estruturados schema.org/Recipe em `receita.html`.
> 6. **Conteúdo:** exatidão das informações técnicas e científicas (ciencia.html, cultivo.html, variedades.html, historia.html),
>    segurança alimentar das receitas (temperaturas, tempos, alertas), consistência de unidades e coerência das receitas em `js/dados/`.
> 7. **Direitos autorais:** confirme que não há conteúdo de terceiros sem licença (ver CREDITOS.md).
> 8. **Qualidade de código:** legibilidade, duplicação, possíveis erros de JavaScript.
>
> Para cada problema, indique arquivo, trecho e a correção sugerida.

## Verificação automática local

Requer apenas Python 3:

```
python ferramentas/verificar.py
```

O script confere:

- se todos os links internos e âncoras (`#id`) apontam para algo que existe;
- se todas as imagens referenciadas existem e têm atributo `alt`;
- se não há scripts, estilos ou fontes carregados de outros domínios;
- se não há `style=""`, `on...=""` (handlers inline) ou `innerHTML` no código;
- se cada página tem `<title>`, meta descrição, `lang` e CSP;
- se os ids das receitas são únicos, todos os campos obrigatórios estão presentes e as categorias e níveis são válidos.

## Decisões de projeto (para contexto do auditor)

- **Sem build:** cabeçalho e rodapé repetidos em cada HTML de propósito, para que cada página funcione sozinha e seja lida sem ferramentas.
- **Receitas em JavaScript:** os dados ficam em `js/dados/*.js` (e não em JSON buscado por `fetch`) para o site funcionar também abrindo o arquivo direto do disco.
- **CSP por `<meta>`:** o GitHub Pages não permite cabeçalhos HTTP próprios. `frame-ancestors` não funciona via meta; se precisar, use outra hospedagem (Netlify/Cloudflare Pages) com cabeçalhos.
- **JSON-LD inserido por script:** o `<script type="application/ld+json">` é criado com `textContent` e não é executado, por isso é compatível com a CSP.
