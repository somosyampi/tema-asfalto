import { Video } from '@useyampi/store-components/video'
import { EXAMPLE_IMAGE, frame, Head, Hint, type Props } from '../../src/shared'

export default function VideoSection({ settings, preview }: Props) {
  if (!settings.url && !preview) return null

  return (
    <section {...frame(settings, 'video-section')} data-layout={settings.layout}>
      <div className="video-text">
        <Head eyebrow={settings.eyebrow} title={settings.title} />
        {settings.text && <p className="lead">{settings.text}</p>}
      </div>
      {settings.url ? (
        <Video url={settings.url} title={settings.title ?? ''} sizes="(min-width: 900px) 60vw, 100vw" />
      ) : (
        <div className="video-example">
          <img src={EXAMPLE_IMAGE} alt="" />
          <Hint>Cole o endereço de um vídeo do YouTube no campo da seção.</Hint>
        </div>
      )}
    </section>
  )
}
