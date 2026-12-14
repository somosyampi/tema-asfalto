import { RichText } from '@useyampi/store-components/rich-text'
import { action, Buttons, frame, type Props, type Settings } from '../../src/shared'

export default function Faq({ id, settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.question)
  if (!items.length) return null

  return (
    <section {...frame(settings, 'faq')} data-layout={settings.layout}>
      <header className="faq-head">
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        {settings.title && <h2>{settings.title}</h2>}
        {settings.text?.length > 0 && <RichText value={settings.text} />}
        <Buttons primary={action(settings.cta_label, settings.cta_link, store.base_url)} />
      </header>
      <div className="faq-list">
        {items.map((item, index) => (
          <details key={index} className="faq-item" name={settings.exclusive ? `faq-${id}` : undefined}>
            <summary>{item.question}</summary>
            {item.answer?.length > 0 && <RichText value={item.answer} />}
          </details>
        ))}
      </div>
    </section>
  )
}
