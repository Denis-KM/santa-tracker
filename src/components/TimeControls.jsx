import { formatDateTime } from '../utils/format'

const SPEEDS = [
  { value: 60, label: '1 min/s' },
  { value: 600, label: '10 min/s' },
  { value: 3600, label: '1 h/s' },
]

export default function TimeControls({ time, min, max, isLive, isPlaying, speed, onSeek, onGoLive, onTogglePlay, onSpeedChange }) {
  return (
    <section className="panel p-3">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
        <h2 className="h5 m-0">Wehikuł czasu</h2>
        <span className="text-muted-soft small">{formatDateTime(time)} (czas polski)</span>
      </div>

      <input
        type="range"
        className="form-range"
        min={min}
        max={max}
        step={60000}
        value={Math.min(Math.max(time, min), max)}
        onChange={(e) => onSeek(Number(e.target.value))}
        aria-label="Wybierz moment podróży Mikołaja"
      />

      <div className="d-flex flex-wrap gap-2 mt-2">
        <button type="button" className={`btn btn-sm ${isLive ? 'btn-danger' : 'btn-outline-light'}`} onClick={onGoLive}>
          Wróć do teraz
        </button>
        <button type="button" className="btn btn-sm btn-warning" onClick={onTogglePlay}>
          {isPlaying ? 'Zatrzymaj' : 'Odtwórz podróż'}
        </button>
        <select
          className="form-select form-select-sm w-auto"
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          aria-label="Szybkość symulacji"
        >
          {SPEEDS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>
    </section>
  )
}
