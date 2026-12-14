import { Prose } from '@useyampi/store-components/prose'
import { RichText } from '@useyampi/store-components/rich-text'
import { action, Buttons, frame, type Props } from '../../src/shared'

export default function Text({ settings, store }: Props) {
  return (
    <section {...frame(settings, 'text')} data-align={settings.align} data-size={settings.size} data-narrow={settings.narrow || undefined}>
      {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
      {settings.title && <h2>{settings.title}</h2>}
      {typeof settings.text === 'string' ? <Prose html={settings.text} /> : <RichText value={settings.text} />}
      <Buttons primary={action(settings.cta_label, settings.cta_link, store.base_url)} />
    </section>
  )
}
