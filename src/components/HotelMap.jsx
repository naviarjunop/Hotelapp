import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Leaflet's default pin images break with bundlers, so we set them ourselves
const hotelIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const userIcon = L.divIcon({ className: 'user-dot', iconSize: [16, 16] });

function FitView({ lat, lng, userLat, userLng }) {
  const map = useMap();

  useEffect(() => {
    if (userLat != null && userLng != null) {
      map.fitBounds(
        [
          [lat, lng],
          [userLat, userLng],
        ],
        { padding: [40, 40] }
      );
    } else {
      map.setView([lat, lng], 14);
    }
  }, [map, lat, lng, userLat, userLng]);

  return null;
}

function HotelMap({ lat, lng, title, user }) {
  return (
    <MapContainer center={[lat, lng]} zoom={14} scrollWheelZoom={false} className="map-box">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={[lat, lng]} icon={hotelIcon}>
        <Popup>{title}</Popup>
      </Marker>

      {user && (
        <Marker position={[user.lat, user.lng]} icon={userIcon}>
          <Popup>You are here</Popup>
        </Marker>
      )}

      <FitView lat={lat} lng={lng} userLat={user?.lat} userLng={user?.lng} />
    </MapContainer>
  );
}

export default HotelMap;