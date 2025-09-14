'use client';

import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import { vehicles } from '@/lib/data';
import { cn } from '@/lib/utils';
import type { VehicleStatus } from '@/lib/types';
import { Car } from 'lucide-react';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const statusColors: Record<VehicleStatus, string> = {
  active: 'bg-green-500 border-green-700',
  idle: 'bg-yellow-500 border-yellow-700',
  maintenance: 'bg-blue-500 border-blue-700',
};

export function VehicleMap() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const [selectedVehicle, setSelectedVehicle] = useState<typeof vehicles[0] | null>(null);

  if (!apiKey) {
    return (
      <div className="w-full aspect-[2/1] bg-secondary rounded-lg flex items-center justify-center p-4">
        <p className="text-muted-foreground">Google Maps API key is missing.</p>
      </div>
    );
  }

  const nigeriaCenter = { lat: 9.082, lng: 8.6753 };

  return (
    <div className="w-full aspect-[2/1] bg-secondary rounded-lg relative">
      <APIProvider apiKey={apiKey}>
        <Map
          defaultCenter={nigeriaCenter}
          defaultZoom={6}
          mapId="fleetwise-map"
          gestureHandling={'greedy'}
          disableDefaultUI={true}
        >
          {vehicles.map((vehicle) => (
            <AdvancedMarker
              key={vehicle.id}
              position={vehicle.location}
              onClick={() => setSelectedVehicle(vehicle)}
            >
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-white border-2',
                  statusColors[vehicle.status]
                )}
              >
                <Car className="w-4 h-4" />
              </div>
            </AdvancedMarker>
          ))}
        </Map>
      </APIProvider>
      {selectedVehicle && (
        <Card className="absolute top-2 right-2 w-64">
          <CardHeader>
            <CardTitle className="text-base">{selectedVehicle.licensePlate}</CardTitle>
            <CardDescription>{selectedVehicle.make} {selectedVehicle.model}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
             <p><strong>Driver:</strong> {selectedVehicle.driver}</p>
             <p><strong>Status:</strong> <span className="capitalize">{selectedVehicle.status}</span></p>
             <p><strong>Location:</strong> {selectedVehicle.location.address}</p>
             <button onClick={() => setSelectedVehicle(null)} className="text-xs text-blue-500 hover:underline mt-2">Close</button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
