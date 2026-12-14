import { toRoute } from '@useyampi/store-components/lib/routes'
import type { Store } from '@useyampi/storefront-core/model'
import { Marquee } from '../marquee'
import { lines, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

function payment({ payment_methods }: Store) {
  const pix = payment_methods.find((method) => method.type === 'pix')?.discount_percent
  const installments = payment_methods.find((method) => method.type === 'credit_card')?.installments?.interest_free
  return [pix ? `${pix}% off no Pix` : '', installments && installments > 1 ? `Até ${installments}x sem juros` : ''].filter(Boolean)
}

export default function Announcement({ settings, store }: Props) {
  const messages = lines(settings.messages)
  const items = messages.length ? messages : payment(store)
  if (!items.length) return null
  const href = settings.link ? toRoute(settings.link, store.base_url) : null

  return (
    <div className="notice" data-only-home={settings.only_home || undefined}>
      {settings.moving ? (
        <Marquee items={items} separator="✦" speed={Number(settings.speed)} href={href} />
      ) : (
        <p className="notice-static">{href ? <Link href={href}>{items.join(' · ')}</Link> : items.join(' · ')}</p>
      )}
    </div>
  )
}
