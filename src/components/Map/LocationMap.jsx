import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Navigation } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import 'leaflet/dist/leaflet.css';
import './LocationMap.css';

// Modern Custom HTML Pin Icon
const createCustomIcon = () => {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `
      <div style="
        background: linear-gradient(135deg, #6366f1, #06b6d4);
        width: 38px;
        height: 38px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 14px rgba(99, 102, 241, 0.4);
        border: 2px solid #ffffff;
      ">
        <div style="
          transform: rotate(45deg);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
      </div>
    `,
    iconSize: [38, 38],
    iconAnchor: [19, 38],
    popupAnchor: [0, -38]
  });
};

export default function LocationMap() {
  const [mounted, setMounted] = useState(false);
  const position = [siteConfig.location.latitude, siteConfig.location.longitude];

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="map-container-wrapper">
      <div className="map-badge-overlay">
        <Navigation size={14} color="#6366f1" />
        <span>{siteConfig.location.label}</span>
      </div>

      <MapContainer
        center={position}
        zoom={siteConfig.location.zoom || 8}
        scrollWheelZoom={false}
        className="map-element"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position} icon={createCustomIcon()}>
          <Popup>
            <div style={{ padding: '0.5rem', textAlign: 'center' }}>
              <strong style={{ fontSize: '1rem', color: '#6366f1' }}>{siteConfig.name}</strong>
              <p style={{ margin: '0.25rem 0 0', fontSize: '0.85rem' }}>
                {siteConfig.role}
              </p>
              <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: '#64748b' }}>
                {siteConfig.location.label}
              </p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
