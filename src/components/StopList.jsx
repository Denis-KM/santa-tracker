import { formatTime } from '../utils/format'

export default function StopList({ timeline, time, nextId }) {
  const visitedCount = timeline.filter((s) => s.arrival <= time).length

  return (
    <section className="panel p-3 d-flex flex-column stop-list-wrap">
      <h2 className="h5">Odwiedzone miejsca ({visitedCount}/{timeline.length})</h2>
      <ol className="list-unstyled stop-list m-0">
        {timeline.map((stop) => {
          const visited = stop.arrival <= time
          const isNext = stop.id === nextId
          return (
            <li
              key={stop.id}
              className={`stop-item ${visited ? 'is-visited' : ''} ${isNext ? 'is-next' : ''}`}
            >
              <span className="stop-dot" aria-hidden="true" />
              <span className="flex-grow-1">
                {stop.name}
                <small className="d-block text-muted-soft">{stop.country}</small>
              </span>
              <span className="small text-muted-soft">{formatTime(stop.arrival)}</span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
