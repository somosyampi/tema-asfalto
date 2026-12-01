import type { Banner } from '@yampi/store-components/lib/home'
import type { CardProduct } from '@yampi/store-components/lib/types'
import type { CSSProperties } from 'react'
import { Grid, cardOptions } from '../../src/card'
import { action, Art, Buttons, exampleBanner, frame, Head, Linked, type Props } from '../../src/shared'
import { Example } from '../shelf'

export default function Featured({ settings, store, model, preview }: Props) {
  const products = settings.products as CardProduct[]
  const banner: Banner | null = settings.banners[0] ?? (preview ? exampleBanner(-1) : null)
  if (!products.length && !preview) return null
  const options = cardOptions(model.settings, { badge: settings.badge || null, sizes: `(min-width: 900px) ${Math.round((banner ? 52 : 90) / settings.columns)}vw, 48vw` })
  const { style, ...rest } = frame(settings, 'featured')

  return (
    <section {...rest} data-flip={settings.flip || undefined} data-media={banner ? '' : undefined} style={{ ...style, '--columns': settings.columns } as CSSProperties}>
      {banner && (
        <Linked banner={banner} storeUrl={store.base_url} className="featured-media">
          <Art banner={banner} sizes="(min-width: 900px) 42vw, 100vw" />
        </Linked>
      )}
      <div className="featured-body">
        <Head eyebrow={settings.eyebrow} title={settings.title} />
        {settings.text && <p className="lead">{settings.text}</p>}
        {products.length ? <Grid products={products} options={options} /> : <Example count={2} hint="Escolha os produtos em destaque." />}
        <Buttons primary={action(settings.cta_label, settings.cta_link, store.base_url)} />
      </div>
    </section>
  )
}
