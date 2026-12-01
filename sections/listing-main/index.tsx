import { ListingView } from '../../src/listing'
import type { Props } from '../../src/shared'

export default function ListingMain({ settings, store, model }: Props) {
  if (model.page !== 'listing') return null
  return <ListingView store={store} listing={model.listing} settings={settings} global={model.settings} />
}
