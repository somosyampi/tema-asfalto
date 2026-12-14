import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Art, exampleBanner, frame, Head, Linked, type Props } from '../../src/shared'

export default function Carousel({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [1, 2, 3].map((id) => exampleBanner(-id))
  if (!banners.length) return null
  const { style, ...rest } = frame(settings, 'carousel')
  const perView = settings.per_view as number

  return (
    <section {...rest} data-full={settings.full || undefined} style={{ ...style, '--per-view': perView, '--ratio': settings.ratio === 'auto' ? undefined : settings.ratio } as CSSProperties}>
      <Head eyebrow={settings.eyebrow} title={settings.title} />
      {/* Setas e marcadores são do próprio CSS (::scroll-button e ::scroll-marker); sem eles, a faixa rola com o dedo e o trackpad. */}
      <ul className="slides" tabIndex={0} aria-label={settings.title || 'Imagens'}>
        {banners.map((banner, index) => (
          <li key={banner.id} className="slide">
            <Linked banner={banner} storeUrl={store.base_url} className="slide-frame">
              <Art banner={banner} sizes={perView > 1 ? `(min-width: 900px) ${Math.round(100 / perView)}vw, 86vw` : '100vw'} priority={index === 0 && perView === 1 && settings.full} />
            </Linked>
            {settings.captions && banner.name && <p className="slide-caption">{banner.name}</p>}
          </li>
        ))}
      </ul>
    </section>
  )
}
