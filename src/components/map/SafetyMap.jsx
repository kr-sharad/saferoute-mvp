import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import HeatmapCircles from './HeatmapCircles';
import { DEFAULT_CENTER } from '../../utils/demoData';

// Leaflet default icon paths (Vite-friendly CDN)
const LEAFLET_ICON = 'https://unpkg.com/leaflet@1.9.4/dist/images';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: `${LEAFLET_ICON}/marker-icon.png`,
  iconRetinaUrl: `${LEAFLET_ICON}/marker-icon-2x.png`,
  shadowUrl: `${LEAFLET_ICON}/marker-shadow.png`,
});

const userIcon = new L.Icon({
  iconUrl: `${LEAFLET_ICON}/marker-icon.png`,
  iconRetinaUrl: `${LEAFLET_ICON}/marker-icon-2x.png`,
  shadowUrl: `${LEAFLET_ICON}/marker-shadow.png`,
  iconSize: [28, 42],
  iconAnchor: [14, 42],
});

function RecenterMap({ lat, lng }) {
  const map = useMap();
  useEffect(() => {
    if (lat && lng) map.setView([lat, lng], map.getZoom());
  }, [lat, lng, map]);
  return null;
}

export default function SafetyMap({
  lat,
  lng,
  zones,
  className = 'h-full w-full',
  zoom = 14,
}) {
  const centerLat = lat ?? DEFAULT_CENTER.lat;
  const centerLng = lng ?? DEFAULT_CENTER.lng;

  return (
    <div className={`relative overflow-hidden rounded-2xl ${className}`}>
      <MapContainer
        center={[centerLat, centerLng]}
        zoom={zoom}
        scrollWheelZoom
        className="h-full w-full z-0"
        style={{ minHeight: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <RecenterMap lat={centerLat} lng={centerLng} />
        <HeatmapCircles zones={zones} />
        <Marker position={[centerLat, centerLng]} icon={userIcon}>
          <Popup>You are here</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
