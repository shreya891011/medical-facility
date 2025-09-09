// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview This file defines a Genkit flow for predicting bed capacity needs at medical camps.
 *
 * - predictBedCapacityNeeds - Predicts the future bed capacity needs at a given medical camp.
 * - PredictBedCapacityNeedsInput - The input type for the predictBedCapacityNeeds function.
 * - PredictBedCapacityNeedsOutput - The output type for the predictBedCapacityNeeds function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictBedCapacityNeedsInputSchema = z.object({
  campId: z.string().describe('The ID of the medical camp.'),
  historicalData: z.string().describe('Historical data of patient inflow and bed usage at the camp.'),
  currentTrends: z.string().describe('Current trends such as seasonal diseases and ongoing events.'),
});
export type PredictBedCapacityNeedsInput = z.infer<
  typeof PredictBedCapacityNeedsInputSchema
>;

const PredictBedCapacityNeedsOutputSchema = z.object({
  predictedEmergencyBedsNeeded: z
    .number()
    .describe('The predicted number of emergency beds needed.'),
  predictedNormalBedsNeeded: z
    .number()
    .describe('The predicted number of normal beds needed.'),
  recommendations: z
    .string()
    .describe('Recommendations for resource allocation based on the prediction.'),
});
export type PredictBedCapacityNeedsOutput = z.infer<
  typeof PredictBedCapacityNeedsOutputSchema
>;

export async function predictBedCapacityNeeds(
  input: PredictBedCapacityNeedsInput
): Promise<PredictBedCapacityNeedsOutput> {
  return predictBedCapacityNeedsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictBedCapacityNeedsPrompt',
  input: {schema: PredictBedCapacityNeedsInputSchema},
  output: {schema: PredictBedCapacityNeedsOutputSchema},
  prompt: `You are an AI assistant specializing in predicting bed capacity needs for medical camps during the Simhastha Kumbh Mela.

  Based on the provided historical data and current trends, predict the number of emergency and normal beds needed at the specified medical camp.

  Camp ID: {{{campId}}}
  Historical Data: {{{historicalData}}}
  Current Trends: {{{currentTrends}}}

  Provide the prediction and recommendations for resource allocation to prevent shortages.

  Ensure your predictions are realistic and take into account potential surges in patient inflow.
  Follow the output schema.
  `,
});

const predictBedCapacityNeedsFlow = ai.defineFlow(
  {
    name: 'predictBedCapacityNeedsFlow',
    inputSchema: PredictBedCapacityNeedsInputSchema,
    outputSchema: PredictBedCapacityNeedsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
