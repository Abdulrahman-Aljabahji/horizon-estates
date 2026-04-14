import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Property } from '../types';
import { Link } from 'react-router-dom';

// Fix for default marker icon in Leaflet
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface PropertyMapProps {
  properties: Property[];
  center?: [number, number];
  zoom?: number;
}

const PropertyMap: React.FC<PropertyMapProps> = ({ 
  properties, 
  center = [33.0, 40.0], // Default center between Dubai and Istanbul
  zoom = 4 
}) => {
  return (
    <div className="h-[500px] w-full border border-charcoal/10 dark:border-warm-white/10 shadow-sm overflow-hidden">
      <MapContainer 
        center={center} 
        zoom={zoom} 
        scrollWheelZoom={false} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {properties.map((property) => (
          <Marker 
            key={property.id} 
            position={[property.coordinates.lat, property.coordinates.lng]}
          >
            <Popup>
              <div className="w-48 p-1">
                <img 
                  src={property.images[0]} 
                  alt={property.title} 
                  className="w-full h-24 object-cover mb-2 rounded"
                  referrerPolicy="no-referrer"
                />
                <h4 className="font-serif text-sm font-bold m-0">{property.title}</h4>
                <p className="text-[10px] text-charcoal/60 m-0 mb-2">{property.location}</p>
                <div className="flex justify-between items-center">
                  <span className="text-gold font-bold text-xs">${property.price.toLocaleString()}</span>
                  <Link 
                    to={`/property/${property.id}`}
                    className="text-[10px] uppercase tracking-widest font-bold text-charcoal hover:text-gold transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default PropertyMap;
