import type { Banner } from '@useyampi/store-components/lib/home'
import { Art, exampleBanner, frame, Linked, type Props } from '../../src/shared'

export default function Banners({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1), exampleBanner(-2)]
  if (!banners.length) return null

  return (
    <section
      {...frame(settings, 'banners')}
      data-count={banners.length}
      data-mosaic={(settings.mosaic && banners.length === 3) || undefined}
      data-flip={settings.flip || undefined}
      data-gap={settings.gap}
      data-full={settings.full || undefined}
    >
      {banners.map((banner) => (
        <Linked key={banner.id} banner={banner} storeUrl={store.base_url} className="banner">
          <Art banner={banner} sizes={banners.length === 1 ? '100vw' : '(min-width: 700px) 50vw, 100vw'} />
        </Linked>
      ))}
    </section>
  )
}
