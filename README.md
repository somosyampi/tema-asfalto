# Asfalto

Tema de streetwear da vitrine nova da Yampi, para moda jovem, sneakers e lançamentos: tipografia condensada,
alto contraste e um acento ácido sobre preto e branco.

## Usar numa loja

Instale o Asfalto pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de
código do painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca a data do drop"
```

## O que o tema traz

- Seções do nicho: drop com contagem regressiva, faixa de texto em movimento, lookbook, mais vendidos com
  ranking numerado e vídeo de ponta a ponta.
- Seções de uso geral: banner principal, banners, carrossel de imagens, vitrine de coleção, produtos em
  destaque, categorias, imagem com texto, texto, chamada promocional, depoimentos, perguntas frequentes,
  benefícios e vídeo.
- Três presets: Ácido (preto, branco e amarelo ácido), Concreto (cinza, laranja e grade de linhas) e Neon
  (fundo escuro, magenta e títulos largos).
- Configurações globais de cores, tipografia, botões, cabeçalho, cards de produto, layout, animações e
  carrinho; em cada seção, o formato, as cores e o espaço em volta.

## Fontes

Vêm do próprio tema, em `public/fonts/`, só nos subconjuntos latin e latin-ext:

- [Anton](https://fonts.google.com/specimen/Anton), nos títulos;
- [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), no texto;
- [Unbounded](https://fonts.google.com/specimen/Unbounded), nos títulos do preset Neon.

As três têm a licença SIL Open Font License 1.1. A página só baixa as fontes que a loja escolheu.

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o que o catálogo de temas mostra.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS e os arquivos estáticos.

O build é o do núcleo, [`@yampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença é a MIT
([`LICENSE`](LICENSE)).
