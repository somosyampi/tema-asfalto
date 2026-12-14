import { youtubeId } from '@useyampi/store-components/lib/format'
import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { action, Art, Buttons, EXAMPLE_IMAGE, Hint, lines, type Props } from '../../src/shared'

export default function VideoWide({ settings, store, preview }: Props) {
  const id = settings.url ? youtubeId(settings.url) : null
  if (!id && !preview) return null
  const cover: Banner | undefined = settings.banners[0]
  const title = lines(settings.title)
  const name = title.join(' ') || 'Vídeo'
  const screen = settings.height === 'screen'

  return (
    <section className="reel" data-screen={screen || undefined} data-align={settings.align} style={{ '--ratio': screen ? undefined : settings.height, '--scrim': settings.scrim / 100 } as CSSProperties}>
      {/* <details>: o player do YouTube, com os scripts dele, só é pedido quando o visitante abre o vídeo. */}
      <details className="reel-player">
        <summary aria-label={`Assistir ao vídeo: ${name}`}>
          {cover ? (
            <Art banner={cover} sizes="100vw" className="reel-poster" />
          ) : (
            <img className="reel-poster" src={id ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg` : EXAMPLE_IMAGE} alt="" width={1280} height={720} loading="lazy" decoding="async" />
          )}
          <span className="reel-play" aria-hidden="true" />
        </summary>
        {id && <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`} title={name} loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />}
      </details>
      <div className="reel-text">
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        {title.length > 0 && (
          <h2>
            {title.map((line, index) => (
              <span key={index}>{line}</span>
            ))}
          </h2>
        )}
        {settings.text && <p className="lead">{settings.text}</p>}
        <Buttons primary={action(settings.cta_label, settings.cta_link, store.base_url)} />
      </div>
      {!id && <Hint>Cole o endereço de um vídeo do YouTube no campo da seção.</Hint>}
    </section>
  )
}
