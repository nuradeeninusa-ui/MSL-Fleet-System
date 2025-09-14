'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { vehicles } from '@/lib/data';
import { cn } from '@/lib/utils';
import type { VehicleStatus } from '@/lib/types';
import { Car } from 'lucide-react';
import { useState } from 'react';
import type { Vehicle } from '@/lib/types';
import L from 'leaflet';
import ReactDOMServer from 'react-dom/server';

const statusColors: Record<VehicleStatus, string> = {
  active: 'bg-green-500 border-green-700',
  idle: 'bg-yellow-500 border-yellow-700',
  maintenance: 'bg-blue-500 border-blue-700',
};

// Custom icon component to be rendered as a string
const VehicleIcon = ({ status }: { status: VehicleStatus }) => (
  <div
    className={cn(
      'w-8 h-8 rounded-full flex items-center justify-center text-white border-2',
      statusColors[status]
    )}
  >
    <Car className="w-4 h-4" />
  </div>
);

export function VehicleMap() {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const nigeriaCenter: L.LatLngExpression = [9.082, 8.6753];

  const createVehicleIcon = (status: VehicleStatus) => {
    return L.divIcon({
      html: ReactDOMServer.renderToString(<VehicleIcon status={status} />),
      className: 'bg-transparent border-0',
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });
  };

  return (
    <div className="w-full aspect-[2/1] bg-secondary rounded-lg relative">
      <MapContainer
        center={nigeriaCenter}
        zoom={6}
        scrollWheelZoom={false}
        className="w-full h-full rounded-lg"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {vehicles.map((vehicle) => (
          <Marker
            key={vehicle.id}
            position={[vehicle.location.lat, vehicle.location.lng]}
            icon={createVehicleIcon(vehicle.status)}
          >
            <Popup>
                <div className="space-y-1 text-sm">
                    <p className="font-bold text-base">{vehicle.licensePlate}</p>
                    <p>{vehicle.make} {vehicle.model}</p>
                    <p><strong>Driver:</strong> {vehicle.driver}</p>
                    <p><strong>Status:</strong> <span className="capitalize">{vehicle.status}</span></p>
                    <p><strong>Location:</strong> {vehicle.location.address}</p>
                </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
