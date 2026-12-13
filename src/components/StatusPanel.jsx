import { formatCountdown, formatTime } from '../utils/format'

export default function StatusPanel({ state, time }) {
  const percent = Math.round(state.progress * 100)

  return (
    <section className="panel p-3" aria-live="polite">
      {state.status === 'waiting' && (
        <>
          <h2 className="h5">Mikołaj jeszcze odpoczywa</h2>
          <p className="text-muted-soft mb-1">Start z Bieguna Północnego za:</p>
          <p className="countdown">{formatCountdown(state.next.arrival - time)}</p>
        </>
      )}

      {state.status === 'flying' && (
        <>
          <h2 className="h5">Mikołaj jest w drodze</h2>
          <p className="mb-1">
            {state.prev.name} <span className="text-muted-soft">→</span> <strong>{state.next.name}</strong>
          </p>
          <p className="text-muted-soft mb-1">
            Będzie tam o {formatTime(state.next.arrival)} (czasu polskiego), czyli za:
          </p>
          <p className="countdown">{formatCountdown(state.next.arrival - time)}</p>
          <p className="text-muted-soft small mb-0">
            Prędkość sań: ok. {state.speedKmh.toLocaleString('pl-PL')} km/h
          </p>
        </>
      )}

      {state.status === 'finished' && (
        <>
          <h2 className="h5">Misja zakończona!</h2>
          <p className="mb-0">Mikołaj wrócił na Biegun Północny. Wesołych Świąt!</p>
        </>
      )}

      <div className="mt-3">
        <div className="d-flex justify-content-between small text-muted-soft mb-1">
          <span>Postęp podróży</span>
          <span>{percent}%</span>
        </div>
        <div className="progress" role="progressbar" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100" aria-label="Postęp podróży">
          <div className="progress-bar bg-warning" style={{ width: `${percent}%` }} />
        </div>
      </div>
    </section>
  )
}
