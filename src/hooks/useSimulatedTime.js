import { useCallback, useEffect, useState } from 'react'

const TICK_MS = 250

// Keeps the "current" time of the tracker. In live mode it follows the real
// clock; after the user moves the slider or presses play it becomes a
// simulation that can run faster than real time.
export function useSimulatedTime() {
  const [time, setTime] = useState(() => Date.now())
  const [isLive, setIsLive] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(600)

  useEffect(() => {
    if (!isLive && !isPlaying) return
    const id = setInterval(() => {
      setTime((t) => (isLive ? Date.now() : t + speed * TICK_MS))
    }, TICK_MS)
    return () => clearInterval(id)
  }, [isLive, isPlaying, speed])

  const seek = useCallback((value) => {
    setIsLive(false)
    setTime(value)
  }, [])

  const goLive = useCallback(() => {
    setIsLive(true)
    setIsPlaying(false)
    setTime(Date.now())
  }, [])

  const togglePlay = useCallback(() => {
    setIsLive(false)
    setIsPlaying((p) => !p)
  }, [])

  return { time, isLive, isPlaying, speed, setSpeed, seek, goLive, togglePlay }
}
