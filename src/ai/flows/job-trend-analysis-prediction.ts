'use server';

/**
 * @fileOverview An AI agent for analyzing job market trends and predicting emerging high-demand skills.
 *
 * - analyzeJobTrends - A function that analyzes job market trends and predicts emerging high-demand skills.
 * - JobTrendAnalysisInput - The input type for the analyzeJobTrends function.
 * - JobTrendAnalysisOutput - The return type for the analyzeJobTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobTrendAnalysisInputSchema = z.object({
  region: z
    .string()
    .describe('The geographical region for the job market analysis.'),
  economicSector: z
    .string()
    .optional()
    .describe('The specific economic sector to focus on (optional).'),
});
export type JobTrendAnalysisInput = z.infer<typeof JobTrendAnalysisInputSchema>;

const JobTrendAnalysisOutputSchema = z.object({
  emergingSkills: z
    .array(z.string())
    .describe('A list of emerging high-demand skills in the specified region.'),
  jobMarketOverview: z
    .string()
    .describe('An overview of the job market trends in the specified region.'),
});
export type JobTrendAnalysisOutput = z.infer<typeof JobTrendAnalysisOutputSchema>;

export async function analyzeJobTrends(
  input: JobTrendAnalysisInput
): Promise<JobTrendAnalysisOutput> {
  return analyzeJobTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jobTrendAnalysisPrompt',
  input: {schema: JobTrendAnalysisInputSchema},
  output: {schema: JobTrendAnalysisOutputSchema},
  prompt: `You are an expert in analyzing job market trends and predicting emerging high-demand skills.

  Analyze the job market trends in the following region: {{{region}}}.

  {{#if economicSector}}
  Focusing on the economic sector: {{{economicSector}}}.
  {{/if}}

  Provide a brief overview of the job market trends and a list of emerging high-demand skills.

  Ensure that the emergingSkills are actionable and can be used to tailor training programs.

  Format the output as a JSON object with 'emergingSkills' (an array of strings) and 'jobMarketOverview' (a string).
  Emerging Skills:
  - Skill 1
  - Skill 2
  ...

  Job Market Overview:
  [Provide a detailed overview of the job market trends in the specified region.]`,
});

const analyzeJobTrendsFlow = ai.defineFlow(
  {
    name: 'analyzeJobTrendsFlow',
    inputSchema: JobTrendAnalysisInputSchema,
    outputSchema: JobTrendAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
