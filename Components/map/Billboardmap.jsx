import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { motion } from 'framer-motion';
import { MapPin, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const createCustomIcon = (status) => {
  const colors = {
    authorized: '#10b981',
    unauthorized: '#ef4444',
    pending: '#f59e0b'
  };
  
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background: ${colors[status] || colors.pending};
        width: 30px;
        height: 30px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        display: flex;
        align-items: center;
        justify-content: center;
        border: 3px solid white;
        box-shadow: 0 2px 10px rgba(0,0,0,0.3);
      ">
        <div style="
          width: 10px;
          height: 10px;
          background: white;
          border-radius: 50%;
          transform: rotate(45deg);
        "></div>
      </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30]
  });
};

function MapController({ center }) {
  const map = useMap();
  
  useEffect(() => {
    if (center) {
      map.setView(center, 13);
    }
  }, [center, map]);
  
  return null;
}

export default function BillboardMap({ billboards, center, onMarkerClick }) {
  const defaultCenter = center || [13.0827, 80.2707]; // Default to Chennai

  const statusConfig = {
    authorized: { label: 'Authorized', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
    unauthorized: { label: 'Unauthorized', color: 'bg-red-100 text-red-700', icon: XCircle },
    pending: { label: 'Pending', color: 'bg-amber-100 text-amber-700', icon: AlertTriangle }
  };

  return (
    <div className="relative h-full w-full rounded-2xl overflow-hidden shadow-lg">
      <MapContainer
        center={defaultCenter}
        zoom={12}
        className="h-full w-full"
        style={{ minHeight: '400px' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController center={center} />
        
        {billboards?.map((billboard) => (
          <Marker
            key={billboard.id}
            position={[billboard.location_lat, billboard.location_lng]}
            icon={createCustomIcon(billboard.compliance_status)}
            eventHandlers={{
              click: () => onMarkerClick?.(billboard)
            }}
          >
            <Popup>
              <div className="p-2 min-w-[200px]">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  <span className="font-semibold text-slate-800">Billboard #{billboard.id?.slice(-6)}</span>
                </div>
                
                {billboard.brand_name && (
                  <p className="text-sm text-slate-600 mb-2">Brand: {billboard.brand_name}</p>
                )}
                
                <Badge className={cn("text-xs", statusConfig[billboard.compliance_status]?.color)}>
                  {statusConfig[billboard.compliance_status]?.label || 'Unknown'}
                </Badge>
                
                {billboard.risk_level && (
                  <p className="text-xs text-slate-500 mt-2">
                    Risk Level: <span className="font-medium capitalize">{billboard.risk_level}</span>
                  </p>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}