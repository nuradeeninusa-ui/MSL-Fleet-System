import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
  import { Button } from '@/components/ui/button';
  import { Download, FileText, Fuel, Wrench } from 'lucide-react';
  
  const reports = [
    {
      title: 'Mileage Report',
      description: 'Detailed mileage logs for all vehicles.',
      icon: FileText,
    },
    {
      title: 'Fuel Usage Report',
      description: 'Comprehensive analysis of fuel consumption.',
      icon: Fuel,
    },
    {
      title: 'Maintenance History',
      description: 'Complete service history for each vehicle.',
      icon: Wrench,
    },
    {
        title: 'Driver Performance',
        description: 'Safety and efficiency scores for each driver.',
        icon: FileText,
    },
  ];
  
  export default function ReportsPage() {
    return (
      <div className="space-y-8">
         <div>
            <h1 className="text-2xl font-bold tracking-tight">Reports & Analytics</h1>
            <p className="text-muted-foreground">
                Generate and export reports on fleet performance.
            </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reports.map((report) => (
            <Card key={report.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-medium">{report.title}</CardTitle>
                <report.icon className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{report.description}</p>
                <Button>
                    <Download className="mr-2 h-4 w-4" />
                    Generate Report
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }
  