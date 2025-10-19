// SkillAssessmentAndPersonalizedLearning flow

'use server';

/**
 * @fileOverview Assesses user skills and recommends personalized learning paths for high-demand local jobs.
 *
 * - assessSkillsAndRecommendLearningPaths - A function that handles skill assessment and learning path recommendation.
 * - SkillAssessmentInput - The input type for the assessSkillsAndRecommendLearningPaths function.
 * - SkillAssessmentOutput - The return type for the assessSkillsAndRecommendLearningPaths function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillAssessmentInputSchema = z.object({
  quizResponses: z.array(
    z.object({
      question: z.string().describe('The question asked in the quiz.'),
      answer: z.string().describe('The user\'s answer to the question.'),
    })
  ).describe('An array of quiz questions and the user\'s responses.'),
  userSkills: z.array(z.string()).optional().describe('The skills the user already has.'),
  localJobMarket: z.string().optional().describe('The local job market conditions'),
});
export type SkillAssessmentInput = z.infer<typeof SkillAssessmentInputSchema>;

const SkillAssessmentOutputSchema = z.object({
  recommendedJobs: z.array(
    z.string().describe('A list of job titles that are recommended for the user.')
  ).describe('Recommended jobs based on skill assessment and local job market.'),
  recommendedLearningPaths: z.array(
    z.string().describe('A list of learning paths (e.g., course titles, modules) recommended for the user.')
  ).describe('Recommended learning paths to acquire skills for recommended jobs.'),
  skillGaps: z.array(
    z.string().describe('A list of skills the user is missing')
  ).optional().describe('Skills gaps identified in the user assessment.'),
});
export type SkillAssessmentOutput = z.infer<typeof SkillAssessmentOutputSchema>;

export async function assessSkillsAndRecommendLearningPaths(
  input: SkillAssessmentInput
): Promise<SkillAssessmentOutput> {
  return assessSkillsAndRecommendLearningPathsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'skillAssessmentAndRecommendationPrompt',
  input: {schema: SkillAssessmentInputSchema},
  output: {schema: SkillAssessmentOutputSchema},
  prompt: `You are an AI career counselor helping users identify suitable jobs and learning paths.

  Analyze the user's quiz responses and existing skills to recommend relevant jobs in their local area and suggest learning paths to acquire necessary skills.

  User's Quiz Responses:
  {{#each quizResponses}}
  Question: {{this.question}}
  Answer: {{this.answer}}
  {{/each}}

  {{#if userSkills}}
  User's Existing Skills:
  {{#each userSkills}}
  - {{this}}
  {{/each}}
  {{/if}}

  {{#if localJobMarket}}
  Local Job Market Conditions:
  {{localJobMarket}}
  {{/if}}

  Based on this information, recommend jobs and learning paths.  Identify any skill gaps.

  Format your output as a JSON object matching this schema:
  ${JSON.stringify(SkillAssessmentOutputSchema.describe(undefined))}
  `,
});

const assessSkillsAndRecommendLearningPathsFlow = ai.defineFlow(
  {
    name: 'assessSkillsAndRecommendLearningPathsFlow',
    inputSchema: SkillAssessmentInputSchema,
    outputSchema: SkillAssessmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
