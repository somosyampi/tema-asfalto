import { CartButton } from '@useyampi/store-components/cart'
import { CloseIcon, MenuIcon } from '@useyampi/store-components/icons'
import { toRoute } from '@useyampi/store-components/lib/routes'
import { SearchBox } from '@useyampi/store-components/search'
import type { CSSProperties } from 'react'
import { fontAdvance, lines, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART_LABELS = { open_one: 'Abrir sacola, {count} item', open_other: 'Abrir sacola, {count} itens' }

export default function Header({ settings, store, model }: Props) {
  const global = model.settings
  const links = (settings.links as Settings[]).filter((link) => link.label)
  const promotions = settings.promotions ? store.promotions : []

  return (
    <header
      className="header"
      data-logo={global.logo_position as string}
      data-menu={global.menu_style as string}
      data-mobile={global.mobile_menu as string}
      data-sticky={global.header_sticky === false ? undefined : ''}
      data-transparent={global.header_transparent ? '' : undefined}
    >
      <div className="bar">
        <button className="icon-button menu-open" popoverTarget="menu" aria-label="Abrir menu">
          <MenuIcon />
        </button>

        <Link href="/" className="logo" style={{ '--chars': store.name.length, '--advance': fontAdvance(global.font_display) } as CSSProperties}>
          {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="280px" loading="eager" /> : store.name}
        </Link>

        <nav id="menu" popover="auto" className="menu" aria-label="Menu">
          <div className="menu-head">
            <p className="menu-title">Menu</p>
            <button className="icon-button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Fechar menu">
              <CloseIcon />
            </button>
          </div>
          <ul className="menu-list">
            {store.categories.map((category) => (
              <li key={category.id}>
                <Link href={`/categoria/${category.slug}`}>{category.name}</Link>
                {category.children?.data.length ? (
                  <ul className="menu-sub">
                    {category.children.data.map((child) => (
                      <li key={child.id}>
                        <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
            {promotions.map((promotion) => (
              <li key={promotion.slug}>
                <Link href={`/promocao/${promotion.slug}`} className="menu-hot">
                  {promotion.name}
                </Link>
              </li>
            ))}
            {links.map((link, index) => (
              <li key={index}>
                <Link href={toRoute(link.link || '/', store.base_url)} className={link.highlight ? 'menu-hot' : undefined}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="tools">
          <SearchBox
            endpoint={model.searchUrl}
            storeId={store.id}
            complete={settings.search_complete !== false}
            popular={settings.search_popular !== false}
            terms={lines(settings.search_terms)}
            labels={{ ...(settings.search_placeholder && { placeholder: settings.search_placeholder }), ...(settings.search_title && { top: settings.search_title }) }}
          />
          <CartButton labels={CART_LABELS} />
        </div>
      </div>
    </header>
  )
}
