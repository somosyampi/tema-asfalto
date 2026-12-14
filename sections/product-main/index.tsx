import { Accordion } from '@useyampi/store-components/accordion'
import { Crumbs } from '@useyampi/store-components/crumbs'
import { CloseIcon } from '@useyampi/store-components/icons'
import { JsonLd } from '@useyampi/store-components/json-ld'
import { KitOffer } from '@useyampi/store-components/kit'
import { plain } from '@useyampi/store-components/lib/format'
import { toRoute } from '@useyampi/store-components/lib/routes'
import { productSchema } from '@useyampi/store-components/lib/schema'
import { ProductView } from '@useyampi/store-components/product-view'
import { Prose } from '@useyampi/store-components/prose'
import { Specs } from '@useyampi/store-components/specs'
import { SpendTiers } from '@useyampi/store-components/spend-tiers'
import { Video } from '@useyampi/store-components/video'
import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { lines, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export const PHOTO_SIZES = '(min-width: 900px) 50vw, 100vw'
export const THUMB = { width: 72, height: 90 }
export const KIT_LABELS = { add: 'Adicionar kit à sacola' }

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

type Panel = { id: string; title: string; open?: boolean; content: ReactNode }

// Abas de rádio, sem JavaScript: cada rádio marcado mostra o painel de mesma posição.
function InfoTabs({ panels }: { panels: Panel[] }) {
  const first = panels[0].open === false ? 1 : 0

  return (
    <div className="info-tabs">
      {panels.map((panel, index) => (
        <Fragment key={panel.id}>
          <input type="radio" name="informacoes" id={`info-${panel.id}`} defaultChecked={index === first} />
          <label htmlFor={`info-${panel.id}`}>{panel.title}</label>
        </Fragment>
      ))}
      {panels.map((panel) => (
        <section key={panel.id} className="info-panel" aria-label={panel.title}>
          {panel.content}
        </section>
      ))}
    </div>
  )
}

// No computador, todas as fotos de uma vez; cada uma amplia num popover. A primeira tem os mesmos `sizes` da foto da
// ProductView, então o navegador baixa uma vez só a imagem que as duas mostram.
function PhotoGrid({ name, images }: { name: string; images: { url: string }[] }) {
  return (
    <ul className="photo-grid" aria-label={`Fotos de ${name}`}>
      {images.map((image, index) => (
        <li key={image.url}>
          <button popoverTarget={`foto-${index}`} aria-label={`Ampliar a foto ${index + 1} de ${images.length}`}>
            <Image src={image.url} alt={index ? '' : name} fill sizes={index ? '(min-width: 900px) 25vw, 100vw' : PHOTO_SIZES} loading={index ? 'lazy' : 'eager'} />
          </button>
          <div id={`foto-${index}`} popover="auto" className="photo-zoom">
            <Image src={image.url} alt={name} fill sizes="100vw" loading="lazy" />
            <button className="icon-button" popoverTarget={`foto-${index}`} popoverTargetAction="hide" aria-label="Fechar a foto">
              <CloseIcon />
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const perks = lines(settings.perks)
  // A grade mostra as fotos do produto; quando uma variação tem fotos próprias, vale a galeria da ProductView, que as troca.
  const chosen = String(model.settings.product_gallery ?? 'side')
  const gallery = chosen === 'grid' && product.skus.some((sku) => sku.images.data.length > 0) ? 'side' : chosen
  const chips = settings.info_layout !== 'panels' && settings.show_specifications ? product.specifications : null
  const panels: Panel[] = [
    ...(product.description ? [{ id: 'descricao', title: 'Descrição', open: settings.description_open, content: <Prose html={product.description} /> }] : []),
    ...(settings.show_specifications && product.specifications && !chips ? [{ id: 'detalhes', title: 'Detalhes', content: <Specs html={product.specifications} /> }] : []),
    ...(settings.show_shipping
      ? [
          {
            id: 'entrega',
            title: 'Entrega e trocas',
            content: (
              <div className="prose">
                <p>O frete e o prazo de entrega são calculados no checkout, a partir do seu CEP.</p>
                <ul>
                  {store.pages.map((page) => (
                    <li key={page.slug}>
                      <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ),
          },
        ]
      : []),
  ]
  const labels = {
    add: settings.add_label || 'Adicionar à sacola',
    lowStock_one: 'Últimas peças: resta {count}',
    lowStock_other: 'Últimas peças: restam {count}',
    ...(settings.tiers_title && { tiers: settings.tiers_title }),
    ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
    ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
  }

  return (
    <div className="product-page" data-gallery={gallery} data-tiers={settings.tiers_style} data-kits={settings.kits_style} style={{ '--name-length': product.name.length } as CSSProperties}>
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}
      {gallery === 'grid' && product.images.length > 0 && <PhotoGrid name={product.name} images={product.images} />}

      <ProductView
        name={product.name}
        brand={settings.show_brand ? product.brand : undefined}
        images={product.images}
        prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
        variations={product.variations}
        skus={product.skus}
        tiers={settings.show_tiers ? product.tiers : []}
        flags={product.flags}
        ratings={settings.show_ratings ? product.rated?.ratings : undefined}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={settings.show_cashback ? store.cashbacks : []}
        cashbackFormat={settings.cashback_format}
        cashbackThreshold={settings.cashback_threshold}
        cashbackFrom={settings.cashback_from}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={PHOTO_SIZES}
        thumb={THUMB}
        labels={labels}
      >
        {settings.size_link && (
          <Link href={toRoute(settings.size_link, store.base_url)} className="size-guide">
            {settings.size_label || 'Tabela de medidas'}
          </Link>
        )}
        {perks.length > 0 && (
          <ul className="product-perks">
            {perks.map((perk) => (
              <li key={perk}>{perk}</li>
            ))}
          </ul>
        )}
        {settings.show_spend && product.spend && <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />}
        {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={settings.kits_title ? { ...KIT_LABELS, eyebrow: settings.kits_title } : KIT_LABELS} />)}
        {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {chips && (
          <section className="spec-chips" aria-labelledby="detalhes">
            <h2 id="detalhes">Detalhes</h2>
            <Specs html={chips} />
          </section>
        )}
        {(settings.info_layout !== 'panels' || model.settings.product_info === 'tabs') && panels.length > 1 ? (
          <InfoTabs panels={panels} />
        ) : (
          panels.map((panel) => (
            <Accordion key={panel.id} title={panel.title} open={panel.open}>
              {panel.content}
            </Accordion>
          ))
        )}
      </ProductView>
    </div>
  )
}
