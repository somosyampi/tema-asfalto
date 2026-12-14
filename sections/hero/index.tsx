import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { action, Art, Buttons, exampleBanner, frame, lines, Linked, type Props } from '../../src/shared'

export default function Hero({ settings, store, preview }: Props) {
  const banner: Banner | null = settings.banners[0] ?? (preview ? exampleBanner(-1) : null)
  const layout = banner ? settings.layout : 'text'
  const title = lines(settings.title)
  const sizes = layout === 'split' ? '(min-width: 900px) 50vw, 100vw' : '100vw'
  const { style, ...rest } = frame(settings, 'hero')

  return (
    <section
      {...rest}
      data-layout={layout}
      data-position={settings.position}
      data-height={settings.height}
      data-size={settings.size}
      data-flip={settings.flip || undefined}
      style={{ ...style, '--scrim': settings.scrim / 100 } as CSSProperties}
    >
      {banner && layout !== 'text' && (
        <Linked banner={banner} storeUrl={store.base_url} className="hero-media">
          <Art banner={banner} sizes={sizes} priority />
        </Linked>
      )}
      {layout !== 'image' && (
        <div className="hero-text">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {title.length > 0 && (
            <h2>
              {title.map((line, index) => (
                <span key={index}>{line}</span>
              ))}
            </h2>
          )}
          {settings.text && <p className="hero-lead">{settings.text}</p>}
          <Buttons primary={action(settings.cta_label, settings.cta_link, store.base_url)} secondary={action(settings.cta2_label, settings.cta2_link, store.base_url)} />
        </div>
      )}
    </section>
  )
}
