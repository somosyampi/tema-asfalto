import { Payments } from '@yampi/store-components/payments'
import { RichText } from '@yampi/store-components/rich-text'
import { whatsappUrl } from '@yampi/store-components/topbar'
import type { CSSProperties } from 'react'
import type { Props } from '../../src/shared'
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

// A largura média de uma letra maiúscula, em em, de cada fonte de títulos: o nome gigante ocupa a linha sem vazar.
const advance = (font: unknown) => (/Unbounded/.test(String(font)) ? 0.92 : /Anton|Impact/.test(String(font)) ? 0.45 : 0.68)

export default function Footer({ settings, store, model }: Props) {
  const { company } = store
  const profiles = NETWORKS.flatMap(([network, label]) => (settings[network] && company.social[`${network}_url`] ? [{ label, url: company.social[`${network}_url`] as string }] : []))
  const contact = { whatsapp: settings.whatsapp ? company.whatsapp : null, phone: settings.phone ? company.phone : null, email: settings.email ? company.email : null }
  const legal = [company.razao_social, company.cnpj && `CNPJ ${cnpj(company.cnpj)}`, company.address?.full_address].filter(Boolean).join(' · ')
  const mark = settings.wordmark_text || store.name
  const about = settings.text?.length ? <RichText value={settings.text} /> : store.description ? <p>{store.description}</p> : null

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          {!settings.wordmark && <p className="footer-name">{store.name}</p>}
          {about}
          {profiles.length > 0 && (
            <ul className="footer-social" aria-label="Redes sociais">
              {profiles.map((profile) => (
                <li key={profile.label}>
                  <a href={profile.url} target="_blank" rel="noopener">
                    {profile.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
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

        {store.pages.length > 0 && (
          <nav aria-label="Atendimento">
            <h2>Atendimento</h2>
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {(contact.whatsapp || contact.phone || contact.email) && (
          <div>
            <h2>Fale com a loja</h2>
            <ul>
              {contact.whatsapp && (
                <li>
                  <a href={whatsappUrl(contact.whatsapp)} target="_blank" rel="noopener nofollow">
                    WhatsApp {contact.whatsapp.formated_number}
                  </a>
                </li>
              )}
              {contact.phone && (
                <li>
                  <a href={`tel:+55${contact.phone.number.replace(/\D/g, '')}`}>{contact.phone.formated_number}</a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
              )}
            </ul>
          </div>
        )}

        {settings.payments && store.payments.length > 0 && (
          <div>
            <h2>Pagamento</h2>
            <Payments payments={store.payments} />
          </div>
        )}
      </div>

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
      {settings.wordmark && (
        <p className="wordmark" aria-hidden="true" style={{ '--chars': Math.max(4, mark.length), '--advance': advance(model.settings.font_display) } as CSSProperties}>
          {mark}
        </p>
      )}
    </footer>
  )
}
