const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const HOUR = 3_600_000
const two = (number: number) => String(number).padStart(2, '0')

// Aceita 20/12/2026 19:00 e 2026-12-20 19:00, no horário de Brasília (UTC−3 o ano todo desde 2019).
export function dropTime(text: string | null) {
  const value = (text ?? '').trim()
  const br = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2})(?:[:h](\d{2}))?h?)?$/i)
  const iso = value.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?$/)
  const parts = br ? [br[3], br[2], br[1], br[4], br[5]] : iso ? iso.slice(1, 6) : null
  if (!parts) return null
  const [year, month, day, hour, minute] = parts.map((part) => Number(part ?? 0))
  const local = new Date(Date.UTC(year, month - 1, day, hour, minute))
  if (local.getUTCDate() !== day || local.getUTCMonth() !== month - 1 || hour > 23 || minute > 59) return null
  return { at: local.getTime() + 3 * HOUR, label: `${WEEKDAYS[local.getUTCDay()]} ${two(day)}/${two(month)} · ${two(hour)}h${minute ? two(minute) : ''}` }
}

export const UNITS = [
  ['dias', 86_400_000],
  ['horas', HOUR],
  ['min', 60_000],
  ['seg', 1_000],
] as const

export const split = (left: number) => UNITS.map(([, size], index) => (index === 0 ? Math.floor(left / size) : Math.floor((left % UNITS[index - 1][1]) / size)))
