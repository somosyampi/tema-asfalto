import { Grid, cardOptions } from '../../src/card'
import { Head, Hint, type Props } from '../../src/shared'

export default function ProductRelated({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const { similars } = model.product
  if (!similars.length) return preview && <Hint>Este produto não tem produtos relacionados. A seção aparece nos que têm.</Hint>

  return (
    <section className="shelf">
      <Head eyebrow={settings.eyebrow} title={settings.title} />
      <Grid products={similars} options={cardOptions(model.settings, { sizes: `(min-width: 1100px) ${Math.round(90 / settings.columns)}vw, (min-width: 700px) 32vw, 48vw` })} columns={settings.columns} />
    </section>
  )
}
