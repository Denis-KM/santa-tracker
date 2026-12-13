import { useMemo, useState } from 'react'
import Header from './components/Header'
import MapView from './components/MapView'
import StatusPanel from './components/StatusPanel'
import StopList from './components/StopList'
import TimeControls from './components/TimeControls'
import { useSimulatedTime } from './hooks/useSimulatedTime'
import { buildTimeline, getSantaState, getTrackerYear } from './utils/santa'

const HOUR = 3600 * 1000

export default function App() {
  const timeline = useMemo(() => buildTimeline(getTrackerYear()), [])
  const clock = useSimulatedTime()
  const [follow, setFollow] = useState(false)

  const state = getSantaState(timeline, clock.time)
  // Starting the replay long before takeoff would take ages, so jump to the start.
  const handleTogglePlay = () => {
    if (!clock.isPlaying && state.status === 'waiting') clock.seek(timeline[0].arrival - 5 * 60 * 1000)
    clock.togglePlay()
  }

  const sliderMin = timeline[0].arrival - HOUR
  const sliderMax = timeline[timeline.length - 1].arrival + HOUR

  return (
    <div className="container-xl pb-4">
      <Header status={state.status} isLive={clock.isLive} />

      <div className="row g-3">
        <div className="col-lg-8">
          <div className="map-wrap">
            <MapView timeline={timeline} time={clock.time} state={state} follow={follow} />
            <div className="form-check form-switch follow-toggle">
              <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                id="follow"
                checked={follow}
                onChange={(e) => setFollow(e.target.checked)}
              />
              <label className="form-check-label" htmlFor="follow">Śledź Mikołaja</label>
            </div>
          </div>
        </div>

        <div className="col-lg-4 d-flex flex-column gap-3">
          <StatusPanel state={state} time={clock.time} />
          <TimeControls
            time={clock.time}
            min={sliderMin}
            max={sliderMax}
            isLive={clock.isLive}
            isPlaying={clock.isPlaying}
            speed={clock.speed}
            onSeek={clock.seek}
            onGoLive={clock.goLive}
            onTogglePlay={handleTogglePlay}
            onSpeedChange={clock.setSpeed}
          />
          <StopList timeline={timeline} time={clock.time} nextId={state.next?.id} />
        </div>
      </div>
    </div>
  )
}
