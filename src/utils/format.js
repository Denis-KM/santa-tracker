const timeFormatter = new Intl.DateTimeFormat('pl-PL', {
  timeZone: 'Europe/Warsaw',
  hour: '2-digit',
  minute: '2-digit',
})

const dateTimeFormatter = new Intl.DateTimeFormat('pl-PL', {
  timeZone: 'Europe/Warsaw',
  day: 'numeric',
  month: 'long',
  hour: '2-digit',
  minute: '2-digit',
})

export const formatTime = (ms) => timeFormatter.format(ms)
export const formatDateTime = (ms) => dateTimeFormatter.format(ms)

// 93784000 ms -> "1 d 02 h 03 min 04 s"
export function formatCountdown(ms) {
  const total = Math.max(0, Math.floor(ms / 1000))
  const d = Math.floor(total / 86400)
  const h = Math.floor((total % 86400) / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  const pad = (n) => String(n).padStart(2, '0')
  return `${d > 0 ? `${d} d ` : ''}${pad(h)} h ${pad(m)} min ${pad(s)} s`
}
