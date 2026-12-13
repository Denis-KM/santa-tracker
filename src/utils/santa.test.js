import { describe, it, expect } from 'vitest'
import { normalizeLng, interpolate } from './geo'
import { buildTimeline, getSantaState, buildTrail, getTrackerYear } from './santa'

const timeline = buildTimeline(2026)

describe('geo', () => {
  it('wraps longitude', () => {
    expect(normalizeLng(190)).toBe(-170)
    expect(normalizeLng(-185)).toBe(175)
  })

  it('crosses the date line the short way', () => {
    const mid = interpolate({ lat: 0, lng: 170 }, { lat: 0, lng: -170 }, 0.5)
    expect(Math.abs(mid.lng)).toBeCloseTo(180)
  })
})

describe('timeline', () => {
  it('is sorted by arrival time', () => {
    for (let i = 1; i < timeline.length; i++) {
      expect(timeline[i].arrival).toBeGreaterThanOrEqual(timeline[i - 1].arrival)
    }
  })

  it('visits Warsaw at 23:30 UTC on Dec 23', () => {
    const warsaw = timeline.find((s) => s.id === 'warsaw')
    expect(warsaw.arrival).toBe(Date.UTC(2026, 11, 23, 23, 30))
  })
})

describe('Santa state', () => {
  it('waits before takeoff', () => {
    expect(getSantaState(timeline, Date.UTC(2026, 11, 13)).status).toBe('waiting')
  })

  it('flies between stops', () => {
    const state = getSantaState(timeline, Date.UTC(2026, 11, 23, 23, 40))
    expect(state.status).toBe('flying')
    expect(state.prev.id).toBe('warsaw')
    expect(state.next.id).toBe('rome')
  })

  it('finishes after the last stop', () => {
    expect(getSantaState(timeline, Date.UTC(2026, 11, 25)).status).toBe('finished')
  })

  it('draws no trail before takeoff', () => {
    expect(buildTrail(timeline, Date.UTC(2026, 11, 13))).toEqual([])
  })

  it('splits the trail at the date line', () => {
    const parts = buildTrail(timeline, Date.UTC(2026, 11, 24, 12))
    expect(parts.length).toBeGreaterThan(1)
  })
})

describe('tracker year', () => {
  it('switches to next year after Dec 26', () => {
    expect(getTrackerYear(new Date(2026, 11, 13))).toBe(2026)
    expect(getTrackerYear(new Date(2026, 11, 28))).toBe(2027)
  })
})
