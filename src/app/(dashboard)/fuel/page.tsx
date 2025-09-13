import { FuelEstimatorForm } from '@/components/fuel-estimator-form';

export default function FuelPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Fuel Management</h1>
        <p className="text-muted-foreground">
          Track consumption and estimate potential savings with AI.
        </p>
      </div>
      <FuelEstimatorForm />
    </div>
  );
}
