import { Price } from '@yampi/store-components/price'
import type { CollectionValue } from '@yampi/storefront-core/model'
import { Card, cardOptions } from '../../src/card'
import { frame, Head, pad, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'
import { Example } from '../shelf'

export default function Ranking({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const products = collection?.products.slice(0, settings.limit) ?? []
  if (!products.length && !preview) return null
  const list = settings.layout === 'list'
  const options = cardOptions(model.settings, { sizes: '(min-width: 1100px) 20vw, (min-width: 700px) 30vw, 64vw' })
  const link = collection && settings.link_label ? { label: settings.link_label as string, href: `/colecao/${collection.slug}` } : null

  return (
    <section {...frame(settings, 'ranking')} data-layout={settings.layout}>
      <Head eyebrow={settings.eyebrow} title={settings.title || collection?.name} link={link} />
      {!products.length ? (
        <Example count={4} hint="Escolha a coleção dos mais vendidos: a ordem dela é a do ranking." />
      ) : list ? (
        <ol className="chart">
          {products.map((product, index) => (
            <li key={product.id}>
              <Link href={`/produto/${product.slug}`} className="chart-row">
                <span className="chart-rank">{pad(index + 1)}</span>
                <span className="chart-media">{product.images.data[0] && <Image src={product.images.data[0].url} alt="" fill sizes="96px" />}</span>
                <span className="chart-name">{product.name}</span>
                <Price prices={product.prices.data} />
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <ol className="grid rail podium" data-style={options.style} data-hover={options.hover}>
          {products.map((product, index) => (
            <Card key={product.id} product={product} options={options} rank={pad(index + 1)} />
          ))}
        </ol>
      )}
    </section>
  )
}
