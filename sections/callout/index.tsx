import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { action, Art, Buttons, frame, lines, type Props } from '../../src/shared'

export default function Callout({ settings, store }: Props) {
  const banner: Banner | undefined = settings.banners[0]
  const title = lines(settings.title)
  const { style, ...rest } = frame(settings, 'callout')

  return (
    <section {...rest} data-align={settings.align} data-size={settings.size} data-media={banner ? '' : undefined} style={{ ...style, '--scrim': settings.scrim / 100 } as CSSProperties}>
      {banner && <Art banner={banner} sizes="100vw" className="callout-media" />}
      <div className="callout-body">
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        {title.length > 0 && (
          <h2>
            {title.map((line, index) => (
              <span key={index}>{line}</span>
            ))}
          </h2>
        )}
        {settings.text && <p className="lead">{settings.text}</p>}
        <Buttons primary={action(settings.cta_label, settings.cta_link, store.base_url)} secondary={action(settings.cta2_label, settings.cta2_link, store.base_url)} />
      </div>
    </section>
  )
}
