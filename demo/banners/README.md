# Banners de demonstração

Banners prontos para a loja de demonstração do Asfalto e para divulgar o tema, com as fontes e as cores dele. O
texto é de exemplo, sem marca real. Ficam fora de `public/` para não irem no pacote do tema.

## Principais

O texto já vem na arte, então no Banner principal escolha o formato "Só a imagem" e a altura "A da imagem"; no
Carrossel de imagens, eles viram slides. Em cada banner do painel, a arte de computador é a imagem e a de celular,
a imagem para celular.

| Banner | Campanha | Computador (2400×1000) | Celular (1080×1440) |
| --- | --- | --- | --- |
| 1 | Lançamento: Drop 08, tênis de rua numerado | `principal-1-computador.webp` | `principal-1-celular.webp` |
| 2 | Coleção: Coleção Concreto | `principal-2-computador.webp` | `principal-2-celular.webp` |
| 3 | Promoção: queima de estoque, até 50% off | `principal-3-computador.webp` | `principal-3-celular.webp` |
| 4 | Presente: kits de Natal | `principal-4-computador.webp` | `principal-4-celular.webp` |
| 5 | Institucional: a marca e os drops | `principal-5-computador.webp` | `principal-5-celular.webp` |

## Secundários

| Arquivo | Tamanho | Onde usar |
| --- | --- | --- |
| `secundario-1.webp`, `secundario-2.webp`, `secundario-3.webp` | 1200×1500 | Seção Banners com três imagens: Tênis, Skate e Quadra |
| `secundario-4-computador.webp` e `secundario-4-celular.webp` | 2400×800 e 1080×1080 | Seção Banners com uma imagem: lista do drop |

## Como refazer

1. Baixe as fotos de [`CREDITS.md`](CREDITS.md) para `fotos/`, com os nomes da tabela.
2. Abra o HTML no Chrome: cada `.art` tem o tamanho exato de um banner, e o `data-file` dá o nome do arquivo.
3. Capture o elemento (DevTools, "Capture node screenshot") e converta para webp com `cwebp -q 82`.
