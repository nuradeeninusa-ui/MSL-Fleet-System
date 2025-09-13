'use client';

import { useFormState, useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { runFuelSavingsEstimator, type FormState } from '@/app/actions';
import { DollarSign, Fuel, Gauge, Percent } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Estimating...' : 'Estimate Savings'}
    </Button>
  );
}

export function FuelEstimatorForm() {
  const [state, formAction] = useFormState(runFuelSavingsEstimator, initialState);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <form action={formAction}>
          <CardHeader>
            <CardTitle>Fuel Savings Estimator</CardTitle>
            <CardDescription>
              Enter your fleet's data to estimate potential savings from route optimization.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentFuelConsumption">Current Fuel Consumption (gallons/month)</Label>
              <Input
                id="currentFuelConsumption"
                name="currentFuelConsumption"
                type="number"
                placeholder="e.g., 5000"
                required
              />
              {state.errors?.currentFuelConsumption && (
                <p className="text-sm font-medium text-destructive">{state.errors.currentFuelConsumption[0]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentMileage">Current Mileage (miles/month)</Label>
              <Input
                id="currentMileage"
                name="currentMileage"
                type="number"
                placeholder="e.g., 50000"
                required
              />
               {state.errors?.currentMileage && (
                <p className="text-sm font-medium text-destructive">{state.errors.currentMileage[0]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="optimizedRouteMileage">Optimized Route Mileage (miles/month)</Label>
              <Input
                id="optimizedRouteMileage"
                name="optimizedRouteMileage"
                type="number"
                placeholder="e.g., 45000"
                required
              />
               {state.errors?.optimizedRouteMileage && (
                <p className="text-sm font-medium text-destructive">{state.errors.optimizedRouteMileage[0]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="fuelPrice">Fuel Price ($/gallon)</Label>
              <Input
                id="fuelPrice"
                name="fuelPrice"
                type="number"
                step="0.01"
                placeholder="e.g., 3.50"
                required
              />
               {state.errors?.fuelPrice && (
                <p className="text-sm font-medium text-destructive">{state.errors.fuelPrice[0]}</p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      <div className="space-y-6">
        {state.message && !state.result && (
             <Alert variant={state.errors ? "destructive" : "default"}>
                <AlertTitle>{state.errors ? "Error" : "Status"}</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
            </Alert>
        )}
       
        {state.result && (
          <Card>
            <CardHeader>
              <CardTitle>Estimated Savings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg">
                        <div className="flex items-center text-muted-foreground">
                            <DollarSign className="w-4 h-4 mr-2"/>
                            Potential Savings
                        </div>
                        <p className="text-2xl font-bold">
                            ${state.result.potentialSavings.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} / month
                        </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                        <div className="flex items-center text-muted-foreground">
                            <Percent className="w-4 h-4 mr-2"/>
                            Percentage Savings
                        </div>
                        <p className="text-2xl font-bold">
                           {state.result.percentageSavings.toFixed(2)}%
                        </p>
                    </div>
                </div>
                <div>
                    <h3 className="font-semibold mb-2 mt-4">Recommendations</h3>
                    <p className="text-sm text-muted-foreground whitespace-pre-line">
                        {state.result.recommendations}
                    </p>
                </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
