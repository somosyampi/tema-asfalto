import { https } from '@useyampi/store-components/lib/home'
import type { CategoryValue, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { frame, Head, pad, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Tile = { id: number; name: string; href: string; cover: string | null }

function tiles(store: Store, items: { category: CategoryValue | null; image: { url: string } | null }[]): Tile[] {
  const all = store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])])
  const covers = new Map(all.map((category) => [category.id, category.category_cover]))
  const chosen = items.flatMap(({ category, image }) => (category ? [{ ...category, cover: image?.url ?? covers.get(category.id) ?? null }] : []))
  // Sem escolha, valem as categorias principais da loja, para a seção já sair pronta.
  const list = chosen.length ? chosen : store.categories.map(({ id, name, slug, category_cover }) => ({ id, name, slug, cover: category_cover ?? null }))
  return list.map(({ id, name, slug, cover }) => ({ id, name, href: `/${slug}`, cover: cover ? https(cover) : null }))
}

export default function Categories({ settings, store }: Props) {
  const list = tiles(store, settings.items)
  if (!list.length) return null
  const { style, ...rest } = frame(settings, 'categories')
  const layout = settings.layout as string

  return (
    <section {...rest} data-layout={layout} style={{ ...style, '--columns': settings.columns, '--ratio': settings.ratio } as CSSProperties}>
      <Head eyebrow={settings.eyebrow} title={settings.title} align={layout === 'circles' ? 'center' : undefined} />
      <ul className="categories-list">
        {list.map((category, index) => (
          <li key={category.id}>
            <Link href={category.href}>
              {layout !== 'chips' && (
                <span className="category-cover">
                  {category.cover ? (
                    <Image src={category.cover} alt="" fill sizes={layout === 'list' ? '240px' : `(min-width: 900px) ${Math.round(90 / settings.columns)}vw, 45vw`} />
                  ) : (
                    layout === 'circles' && (
                      <span className="category-initial" aria-hidden="true">
                        {category.name.charAt(0)}
                      </span>
                    )
                  )}
                </span>
              )}
              {layout === 'list' && (
                <span className="category-index" aria-hidden="true">
                  {pad(index + 1)}
                </span>
              )}
              <span className="category-name">{category.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
