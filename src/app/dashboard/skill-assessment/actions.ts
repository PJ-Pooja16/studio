"use server"

import { assessSkillsAndRecommendLearningPaths, type SkillAssessmentInput, type SkillAssessmentOutput } from "@/ai/flows/skill-assessment-personalized-learning"

export async function getSkillAssessment(
    input: SkillAssessmentInput
  ): Promise<SkillAssessmentOutput> {
    try {
      const result = await assessSkillsAndRecommendLearningPaths(input)
      return result
    } catch (error) {
      console.error(error)
      // In a real app, you'd handle this error more gracefully
      throw new Error("Failed to get skill assessment from AI.")
    }
}
