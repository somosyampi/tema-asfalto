import type { Banner } from '@useyampi/store-components/lib/home'
import { Prose } from '@useyampi/store-components/prose'
import { RichText } from '@useyampi/store-components/rich-text'
import { action, Buttons, exampleBanner, frame, lines, Photo, type Props } from '../../src/shared'

export default function ImageText({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1)]
  const pair = banners.length > 1
  const title = lines(settings.title)

  return (
    <section {...frame(settings, 'image-text')} data-flip={settings.flip || undefined} data-media={banners.length ? settings.media : undefined} data-align={settings.align}>
      {banners.length > 0 && (
        <div className={pair ? 'image-text-media image-text-pair' : 'image-text-media'}>
          {banners.map((banner) => (
            <span key={banner.id} className="frame">
              <Photo banner={banner} sizes={`(min-width: 900px) ${(settings.media === 'wide' ? 60 : 50) / (pair ? 2 : 1)}vw, ${pair ? 45 : 100}vw`} />
            </span>
          ))}
        </div>
      )}
      <div className="image-text-body">
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        {title.length > 0 && (
          <h2>
            {title.map((line, index) => (
              <span key={index}>{line}</span>
            ))}
          </h2>
        )}
        {typeof settings.text === 'string' ? <Prose html={settings.text} /> : <RichText value={settings.text} />}
        <Buttons primary={action(settings.cta_label, settings.cta_link, store.base_url)} />
      </div>
    </section>
  )
}
