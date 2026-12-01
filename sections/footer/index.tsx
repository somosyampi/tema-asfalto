import { Payments } from '@yampi/store-components/payments'
import { RichText } from '@yampi/store-components/rich-text'
import { whatsappUrl } from '@yampi/store-components/topbar'
import type { CSSProperties } from 'react'
import { fontAdvance, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

const NETWORKS: [string, string][] = [
  ['instagram', 'Instagram'],
  ['tiktok', 'TikTok'],
  ['youtube', 'YouTube'],
  ['facebook', 'Facebook'],
  ['twitter', 'X'],
  ['pinterest', 'Pinterest'],
]

const cnpj = (digits: string) => digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')

export default function Footer({ settings, store, model }: Props) {
  const { company } = store
  const layout = String(model.settings.footer_layout ?? 'wordmark')
  const profiles = NETWORKS.flatMap(([network, label]) => (settings[network] && company.social[`${network}_url`] ? [{ label, url: company.social[`${network}_url`] as string }] : []))
  const contact = { whatsapp: settings.whatsapp ? company.whatsapp : null, phone: settings.phone ? company.phone : null, email: settings.email ? company.email : null }
  const legal = [company.razao_social, company.cnpj && `CNPJ ${cnpj(company.cnpj)}`, company.address?.full_address].filter(Boolean).join(' · ')
  const mark = settings.wordmark_text || store.name
  const about = settings.text?.length ? <RichText value={settings.text} /> : store.description ? <p>{store.description}</p> : null
  const payments = settings.payments && store.payments.length > 0 && <Payments payments={store.payments} />
  const contacts = [
    contact.whatsapp && (
      <li key="whatsapp">
        <a href={whatsappUrl(contact.whatsapp)} target="_blank" rel="noopener nofollow">
          WhatsApp {contact.whatsapp.formated_number}
        </a>
      </li>
    ),
    contact.phone && (
      <li key="phone">
        <a href={`tel:+55${contact.phone.number.replace(/\D/g, '')}`}>{contact.phone.formated_number}</a>
      </li>
    ),
    contact.email && (
      <li key="email">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </li>
    ),
  ].filter(Boolean)
  const pages = store.pages.map((page) => (
    <li key={page.slug}>
      <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
    </li>
  ))
  const social = profiles.length > 0 && (
    <ul className="footer-social" aria-label="Redes sociais">
      {profiles.map((profile) => (
        <li key={profile.label}>
          <a href={profile.url} target="_blank" rel="noopener">
            {profile.label}
          </a>
        </li>
      ))}
    </ul>
  )
  const bottom = (
    <div className="footer-legal">
      {legal && <p>{legal}</p>}
      <p>
        Vitrine construída com as{' '}
        <a href="https://docs.yampi.com.br" rel="noopener">
          APIs públicas da Yampi
        </a>
        .
      </p>
    </div>
  )

  if (layout === 'minimal')
    return (
      <footer className="footer" data-layout="minimal">
        <p className="footer-name">{store.name}</p>
        {social}
        {(pages.length > 0 || contacts.length > 0) && (
          <nav aria-label="Atendimento">
            <ul className="footer-links">
              {pages}
              {contacts}
            </ul>
          </nav>
        )}
        {payments}
        {bottom}
      </footer>
    )

  return (
    <footer className="footer" data-layout={layout}>
      <div className="footer-grid">
        <div className="footer-brand">
          {layout === 'columns' && <p className="footer-name">{store.name}</p>}
          {about}
          {social}
        </div>

        <nav aria-label="Categorias no rodapé">
          <h2>Categorias</h2>
          <ul>
            {store.categories.map((category) => (
              <li key={category.id}>
                <Link href={`/categoria/${category.slug}`}>{category.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {pages.length > 0 && (
          <nav aria-label="Atendimento">
            <h2>Atendimento</h2>
            <ul>{pages}</ul>
          </nav>
        )}

        {contacts.length > 0 && (
          <div>
            <h2>Fale com a loja</h2>
            <ul>{contacts}</ul>
          </div>
        )}

        {payments && (
          <div>
            <h2>Pagamento</h2>
            {payments}
          </div>
        )}
      </div>

      {bottom}
      {layout === 'wordmark' && (
        <p className="wordmark" aria-hidden="true" style={{ '--chars': Math.max(4, mark.length), '--advance': fontAdvance(model.settings.font_display) } as CSSProperties}>
          {mark}
        </p>
      )}
    </footer>
  )
}
