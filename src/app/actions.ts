'use server';

import {
  fuelSavingsEstimator,
  type FuelSavingsEstimatorOutput,
} from '@/ai/flows/fuel-savings-estimator';
import { z } from 'zod';

const formSchema = z.object({
  currentFuelConsumption: z.coerce.number().min(1, 'Must be greater than 0'),
  currentMileage: z.coerce.number().min(1, 'Must be greater than 0'),
  optimizedRouteMileage: z.coerce.number().min(1, 'Must be greater than 0'),
  fuelPrice: z.coerce.number().min(0.01, 'Must be greater than 0'),
});

export type FormState = {
  message: string;
  result?: FuelSavingsEstimatorOutput;
  errors?: {
    currentFuelConsumption?: string[];
    currentMileage?: string[];
    optimizedRouteMileage?: string[];
    fuelPrice?: string[];
  };
};

export async function runFuelSavingsEstimator(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    currentFuelConsumption: formData.get('currentFuelConsumption'),
    currentMileage: formData.get('currentMileage'),
    optimizedRouteMileage: formData.get('optimizedRouteMileage'),
    fuelPrice: formData.get('fuelPrice'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Failed to estimate savings. Please check the form for errors.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await fuelSavingsEstimator(validatedFields.data);
    return {
      message: 'Savings estimated successfully.',
      result: result,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An unexpected error occurred while contacting the AI. Please try again.',
    };
  }
}
