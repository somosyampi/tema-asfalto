import type { CollectionValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { CardExamples, Grid, cardOptions } from '../../src/card'
import { frame, Head, type Props } from '../../src/shared'

export default function Shelf({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const products = collection?.products.slice(0, settings.limit) ?? []
  if (!products.length && !preview) return null
  const slider = settings.layout === 'slider'
  const options = cardOptions(model.settings, {
    badge: settings.badge || null,
    sizes: slider ? '(min-width: 1100px) 22vw, (min-width: 700px) 36vw, 72vw' : `(min-width: 1100px) ${Math.round(90 / settings.columns)}vw, (min-width: 700px) 32vw, ${Math.round(96 / settings.columns_mobile)}vw`,
  })
  const link = collection && settings.link_label ? { label: settings.link_label as string, href: `/colecao/${collection.slug}` } : null
  const { style, ...rest } = frame(settings, 'shelf')

  return (
    <section {...rest} style={{ ...style, '--columns': settings.columns, '--columns-mobile': settings.columns_mobile } as CSSProperties}>
      <Head eyebrow={settings.eyebrow} title={settings.title || collection?.name || 'Vitrine'} link={link} />
      {products.length ? (
        <Grid products={products} options={options} className={slider ? 'grid rail' : 'grid'} />
      ) : (
        <CardExamples count={Math.min(settings.columns, 4)} hint="Escolha uma coleção para mostrar os produtos dela." />
      )}
    </section>
  )
}
