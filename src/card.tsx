import { Flags } from '@useyampi/store-components/flags'
import { quickBuySku } from '@useyampi/store-components/lib/cart'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { Values } from '@useyampi/storefront-core/theme'
import type { CSSProperties } from 'react'
import { EXAMPLE_IMAGE, Hint } from './shared'
import Image from './shims/image'
import Link from './shims/link'

export const CARD_SIZES = '(min-width: 1100px) 24vw, (min-width: 700px) 32vw, 48vw'
const QUICK_LABELS = { add: 'Adicionar {name} à sacola' }

export type CardOptions = { style: string; hover: string; rating: boolean; quickBuy: boolean; badge: string | null; sizes: string }

export const cardOptions = (settings: Values, extra: Partial<CardOptions> = {}): CardOptions => ({
  style: String(settings.card_style ?? 'block'),
  hover: String(settings.card_hover ?? 'swap'),
  rating: settings.card_rating !== false,
  quickBuy: settings.quick_buy !== false,
  badge: null,
  sizes: CARD_SIZES,
  ...extra,
})

export function Card({ product, options, eager = false, rank }: { product: CardProduct; options: CardOptions; eager?: boolean; rank?: string }) {
  const prices = product.prices.data
  const [image, second] = product.images.data
  const discount = prices.has_promotion && prices.percent_discount >= 1 ? Math.round(prices.percent_discount) : 0
  const soldOut = product.blocked_sale === true
  const quick = options.quickBuy && !soldOut ? quickBuySku(product) : null
  const price = <Price prices={prices} />

  return (
    <li className="card" data-sold-out={soldOut || undefined} data-rank={rank}>
      <Link href={`/produto/${product.slug}`} className="card-link">
        <div className="card-media">
          {image && <Image src={image.url} alt="" fill sizes={options.sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />}
          {options.hover === 'swap' && second && <Image className="card-alt" src={second.url} alt="" fill sizes={options.sizes} loading="lazy" />}
          <span className="badges">
            {options.badge && <span className="badge">{options.badge}</span>}
            {discount > 0 && <span className="badge badge-sale">−{discount}%</span>}
            {soldOut && <span className="badge badge-ink">Esgotado</span>}
            <Flags flags={product.flags?.data} />
          </span>
          {options.style === 'tag' && price}
        </div>
        <span className="card-name">{product.name}</span>
        {options.rating && product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} /> : null}
        {options.style !== 'tag' && price}
      </Link>
      {quick && <QuickBuy skuId={quick} name={product.name} labels={QUICK_LABELS} />}
    </li>
  )
}

export function Grid({ products, options, eager = 0, columns, className = 'grid' }: { products: CardProduct[]; options: CardOptions; eager?: number; columns?: number; className?: string }) {
  return (
    <ul className={className} data-style={options.style} data-hover={options.hover} style={columns ? ({ '--columns': columns } as CSSProperties) : undefined}>
      {products.map((product, index) => (
        <Card key={product.id} product={product} options={options} eager={index < eager} />
      ))}
    </ul>
  )
}

export function CardExamples({ count, hint }: { count: number; hint: string }) {
  return (
    <>
      <ul className="grid" data-style="block">
        {Array.from({ length: count }, (_, index) => (
          <li key={index} className="card">
            <div className="card-media">
              <img className="example" src={EXAMPLE_IMAGE} alt="" />
            </div>
            <span className="card-name">Produto de exemplo</span>
            <p className="price">R$ 199,90</p>
          </li>
        ))}
      </ul>
      <Hint>{hint}</Hint>
    </>
  )
}
