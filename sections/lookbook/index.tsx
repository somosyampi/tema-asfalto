import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { action, Buttons, exampleBanner, frame, Head, Linked, pad, Photo, type Props } from '../../src/shared'

export default function Lookbook({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [1, 2, 3, 4, 5].map((id) => exampleBanner(-id))
  if (!banners.length) return null
  const { style, ...rest } = frame(settings, 'lookbook')
  const strip = settings.layout === 'strip'

  return (
    <section {...rest} data-layout={settings.layout} style={{ ...style, '--columns': settings.columns } as CSSProperties}>
      <Head eyebrow={settings.eyebrow} title={settings.title} />
      <ul className="looks">
        {banners.map((banner, index) => (
          <li key={banner.id} className="look">
            <Linked banner={banner} storeUrl={store.base_url} className="look-frame" label={`Look ${pad(index + 1)}`}>
              <Photo banner={banner} sizes={strip ? '(min-width: 900px) 30vw, 70vw' : settings.layout === 'mosaic' ? '(min-width: 900px) 50vw, 100vw' : `(min-width: 900px) ${Math.round(100 / settings.columns)}vw, 50vw`} />
              {(settings.numbers || (settings.names && banner.name)) && (
                <span className="look-caption">
                  {settings.numbers && <b>Look {pad(index + 1)}</b>}
                  {settings.names && banner.name && <span>{banner.name}</span>}
                </span>
              )}
            </Linked>
          </li>
        ))}
      </ul>
      <Buttons primary={action(settings.cta_label, settings.cta_link, store.base_url)} />
    </section>
  )
}
