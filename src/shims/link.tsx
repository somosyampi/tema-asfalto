import type { AnchorHTMLAttributes } from 'react'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string | URL; prefetch?: boolean | null; replace?: boolean; scroll?: boolean }

// ponytail: o pacote ainda escreve os endereços no formato /produto/…, /colecao/…; aqui viram os da loja (/…/p, /…/l), até
// o pacote receber as rotas do núcleo.
const RULES: [RegExp, string][] = [
  [/^\/produto\/([^/?#]+)/, '/$1/p'],
  [/^\/colecao\/([^/?#]+)/, '/$1/l'],
  [/^\/promocao\//, '/promocoes/'],
  [/^\/categoria\//, '/'],
]

// Só a primeira regra que casa: um produto chamado "colecao" viraria /colecao/p e, de novo, /p/l.
const route = (href: string) => {
  const rule = RULES.find(([pattern]) => pattern.test(href))
  return rule ? href.replace(...rule) : href
}

export default function Link({ href, prefetch, replace, scroll, ...rest }: Props) {
  return <a href={route(String(href))} {...rest} />
}
