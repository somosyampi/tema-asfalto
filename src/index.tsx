import type { Model } from '@useyampi/storefront-core/model'
import { renderToReadableStream } from 'react-dom/server'
import fonts from '../styles/fonts.css'
import theme from '../styles/theme.css'
import { Page, PageSections } from './page'

// O CSS vai embutido em cada página, então sai sem comentários nem indentação.
const css = (fonts + theme).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '')

const FONTS: Record<string, string> = {
  Anton: '/_yampi/tema/fonts/anton-latin.23aab0b269.woff2',
  'Space Grotesk': '/_yampi/tema/fonts/space-grotesk-latin.a0d054c4af.woff2',
  Unbounded: '/_yampi/tema/fonts/unbounded-latin.d7f07f8a30.woff2',
}

// Só as fontes que a loja escolheu: pré-carregar uma que a página não usa gasta banda à toa.
const preload = (settings: Model['settings']) =>
  Object.entries(FONTS)
    .filter(([family]) => [settings.font_display, settings.font_text].some((value) => String(value ?? '').includes(`"${family}"`)))
    .map(([, url]) => `<${url}>; rel=preload; as=font; type="font/woff2"; crossorigin`)
    .join(', ')

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url)
    if (pathname === '/assets/theme.css') return new Response(css, { headers: { 'content-type': 'text/css; charset=utf-8' } })
    if ((pathname !== '/render' && pathname !== '/render-section') || request.method !== 'POST') return new Response(null, { status: 404 })

    const model = await request.json<Model>()
    if (pathname === '/render-section') return new Response(await renderToReadableStream(<PageSections model={model} />), { headers: { 'content-type': 'text/html; charset=utf-8' } })
    const headers = new Headers({ 'content-type': 'text/html; charset=utf-8' })
    const link = preload(model.settings)
    if (link) headers.set('link', link)
    return new Response(await renderToReadableStream(<Page model={model} />), { headers })
  },
} satisfies ExportedHandler
