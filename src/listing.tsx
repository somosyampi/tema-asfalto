import { Crumbs, type Crumb } from '@useyampi/store-components/crumbs'
import { FILTERS_ID, Filters } from '@useyampi/store-components/filters'
import { prose } from '@useyampi/store-components/lib/format'
import { fill, plural } from '@useyampi/store-components/lib/labels'
import { SORTS, listingHref, type ListingState, type Sort } from '@useyampi/store-components/lib/routes'
import type { Category } from '@useyampi/store-components/lib/types'
import type { ListingPage, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties, ReactNode } from 'react'
import { Grid, cardOptions, type CardOptions } from './card'
import type { Settings } from './shared'
import Link from './shims/link'

const ORDER: Sort[] = ['best_sellers', 'newest', 'rating', 'lowest_price', 'highest_price']
const LABELS = {
  count_one: '{count} produto',
  count_other: '{count} produtos',
  filter: 'Filtrar',
  results_one: 'Ver {count} produto',
  results_other: 'Ver {count} produtos',
}

function findCategory(categories: Category[], slug: string) {
  for (const category of categories) {
    if (category.slug === slug) return { category, parent: null }
    const child = category.children?.data.find((child) => `${category.slug}/${child.slug}` === slug)
    if (child) return { category: child, parent: category }
  }
  return null
}

type Props = { store: Store; listing: ListingPage; settings: Settings; global: Settings; empty?: string; after?: ReactNode }

export function ListingView({ store, listing, settings, global, empty, after }: Props) {
  const { title, state, base, extra, facets, products, total, pages, description, siteUrl } = listing
  const href = (next: ListingState) => listingHref(base, next, extra)
  const found = listing.context === 'category' ? findCategory(store.categories, listing.slug) : null
  const parent = found?.parent ?? found?.category
  const siblings = settings.show_subcategories ? (parent?.children?.data ?? []) : []
  const trail: Crumb[] = found?.parent ? [{ name: found.parent.name, href: `/${found.parent.slug}` }] : []
  const sorts: [Sort | undefined, string][] = [[undefined, 'Destaques'], ...ORDER.filter((sort) => settings[`sort_${sort}`] !== false).map((sort): [Sort, string] => [sort, SORTS[sort]])]
  const filters = String(global.listing_filters ?? 'drawer')
  const shown =
    filters === 'hidden'
      ? []
      : facets.filter(({ param }) => (settings.filter_brands || !param.startsWith('brand')) && (settings.filter_categories || !param.startsWith('categor')))
  const filtering = Object.values(state.filters ?? {}).flat().length
  const options: CardOptions = cardOptions(global, { sizes: `(min-width: 1100px) ${Math.round(80 / settings.columns)}vw, (min-width: 700px) 32vw, ${Math.round(96 / settings.columns_mobile)}vw` })

  return (
    <div data-yampi-listing=""
      className="listing"
      data-align={settings.title_align}
      data-filters={shown.length ? filters : undefined}
      style={{ '--columns': settings.columns, '--columns-mobile': settings.columns_mobile } as CSSProperties}
    >
      <header className="listing-head">
        {settings.show_breadcrumbs && <Crumbs trail={trail} current={title} siteUrl={siteUrl} />}
        <h1>{title}</h1>
        {settings.show_count && <p className="listing-count">{plural(LABELS.count_one, LABELS.count_other, total)}</p>}
      </header>

      {parent && siblings.length > 0 && (
        <nav aria-label="Subcategorias" className="chips">
          <a href={`/${parent.slug}`} aria-current={found?.parent ? undefined : 'page'}>
            Tudo
          </a>
          {siblings.map((child) => (
            <a key={child.id} href={`/${parent.slug}/${child.slug}`} aria-current={child.id === found?.category.id ? 'page' : undefined}>
              {child.name}
            </a>
          ))}
        </nav>
      )}

      <div className="toolbar">
        {shown.length > 0 && (
          <button className="toolbar-filter" popoverTarget={FILTERS_ID}>
            {LABELS.filter}
            {filtering > 0 && <span>{filtering}</span>}
          </button>
        )}
        <nav aria-label="Ordenar por" className="sorts">
          {sorts.map(([sort, label]) => (
            <Link key={label} href={href({ ...state, sort_by: sort, page: 1 })} aria-current={sort === state.sort_by ? 'true' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="listing-body">
        <Filters
          facets={shown}
          state={state}
          base={base}
          extra={extra}
          total={total}
          open={settings.filters_open === 'all' ? undefined : Number(settings.filters_open)}
          exclusive={settings.filters_exclusive}
          labels={LABELS}
        />

        <div className="listing-results">
          {products.length > 0 ? <Grid products={products} options={options} eager={4} /> : <p className="empty">{empty || 'Nenhum produto encontrado.'}</p>}

          {pages > 1 && (
            <nav aria-label="Paginação" className="pagination">
              {state.page > 1 ? (
                <Link href={href({ ...state, page: state.page - 1 })} rel="prev">
                  Anterior
                </Link>
              ) : (
                <span />
              )}
              <span>{fill('{page} / {pages}', { page: state.page, pages })}</span>
              {state.page < pages ? (
                <Link href={href({ ...state, page: state.page + 1 })} rel="next">
                  Próxima
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </div>
      </div>

      {settings.show_description && description && state.page === 1 && <section className="prose listing-about" dangerouslySetInnerHTML={{ __html: prose(description, 2) }} />}
      {after}
    </div>
  )
}
