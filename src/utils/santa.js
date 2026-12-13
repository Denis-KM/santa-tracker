import { route } from '../data/route'
import { interpolate, distanceKm } from './geo'

// Santa flies on Dec 24. After Dec 26 we show next year's flight.
export function getTrackerYear(now = new Date()) {
  const isAfterChristmas = now.getMonth() === 11 && now.getDate() > 26
  return now.getFullYear() + (isAfterChristmas ? 1 : 0)
}

// Converts the local times from the route data to UTC timestamps (ms).
export function buildTimeline(year, stops = route) {
  return stops
    .map((stop) => {
      const [h, m] = stop.time.split(':').map(Number)
      const day = 24 + (stop.dayOffset ?? 0)
      const localAsUtc = Date.UTC(year, 11, day, h, m)
      return { ...stop, arrival: localAsUtc - stop.utcOffset * 3600 * 1000 }
    })
    .sort((a, b) => a.arrival - b.arrival)
}

// Everything the UI needs to know about Santa at a given moment.
export function getSantaState(timeline, time) {
  const first = timeline[0]
  const last = timeline[timeline.length - 1]

  if (time <= first.arrival) {
    return { status: 'waiting', position: first, prev: null, next: first, visited: [], progress: 0 }
  }
  if (time >= last.arrival) {
    return { status: 'finished', position: last, prev: last, next: null, visited: timeline, progress: 1 }
  }

  const nextIndex = timeline.findIndex((s) => s.arrival > time)
  const prev = timeline[nextIndex - 1]
  const next = timeline[nextIndex]
  const t = (time - prev.arrival) / (next.arrival - prev.arrival)

  return {
    status: 'flying',
    position: interpolate(prev, next, t),
    prev,
    next,
    visited: timeline.slice(0, nextIndex),
    progress: (time - first.arrival) / (last.arrival - first.arrival),
    speedKmh: Math.round(distanceKm(prev, next) / ((next.arrival - prev.arrival) / 3600000)),
  }
}

// Builds the line Santa has flown so far. The line is split into several
// parts whenever it crosses the date line, otherwise Leaflet would draw
// a long horizontal stripe across the whole map.
export function buildTrail(timeline, time, stepsPerLeg = 24) {
  const state = getSantaState(timeline, time)
  if (state.status === 'waiting') return []

  const points = []
  for (let i = 0; i < state.visited.length - 1; i++) {
    for (let s = 0; s < stepsPerLeg; s++) {
      points.push(interpolate(state.visited[i], state.visited[i + 1], s / stepsPerLeg))
    }
  }
  if (state.visited.length > 0) points.push(state.visited[state.visited.length - 1])
  if (state.status === 'flying') {
    const leg = Math.max(2, Math.ceil(stepsPerLeg * (state.progress >= 0 ? 1 : 0)))
    const t = (time - state.prev.arrival) / (state.next.arrival - state.prev.arrival)
    for (let s = 1; s <= leg; s++) {
      if (s / leg > t) break
      points.push(interpolate(state.prev, state.next, s / leg))
    }
    points.push(state.position)
  }

  const parts = [[]]
  points.forEach((p, i) => {
    if (i > 0 && Math.abs(p.lng - points[i - 1].lng) > 180) parts.push([])
    parts[parts.length - 1].push([p.lat, p.lng])
  })
  return parts
}
