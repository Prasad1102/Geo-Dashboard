import React, { useMemo, useRef, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import MapIcon from '@mui/icons-material/Map';

function CenterOnSelected({ selected, projects }) {
  const map = useMap()
  useEffect(() => {
    if (!selected) return
    const p = projects.find(x => x.id === selected)
    if (p) map.setView([p.latitude, p.longitude], 10, { animate: true })
  }, [selected, projects, map])
  return null
}

function makeIcon(color = '#1976d2') {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24'><path fill='${color}' d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z'/></svg>`
  return L.divIcon({ html: svg, className: '', iconSize: [28, 28], iconAnchor: [14, 28] })
}

export default function MapView({ projects, selectedProjectId, setSelectedProjectId }) {
  const defaultCenter = useMemo(() => [20.59, 78.96], [])

  const normalIcon = useMemo(() => makeIcon('#1976d2'), [])
  const selectedIcon = useMemo(() => makeIcon('#d32f2f'), [])

  return (
    <div style={{ height: '100%', width: '100%' }}>
      <MapContainer center={defaultCenter} zoom={5} style={{ height: '100%', width: '100%' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <CenterOnSelected selected={selectedProjectId} projects={projects} />
        {projects.map(p => (
          <Marker
            key={p.id}
            position={[p.latitude, p.longitude]}
            icon={p.id === selectedProjectId ? selectedIcon : normalIcon}
            eventHandlers={{ click: () => setSelectedProjectId(p.id) }}
          >
            <Popup>
              <div style={{ minWidth: 160 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <MapIcon fontSize="small" />
                  <strong>{p.projectName}</strong>
                </div>
                <div>{p.status} — {p.lastUpdated}</div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
