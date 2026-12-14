import { Crumbs } from '@useyampi/store-components/crumbs'
import { Prose } from '@useyampi/store-components/prose'
import type { Props } from '../../src/shared'

export default function PageContent({ model }: Props) {
  if (model.page !== 'content') return null

  return (
    <article className="article">
      <Crumbs trail={[]} current={model.content.name} siteUrl={model.siteUrl} />
      <h1>{model.content.name}</h1>
      <Prose html={model.content.html} level={2} />
    </article>
  )
}
