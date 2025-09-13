import Link from 'next/link';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
  import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
  import { Badge } from '@/components/ui/badge';
  import { vehicles } from '@/lib/data';
  import type { VehicleStatus } from '@/lib/types';
  import { cn } from '@/lib/utils';
  import { Button } from '@/components/ui/button';
  import { ChevronRight } from 'lucide-react';
  
  export default function VehiclesPage() {
  
    const statusVariant: Record<VehicleStatus, 'default' | 'secondary' | 'destructive'> = {
        active: 'default',
        idle: 'secondary',
        maintenance: 'destructive',
      };

    const statusBadgeClasses: Record<VehicleStatus, string> = {
      active: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 border-green-200/50 dark:border-green-800/50',
      idle: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400 border-yellow-200/50 dark:border-yellow-800/50',
      maintenance: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400 border-blue-200/50 dark:border-blue-800/50',
    };
  
    return (
      <Card>
        <CardHeader>
          <CardTitle>Vehicles</CardTitle>
          <CardDescription>A complete list of all vehicles in your fleet.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vehicle ID</TableHead>
                <TableHead>Driver</TableHead>
                <TableHead>Model</TableHead>
                <TableHead>License Plate</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Location</TableHead>
                <TableHead className="text-right">Odometer</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vehicles.map((vehicle) => (
                <TableRow key={vehicle.id}>
                  <TableCell className="font-medium">{vehicle.id}</TableCell>
                  <TableCell>{vehicle.driver}</TableCell>
                  <TableCell>{vehicle.make} {vehicle.model}</TableCell>
                  <TableCell>{vehicle.licensePlate}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn('capitalize', statusBadgeClasses[vehicle.status])}>
                      {vehicle.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{vehicle.location.address}</TableCell>
                  <TableCell className="text-right">{vehicle.odometer.toLocaleString()} mi</TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant="ghost" size="icon">
                        <Link href={`/vehicles/${vehicle.id}`}>
                            <ChevronRight className="h-4 w-4" />
                            <span className="sr-only">View Details</span>
                        </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    );
  }
  