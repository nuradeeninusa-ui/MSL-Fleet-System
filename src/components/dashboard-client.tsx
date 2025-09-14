'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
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
import { alerts, vehicles } from '@/lib/data';
import {
  Activity,
  AlertTriangle,
  Car,
  Clock,
  Wrench,
  PlusCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { VehicleStatus, Alert } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

const VehicleMap = dynamic(
  () => import('@/components/vehicle-map').then((mod) => mod.VehicleMap),
  {
    ssr: false,
    loading: () => <Skeleton className="w-full aspect-[2/1] rounded-lg" />,
  }
);

const alertIcons: Record<Alert['type'], React.ElementType> = {
  maintenance: Wrench,
  deviation: AlertTriangle,
  speeding: Activity,
  stop: Car,
};

export function DashboardClient() {
  const stats = {
    total: vehicles.length,
    active: vehicles.filter((v) => v.status === 'active').length,
    idle: vehicles.filter((v) => v.status === 'idle').length,
    maintenance: vehicles.filter((v) => v.status === 'maintenance').length,
  };

  const statusColors: Record<VehicleStatus, string> = {
    active: 'bg-green-500',
    idle: 'bg-yellow-500',
    maintenance: 'bg-blue-500',
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            A quick overview of your fleet's status.
          </p>
        </div>
        <Button asChild>
          <Link href="/reports">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Report
          </Link>
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Vehicles
            </CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.active}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Idle</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.idle}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.maintenance}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Nationwide Vehicle Distribution</CardTitle>
            <CardDescription>
              Real-time overview of all vehicles.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <VehicleMap />
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
            <CardDescription>
              Critical notifications from your fleet.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Alert</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {alerts.map((alert) => {
                  const Icon = alertIcons[alert.type] || AlertTriangle;
                  const vehicle = vehicles.find((v) => v.id === alert.vehicleId);
                  return (
                    <TableRow key={alert.id}>
                      <TableCell className="font-medium">
                        {vehicle?.licensePlate || alert.vehicleId}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-destructive" />
                          <span>{alert.message}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Live Vehicle Status</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Number Plate</TableHead>
                <TableHead>Driver</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Fuel</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vehicles.map((vehicle) => (
                <TableRow key={vehicle.id}>
                  <TableCell className="font-medium">
                    {vehicle.licensePlate}
                  </TableCell>
                  <TableCell>{vehicle.driver}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          'h-2 w-2 rounded-full',
                          statusColors[vehicle.status]
                        )}
                      />
                      <span className="capitalize">{vehicle.status}</span>
                    </div>
                  </TableCell>
                  <TableCell>{vehicle.location.address}</TableCell>
                  <TableCell>{vehicle.fuelLevel}%</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
