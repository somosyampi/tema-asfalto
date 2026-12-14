import type { Banner } from '@useyampi/store-components/lib/home'
import { toRoute } from '@useyampi/store-components/lib/routes'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import Image, { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })

export function Hint({ children }: { children: ReactNode }) {
  return <p className="hint">{children}</p>
}

// A largura média de uma letra maiúscula, em em, de cada fonte de títulos: o nome da loja cabe na linha sem vazar.
export const fontAdvance = (font: unknown) => (/Unbounded/.test(String(font)) ? 0.92 : /Anton|Impact/.test(String(font)) ? 0.45 : 0.68)

export const lines = (text: string | null) => (text ?? '').split('\n').map((line) => line.trim()).filter(Boolean)
export const pad = (number: number) => String(number).padStart(2, '0')

export type Action = { label: string; href: string }
export const action = (label: string | null, link: string | null, storeUrl: string): Action | null => (label ? { label, href: toRoute(link || '/', storeUrl) } : null)

export function frame(settings: Settings, className: string) {
  const custom = settings.tone === 'custom'
  return {
    className,
    'data-tone': settings.tone && settings.tone !== 'default' ? settings.tone : undefined,
    'data-space': settings.spacing && settings.spacing !== 'normal' ? settings.spacing : undefined,
    style: (custom ? { '--tone-bg': settings.background_color ?? undefined, '--tone-ink': settings.text_color ?? undefined } : undefined) as CSSProperties | undefined,
  }
}

export function Head({ eyebrow, title, link, align }: { eyebrow?: string | null; title?: string | null; link?: Action | null; align?: string }) {
  if (!eyebrow && !title && !link) return null

  return (
    <header className="head" data-align={align === 'center' ? 'center' : undefined}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && <h2>{title}</h2>}
      </div>
      {link && (
        <Link href={link.href} className="head-link">
          {link.label}
        </Link>
      )}
    </header>
  )
}

export function Buttons({ primary, secondary }: { primary?: Action | null; secondary?: Action | null }) {
  if (!primary && !secondary) return null

  return (
    <p className="buttons">
      {primary && (
        <Link href={primary.href} className="button">
          {primary.label}
        </Link>
      )}
      {secondary && (
        <Link href={secondary.href} className="button button-alt">
          {secondary.label}
        </Link>
      )}
    </p>
  )
}

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 640 }

const size = (banner: Banner, art: 'desktop' | 'mobile' = 'desktop', fallback = PORTRAIT) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

export function Art({ banner, sizes, priority = false, className }: { banner: Banner; sizes: string; priority?: boolean; className?: string }) {
  const common = { alt: banner.name, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...size(banner, 'desktop', WIDE) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...size(banner, 'mobile') }).props

  return (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )
}

export function Linked({ banner, storeUrl, children, className, label }: { banner: Banner; storeUrl: string; children: ReactNode; className?: string; label?: string }) {
  return banner.link ? (
    <Link href={toRoute(banner.link, storeUrl)} className={className} aria-label={banner.name ? undefined : label}>
      {children}
    </Link>
  ) : (
    <div className={className}>{children}</div>
  )
}

export function Photo({ banner, sizes, priority = false }: { banner: Banner; sizes: string; priority?: boolean }) {
  return <Image src={banner.image_url} alt={banner.name} {...size(banner)} sizes={sizes} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
}
