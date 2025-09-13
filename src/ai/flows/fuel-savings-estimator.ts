'use server';

/**
 * @fileOverview This file implements the Genkit flow for estimating potential fuel savings from optimized routing.
 *
 * - fuelSavingsEstimator - A function that estimates potential fuel savings.
 * - FuelSavingsEstimatorInput - The input type for the fuelSavingsEstimator function.
 * - FuelSavingsEstimatorOutput - The return type for the fuelSavingsEstimator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FuelSavingsEstimatorInputSchema = z.object({
  currentFuelConsumption: z
    .number()
    .describe('The current fuel consumption of the fleet in gallons per month.'),
  currentMileage: z
    .number()
    .describe('The current total mileage of the fleet in miles per month.'),
  optimizedRouteMileage: z
    .number()
    .describe(
      'The estimated total mileage of the fleet in miles per month after implementing optimized routing.'
    ),
  fuelPrice: z.number().describe('The current price of fuel in dollars per gallon.'),
});
export type FuelSavingsEstimatorInput = z.infer<typeof FuelSavingsEstimatorInputSchema>;

const FuelSavingsEstimatorOutputSchema = z.object({
  potentialSavings: z
    .number()
    .describe(
      'The estimated potential fuel savings in dollars per month after implementing optimized routing.'
    ),
  percentageSavings: z
    .number()
    .describe(
      'The estimated potential fuel savings as a percentage of the current fuel cost.'
    ),
  recommendations: z
    .string()
    .describe(
      'Recommendations to improve fuel efficiency, reduce fuel costs, and optimize routing.'
    ),
});
export type FuelSavingsEstimatorOutput = z.infer<typeof FuelSavingsEstimatorOutputSchema>;

export async function fuelSavingsEstimator(input: FuelSavingsEstimatorInput): Promise<FuelSavingsEstimatorOutput> {
  return fuelSavingsEstimatorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'fuelSavingsEstimatorPrompt',
  input: {schema: FuelSavingsEstimatorInputSchema},
  output: {schema: FuelSavingsEstimatorOutputSchema},
  prompt: `You are an expert fleet management consultant specializing in fuel efficiency and cost reduction.

  Based on the current fuel consumption, mileage, optimized route mileage, and fuel price, estimate the potential fuel savings and provide recommendations.

Current Fuel Consumption: {{{currentFuelConsumption}}} gallons/month
Current Mileage: {{{currentMileage}}} miles/month
Optimized Route Mileage: {{{optimizedRouteMileage}}} miles/month
Fuel Price: ${{{fuelPrice}}} dollars/gallon

Calculate potential fuel savings in dollars per month and as a percentage of the current fuel cost.
Also provide recommendations for improving fuel efficiency and optimizing routing.

Ensure that the recommendations given are always feasible, reasonable and actionable.`,
});

const fuelSavingsEstimatorFlow = ai.defineFlow(
  {
    name: 'fuelSavingsEstimatorFlow',
    inputSchema: FuelSavingsEstimatorInputSchema,
    outputSchema: FuelSavingsEstimatorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
