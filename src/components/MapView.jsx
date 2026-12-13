import { useMemo } from 'react'
import L from 'leaflet'
import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Polyline, CircleMarker, Popup, useMap } from 'react-leaflet'
import { buildTrail } from '../utils/santa'
import { formatDateTime } from '../utils/format'

const santaIcon = L.divIcon({
  html: '<div class="santa-marker" aria-label="Święty Mikołaj">🎅</div>',
  className: '',
  iconSize: [44, 44],
  iconAnchor: [22, 22],
})

// Keeps the map centered on Santa while "follow" is turned on.
function FollowSanta({ position, enabled }) {
  const map = useMap()
  useEffect(() => {
    if (enabled) map.panTo([position.lat, position.lng], { animate: true })
  }, [map, enabled, position.lat, position.lng])
  return null
}

export default function MapView({ timeline, time, state, follow }) {
  // The whole route as a faint dashed line - computed only once.
  const fullRoute = useMemo(
    () => buildTrail(timeline, timeline[timeline.length - 1].arrival + 1),
    [timeline],
  )
  const trail = buildTrail(timeline, time)

  return (
    <MapContainer
      center={[35, 10]}
      zoom={2}
      minZoom={2}
      worldCopyJump
      className="santa-map"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />

      <Polyline positions={fullRoute} pathOptions={{ color: '#9fb3cc', weight: 1.5, dashArray: '4 6', opacity: 0.5 }} />
      <Polyline positions={trail} pathOptions={{ color: '#e8b64c', weight: 3 }} />

      {timeline.map((stop) => {
        const visited = stop.arrival <= time
        return (
          <CircleMarker
            key={stop.id}
            center={[stop.lat, stop.lng]}
            radius={visited ? 5 : 4}
            pathOptions={{
              color: visited ? '#e8b64c' : '#9fb3cc',
              fillColor: visited ? '#e8b64c' : '#16263d',
              fillOpacity: 1,
              weight: 2,
            }}
          >
            <Popup>
              <strong>{stop.name}</strong>
              <br />
              {stop.country}
              <br />
              {visited ? 'Odwiedzone' : 'Wizyta'}: {formatDateTime(stop.arrival)}
            </Popup>
          </CircleMarker>
        )
      })}

      <FollowSanta position={state.position} enabled={follow} />
      <Marker position={[state.position.lat, state.position.lng]} icon={santaIcon} zIndexOffset={1000} />
    </MapContainer>
  )
}
