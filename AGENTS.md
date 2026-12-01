# tema-asfalto

O Asfalto é um tema da vitrine nova da Yampi. A plataforma da Yampi monta o modelo de cada página com o
núcleo (`@yampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o uso; este
arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets. Os estilos que mudam o desenho de
  uma vez (cabeçalho, sacola, rodapé, botões, cards, galeria do produto e filtros) vivem aqui, e não nas
  seções, porque um preset só grava configurações globais.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo. Toda seção tem o seu `index.tsx`, inclusive cabeçalho, rodapé, vitrine e
  produto.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o card e a grade de produtos (`card.tsx`),
  a vitrine com filtros e ordenação (`listing.tsx`), a ilha da contagem regressiva (`countdown.tsx`) e a conta
  das datas do drop (`time.ts`), o código do navegador (`client.tsx`), o que as seções dividem (`shared.tsx`) e
  os substitutos de `next/*` (`shims/`).
- `styles/`: as fontes (`fonts.css`) e um CSS só (`theme.css`), com os tokens em `:root`.
- `public/`: fontes, ícones e imagens, servidos em `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@yampi/store-components`, use só as peças de comportamento
   (preço, selos, avaliação, compra rápida, carrinho, variação, filtros, busca), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@yampi/store-components` e `@yampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Uma ilha é um componente `'use client'`,
   exportado pelo nome, com duas pontas que usam o mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento. Carrossel, menu, filtros, perguntas e faixas em
   movimento são CSS e HTML nativo (`popover`, `<dialog>`, `<details>`, `::scroll-button`).
5. **O HTML vai para o cache.** Nada que dependa da hora do pedido vai no servidor; a contagem regressiva só
   conta no navegador.
6. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
7. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
   confere o formato.
8. **Um CSS só,** sem framework, embutido em cada página: cada regra pesa em todas elas. Cores e medidas vêm dos
   tokens em `:root`; o que muda com o tom de uma seção usa `--tone-bg` e `--tone-ink`.
9. **Movimento é opcional.** Toda animação fica atrás de `prefers-reduced-motion: no-preference`, e a configuração
   global de animações as desliga.

## Fontes

Os `woff2` ficam em `public/fonts/`, com o hash do conteúdo no nome, e o `@font-face` em `styles/fonts.css`,
com uma fonte substituta de métricas ajustadas. Uma fonte nova entra também nas opções de `font_display` ou
`font_text` e no `FONTS` do `src/index.tsx`, que pré-carrega só as fontes escolhidas.

## Antes de dar por pronto

- `npm test`: confere a leitura da data do drop e a conta da contagem regressiva.
- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste, no
  computador e no celular: o `yampi theme push` devolve o link.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request, com a label `headless-store`. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
