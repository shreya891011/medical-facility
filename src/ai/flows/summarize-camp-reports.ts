// SummarizeCampReports story implementation.
'use server';
/**
 * @fileOverview Summarizes the activities of a medical camp using AI.
 *
 * - summarizeCampReports - A function that generates a summarized report of a medical camp's activities.
 * - SummarizeCampReportsInput - The input type for the summarizeCampReports function.
 * - SummarizeCampReportsOutput - The return type for the summarizeCampReports function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCampReportsInputSchema = z.object({
  campName: z.string().describe('The name of the medical camp.'),
  patientCount: z.number().describe('The number of patients treated at the camp.'),
  emergencyBedsAvailable: z.number().describe('The number of emergency beds available.'),
  emergencyBedsEngaged: z.number().describe('The number of emergency beds currently occupied.'),
  normalBedsAvailable: z.number().describe('The number of normal beds available.'),
  doctorCount: z.number().describe('The number of doctors available at the camp.'),
});
export type SummarizeCampReportsInput = z.infer<typeof SummarizeCampReportsInputSchema>;

const SummarizeCampReportsOutputSchema = z.object({
  summary: z.string().describe('A summarized report of the camp activities.'),
});
export type SummarizeCampReportsOutput = z.infer<typeof SummarizeCampReportsOutputSchema>;

export async function summarizeCampReports(input: SummarizeCampReportsInput): Promise<SummarizeCampReportsOutput> {
  return summarizeCampReportsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCampReportsPrompt',
  input: {schema: SummarizeCampReportsInputSchema},
  output: {schema: SummarizeCampReportsOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing medical camp activity reports.

  Given the following data, generate a concise summary highlighting key operational aspects of the camp. The summary should include patient count, bed utilization (both emergency and normal), and doctor availability. Focus on providing insights into the camp's overall status and areas that may require attention.

  Camp Name: {{{campName}}}
  Patient Count: {{{patientCount}}}
  Emergency Beds Available: {{{emergencyBedsAvailable}}}
  Emergency Beds Engaged: {{{emergencyBedsEngaged}}}
  Normal Beds Available: {{{normalBedsAvailable}}}
  Doctor Count: {{{doctorCount}}}
  \n\
  Summary:`,
});

const summarizeCampReportsFlow = ai.defineFlow(
  {
    name: 'summarizeCampReportsFlow',
    inputSchema: SummarizeCampReportsInputSchema,
    outputSchema: SummarizeCampReportsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
