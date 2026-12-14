import { toRoute } from '@useyampi/store-components/lib/routes'
import type { CSSProperties } from 'react'
import { frame, Hint, lines, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

type MarqueeProps = { items: string[]; separator: string; speed?: number; reverse?: boolean; href?: string | null }

// Cada grupo repete as frases até passar de 300 letras, mais que uma tela larga na letra menor; o segundo grupo, igual,
// fecha o laço sem emenda.
export function Marquee({ items, separator, speed = 1, reverse = false, href }: MarqueeProps) {
  const length = items.reduce((sum, item) => sum + item.length + 3, 0)
  const copies = Math.ceil(300 / length)
  const chars = length * copies
  const group = (hidden: boolean) => (
    <ul className="marquee-group" aria-hidden={hidden || undefined}>
      {Array.from({ length: copies }, (_, copy) =>
        items.map((item, index) => (
          <li key={`${copy}-${index}`} className={copy ? 'marquee-copy' : undefined} aria-hidden={copy && !hidden ? true : undefined}>
            {item}
            <span className="marquee-sep" aria-hidden="true">
              {separator}
            </span>
          </li>
        )),
      )}
    </ul>
  )
  const track = (
    <div className="marquee-track">
      {group(false)}
      {group(true)}
    </div>
  )

  return (
    <div className="marquee" data-reverse={reverse || undefined} style={{ '--chars': chars, '--speed': speed } as CSSProperties}>
      <label className="marquee-pause">
        <input type="checkbox" />
        <span className="sr-only">Pausar o texto em movimento</span>
      </label>
      {href ? (
        <Link href={href} className="marquee-link">
          {track}
        </Link>
      ) : (
        track
      )}
    </div>
  )
}

export default function MarqueeSection({ settings, store, preview }: Props) {
  const items = lines(settings.items)
  if (!items.length) return preview && <Hint>Escreva ao menos uma frase, uma por linha.</Hint>

  return (
    <div {...frame(settings, 'band')} data-size={settings.size} data-font={settings.font} data-tilt={settings.tilt || undefined}>
      <Marquee items={items} separator={settings.separator} speed={Number(settings.speed)} reverse={settings.direction === 'right'} href={settings.link ? toRoute(settings.link, store.base_url) : null} />
    </div>
  )
}
