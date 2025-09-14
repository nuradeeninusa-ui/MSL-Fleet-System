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
  import { maintenanceTasks, vehicles } from '@/lib/data';
  import type { MaintenanceTask } from '@/lib/types';
  import { cn } from '@/lib/utils';
  
  export default function MaintenancePage() {
    
    const getVehicleById = (id: string) => vehicles.find(v => v.id === id);

    const statusBadgeClasses: Record<MaintenanceTask['status'], string> = {
        ok: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 border-green-200/50 dark:border-green-800/50',
        upcoming: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400 border-yellow-200/50 dark:border-yellow-800/50',
        overdue: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400 border-red-200/50 dark:border-red-800/50',
      };
  
    return (
      <Card>
        <CardHeader>
          <CardTitle>Maintenance Schedule</CardTitle>
          <CardDescription>Upcoming and overdue maintenance for your fleet.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Number Plate</TableHead>
                <TableHead>Driver</TableHead>
                <TableHead>Last Service</TableHead>
                <TableHead>Next Service</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {maintenanceTasks.map((task) => {
                const vehicle = getVehicleById(task.vehicleId);
                return (
                  <TableRow key={task.id}>
                    <TableCell className="font-medium">{vehicle?.licensePlate || 'N/A'}</TableCell>
                    <TableCell>{vehicle?.driver || 'N/A'}</TableCell>
                    <TableCell>
                        <div>{new Date(task.lastServiceDate).toLocaleDateString()}</div>
                        <div className="text-xs text-muted-foreground">{task.lastServiceMileage.toLocaleString()} mi</div>
                    </TableCell>
                    <TableCell>
                        <div>{new Date(task.nextServiceDate).toLocaleDateString()}</div>
                        <div className="text-xs text-muted-foreground">{task.nextServiceMileage.toLocaleString()} mi</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={cn("capitalize", statusBadgeClasses[task.status])}>
                        {task.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    );
  }
  