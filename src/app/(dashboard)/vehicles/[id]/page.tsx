import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Car, Fuel, Gauge, MapPin, User, Wrench } from 'lucide-react';
import { vehicles, routeLogs } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { VehicleStatus } from '@/lib/types';
import { Separator } from '@/components/ui/separator';

const statusBadgeClasses: Record<VehicleStatus, string> = {
    active: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 border-green-200/50 dark:border-green-800/50',
    idle: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400 border-yellow-200/50 dark:border-yellow-800/50',
    maintenance: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400 border-blue-200/50 dark:border-blue-800/50',
  };

export default function VehicleDetailPage({ params }: { params: { id: string } }) {
  const vehicle = vehicles.find((v) => v.id === params.id);
  const vehicleRouteLogs = routeLogs.filter((r) => r.vehicleId === params.id);

  if (!vehicle) {
    notFound();
  }

  return (
    <div className="space-y-6">
       <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
          <Link href="/dashboard/vehicles">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back to vehicles</span>
          </Link>
        </Button>
        <div>
            <h1 className="text-2xl font-bold tracking-tight">
                Vehicle Details: {vehicle.licensePlate}
            </h1>
            <p className="text-muted-foreground">
                Detailed information for {vehicle.make} {vehicle.model}.
            </p>
        </div>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Vehicle Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
                <div className="space-y-1">
                    <p className="text-muted-foreground flex items-center"><User className="w-4 h-4 mr-2"/> Driver</p>
                    <p className="font-medium">{vehicle.driver}</p>
                </div>
                <div className="space-y-1">
                    <p className="text-muted-foreground flex items-center"><Car className="w-4 h-4 mr-2"/> Model</p>
                    <p className="font-medium">{vehicle.make} {vehicle.model} ({vehicle.year})</p>
                </div>
                <div className="space-y-1">
                    <p className="text-muted-foreground flex items-center"><Wrench className="w-4 h-4 mr-2"/> Status</p>
                    <p className="font-medium">
                        <Badge variant="outline" className={cn('capitalize', statusBadgeClasses[vehicle.status])}>
                            {vehicle.status}
                        </Badge>
                    </p>
                </div>
                <div className="space-y-1">
                    <p className="text-muted-foreground flex items-center"><MapPin className="w-4 h-4 mr-2"/> Current Location</p>
                    <p className="font-medium">{vehicle.location.address}</p>
                </div>
                <div className="space-y-1">
                    <p className="text-muted-foreground flex items-center"><Fuel className="w-4 h-4 mr-2"/> Fuel Level</p>
                    <p className="font-medium">{vehicle.fuelLevel}%</p>
                </div>
                <div className="space-y-1">
                    <p className="text-muted-foreground flex items-center"><Gauge className="w-4 h-4 mr-2"/> Odometer</p>
                    <p className="font-medium">{vehicle.odometer.toLocaleString()} mi</p>
                </div>
            </div>
            <Separator />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
                <div className="space-y-1">
                    <p className="text-muted-foreground">Number Plate</p>
                    <p className="font-mono">{vehicle.licensePlate}</p>
                </div>
                <div className="space-y-1">
                    <p className="text-muted-foreground">VIN</p>
                    <p className="font-mono">{vehicle.vin}</p>
                </div>
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Route History</CardTitle>
          <CardDescription>Daily route logs for this vehicle.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Start Location</TableHead>
                <TableHead>End Location</TableHead>
                <TableHead className="text-right">Distance</TableHead>
                <TableHead className="text-right">Deviations</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vehicleRouteLogs.length > 0 ? (
                vehicleRouteLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell>{new Date(log.date).toLocaleDateString()}</TableCell>
                    <TableCell>{log.startTime} - {log.endTime}</TableCell>
                    <TableCell>{log.startLocation}</TableCell>
                    <TableCell>{log.endLocation}</TableCell>
                    <TableCell className="text-right">{log.distance} mi</TableCell>
                    <TableCell className={cn("text-right", log.deviations > 0 ? 'text-destructive font-bold' : '')}>{log.deviations}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                    <TableCell colSpan={6} className="text-center text-muted-foreground">
                        No route history available for this vehicle.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
