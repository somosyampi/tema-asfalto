# tema-asfalto

O Asfalto é um tema da vitrine nova da Yampi. A plataforma da Yampi monta o modelo de cada página com o
núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o uso; este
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
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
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
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, selos, avaliação, compra rápida, carrinho, variação, filtros, busca), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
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

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (contagem regressiva, compra,
  garantias, imagem e texto, avaliações e perguntas frequentes), sem seção fixa.
- `sections/kit-*/`: as 8 seções do kit de conversão (`kit-offer`, `kit-countdown`, `kit-visitors`,
  `kit-combos`, `kit-reviews`, `kit-guarantees`, `kit-faq` e `kit-story`). Cada uma desenha só com
  `model.page === 'landing'` e leva só o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar
  alguma.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra recebe só os campos do produto que usa e aproveita o
  invólucro e o tamanho das fotos da página de produto (`sections/product-main/`). O botão do kit diz "Adicionar
  kit à sacola" (`addKit`, `KIT_LABELS`, da página de produto), com a palavra "sacola" do tema.
- O CSS das classes `landing-*` fica no fim do `styles/theme.css`, com os tokens do tema. A contagem regressiva
  é uma faixa na cor de destaque. Os ícones `shield` e `check` das garantias estão no `src/icons.ts`.
- Têm `landing` em `pages` as seções de conteúdo que só leem os próprios campos: `banners`, `callout`,
  `carousel`, `faq`, `image-text`, `marquee`, `perks`, `testimonials`, `text`, `video` e `video-wide`. As outras
  (`categories`, `drop`, `featured`, `hero`, `lookbook`, `ranking` e `shelf`) ficaram de fora: listam outros
  produtos, levam para outras páginas da loja ou servem só à página inicial.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca.
  Painel novo precisa de `id` fixo.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
  tela cheia, o `<main>` leva `data-width="full"`, a `--max` vira `100vw` e o bloco do fim do `styles/theme.css`
  leva os banners e o carrossel até a borda, dá à vitrine de 4 a 6 colunas e aumenta a galeria do produto; o
  texto longo (`.prose`) fica em 72ch. O padrão do tema é a tela cheia.
- A descrição e os detalhes do produto têm dois layouts, no campo "Descrição e detalhes" (`info_layout`) da
  seção do produto: abas e chips, o padrão, com as especificações em blocos à vista (`.spec-chips`) e a descrição
  e a entrega em abas, e abas ou sanfonas, que segue "Informações do produto" (`product_info`) nas configurações.
- Os detalhes passam pelo `Specs` do store-components: as linhas "nome: valor" e as tabelas de duas colunas
  viram uma lista de pares (`dl.specs`), e o resto fica como texto. O tema não inventa campos de produto:
  medidas e cuidados só aparecem quando o lojista os escreve nas especificações.

## Estilo do tema

- **Segmento:** streetwear, sneakers e moda jovem que vende em drops: lançamento, edição limitada, ranking.
- **Tom:** cru e urbano, de pôster e de rua: preto, branco e uma cor ácida, tudo grande e em caixa alta. Os
  textos são curtos, diretos e com a urgência do lançamento ("Edição limitada, sem reposição. Quando acabar,
  acabou.", "Você também vai curtir"); dizem drop, peça, sacola.
- **Tipografia:** Anton nos títulos, condensada e pesada, em maiúsculas e com a linha apertada (94%), para caber
  manchete grande; Space Grotesk no texto, uma grotesca de desenho técnico. A Unbounded, larga e redonda, é a dos
  títulos do Neon. Rótulos em maiúsculas, um pouco espaçados.
- **Cores:** `--paper` branco, `--ink` quase preto e um `--accent` ácido (verde-limão), que entra como fundo, com
  `--accent-ink` por cima, nunca como texto sobre o branco. `--sale` laranja forte; cabeçalho e rodapé pretos e
  aviso no acento. Cada seção escolhe o tom: página, superfície, acento, invertido ou personalizado.
- **Formas e ritmo:** canto reto (`--radius` 0), bordas grossas de 2px e botão sólido, de contorno ou com sombra
  dura (deslocada, sem desfoque). Página larga, de até 1600px, e ritmo denso: seções de 36 a 80px vezes
  `density`. Faixas de texto em movimento e a contagem regressiva do drop dão a pulsação da página.
- **Variações:** logo à esquerda ou no centro, menu na barra, abaixo dela ou num painel; sacola em gaveta, janela
  ou sob o ícone; rodapé com a marca gigante, em colunas ou mínimo; card em bloco, contorno ou etiqueta de
  preço, com a segunda foto ou zoom; galeria ao lado, embaixo ou em grade; filtros num painel, na lateral ou no
  topo; banner principal com o texto na imagem, ao lado ou só a imagem; categorias em blocos, carrossel,
  círculos, lista gigante ou etiquetas.
- **Presets:** Ácido (o padrão), Concreto (cinza-cimento e laranja, Space Grotesk em negrito nos títulos, botão
  de contorno, logo no centro, mais denso) e Neon (fundo quase preto, magenta e verde neon, Unbounded 800, botão
  com sombra dura e cantos de 16px, card de etiqueta).
- **Fotos:** contraste alto e luz dura: tênis e peças em flat lay ou no corpo, recortado no enquadramento;
  concreto, asfalto, grade, muro. Sem rosto identificável nem logo de marca, nem no tênis.
- **Evite:** pastel, serifa, sombra difusa, degradê, canto arredondado no padrão, muito respiro entre seções e
  texto formal ou longo.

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

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
