import { Rating } from '@useyampi/store-components/rating'
import type { ReviewValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { frame, Head, Hint, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

type Quote = { key: string; name: string; detail: string | null; href: string | null; text: string; rating: number }

const EXAMPLES: Quote[] = [1, 2, 3].map((id) => ({
  key: `exemplo-${id}`,
  name: 'Nome de quem comprou',
  detail: '@perfil',
  href: null,
  text: 'O depoimento aparece aqui, com a nota que a pessoa deu. Escreva os seus ou escolha avaliações da loja.',
  rating: 5,
}))

export default function Testimonials({ settings, preview }: Props) {
  const written: Quote[] = (settings.items as Settings[]).flatMap((item, index) =>
    item.text ? [{ key: `item-${index}`, name: item.name || 'Cliente', detail: item.detail || null, href: null, text: item.text, rating: Number(item.rating) || 5 }] : [],
  )
  const reviews: Quote[] = (settings.reviews as ReviewValue[]).map((review) => ({
    key: `review-${review.id}`,
    name: review.name,
    detail: review.product?.name ?? null,
    href: review.product ? `/produto/${review.product.slug}` : null,
    text: review.message,
    rating: review.rating,
  }))
  const quotes = [...written, ...reviews]
  if (!quotes.length && !preview) return null
  const { style, ...rest } = frame(settings, 'testimonials')

  return (
    <section {...rest} data-layout={settings.layout} style={{ ...style, '--visible': settings.visible } as CSSProperties}>
      <Head eyebrow={settings.eyebrow} title={settings.title} />
      <ul className="quotes">
        {(quotes.length ? quotes : EXAMPLES).map((quote) => (
          <li key={quote.key} className="quote">
            <Rating value={quote.rating} />
            <blockquote>
              <p>{quote.text}</p>
            </blockquote>
            <p className="byline">
              <strong>{quote.name}</strong>
              {quote.detail && (quote.href ? <Link href={quote.href}>{quote.detail}</Link> : <span>{quote.detail}</span>)}
            </p>
          </li>
        ))}
      </ul>
      {!quotes.length && <Hint>Escreva depoimentos ou escolha avaliações da loja.</Hint>}
    </section>
  )
}
