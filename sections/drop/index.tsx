import type { Banner } from '@useyampi/store-components/lib/home'
import { Countdown } from '../../src/countdown'
import { action, Art, Buttons, exampleBanner, frame, Hint, lines, Linked, type Props } from '../../src/shared'
import { dropTime } from '../../src/time'

export default function Drop({ settings, store, preview }: Props) {
  const banner: Banner | null = settings.banners[0] ?? (preview ? exampleBanner(-1) : null)
  const when = dropTime(settings.date)
  const title = lines(settings.title)
  // O HTML vai para o cache: no servidor só dá para afirmar que o drop já abriu, não quanto falta.
  const open = when !== null && when.at <= Date.now()
  const live = settings.live_text || 'No ar'

  return (
    <section {...frame(settings, 'drop')} data-flip={settings.flip || undefined} data-media={banner ? '' : undefined}>
      {banner && (
        <Linked banner={banner} storeUrl={store.base_url} className="drop-media">
          <Art banner={banner} sizes="(min-width: 900px) 50vw, 100vw" />
        </Linked>
      )}
      <div className="drop-body">
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        {title.length > 0 && (
          <h2>
            {title.map((line, index) => (
              <span key={index}>{line}</span>
            ))}
          </h2>
        )}
        {settings.text && <p className="lead">{settings.text}</p>}
        <div className="drop-clock">
          {when && !open ? <Countdown at={when.at} live={live} /> : <p className="countdown-live">{open ? live : settings.soon_text || 'Em breve'}</p>}
          {when && (
            <p className="drop-when">
              <time dateTime={new Date(when.at).toISOString()}>{when.label}</time>
            </p>
          )}
        </div>
        <Buttons primary={action(settings.cta_label, settings.cta_link, store.base_url)} />
        {preview && settings.date && !when && <Hint>Escreva a data como 20/12/2026 19:00.</Hint>}
      </div>
    </section>
  )
}
