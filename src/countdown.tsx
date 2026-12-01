'use client'

import { useEffect, useState } from 'react'
import { split, UNITS } from './time'

// Sem `window`, no servidor: o HTML vai para o cache, então a conta do tempo que falta só acontece no navegador.
const clock = () => (typeof window === 'undefined' ? null : Date.now())

export function Countdown({ at, live }: { at: number; live: string }) {
  const [now, setNow] = useState(clock)
  const left = now === null ? null : Math.max(0, at - now)
  const done = left === 0

  useEffect(() => {
    if (done) return
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [done])

  if (done) return <p className="countdown-live">{live}</p>
  const values = left === null ? null : split(left)

  return (
    <ol className="countdown" role="timer">
      {UNITS.map(([label], index) => (
        <li key={label}>
          <b>{values ? String(values[index]).padStart(2, '0') : '--'}</b>
          <span>{label}</span>
        </li>
      ))}
    </ol>
  )
}
