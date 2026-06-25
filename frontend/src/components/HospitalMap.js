import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import api from '../utils/api';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const HospitalMap = () => {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const { data } = await api.get('/locations');
      setLocations(data);
    } catch (error) {
      console.error('Error fetching locations:', error);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Hospital Locations</h2>
      <MapContainer center={[28.6139, 77.2090]} zoom={12} style={styles.map}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {locations.map((loc) => (
          <Marker key={loc._id} position={[loc.latitude, loc.longitude]}>
            <Popup>
              <strong>{loc.name}</strong><br />
              {loc.address}<br />
              {loc.phone}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

const styles = {
  container: { padding: '2rem' },
  map: { height: '500px', width: '100%', borderRadius: '8px' }
};

export default HospitalMap;
