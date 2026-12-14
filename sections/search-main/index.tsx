import { Popular } from '@useyampi/store-components/popular'
import { ListingView } from '../../src/listing'
import type { Props } from '../../src/shared'

export default function SearchMain({ settings, store, model }: Props) {
  const term = model.page === 'listing' ? (model.listing.extra?.q ?? '') : ''
  // Com uma função, o termo entra como está: numa string, o replaceAll leria "$&" e "$'" do termo como padrões.
  const fill = (text: string | null) => (text ?? '').replaceAll('{busca}', () => term)
  const terms = model.page === 'search-empty' ? model.popular : model.page === 'listing' ? model.listing.popular : undefined
  const popular = settings.show_popular && <Popular title={settings.popular_title} terms={terms ?? []} />

  if (model.page === 'search-empty')
    return (
      <div className="listing">
        <header className="listing-head">
          <h1>Busca</h1>
        </header>
        <p className="empty">{settings.short_text}</p>
        {popular}
      </div>
    )
  if (model.page !== 'listing') return null

  return (
    <ListingView
      store={store}
      listing={{ ...model.listing, title: fill(settings.title) || model.listing.title }}
      settings={settings}
      global={model.settings}
      empty={fill(settings.empty_text)}
      after={popular}
    />
  )
}
