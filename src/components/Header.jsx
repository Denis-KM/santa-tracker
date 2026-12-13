const STATUS = {
  waiting: { label: 'Czeka na start', className: 'bg-secondary' },
  flying: { label: 'W drodze', className: 'bg-success' },
  finished: { label: 'Misja zakończona', className: 'bg-danger' },
}

export default function Header({ status, isLive }) {
  const badge = STATUS[status]
  return (
    <header className="d-flex flex-wrap align-items-center justify-content-between gap-2 py-3">
      <div>
        <h1 className="h2 m-0 fw-bold">Tracker Świętego Mikołaja</h1>
        <p className="m-0 text-muted-soft">Zobacz, gdzie Mikołaj dostarcza dziś prezenty.</p>
      </div>
      <div className="d-flex gap-2">
        <span className={`badge ${badge.className} fs-6`}>{badge.label}</span>
        <span className={`badge fs-6 ${isLive ? 'bg-danger' : 'bg-warning text-dark'}`}>
          {isLive ? 'Na żywo' : 'Symulacja'}
        </span>
      </div>
    </header>
  )
}
