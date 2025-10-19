"use server"

import { analyzeJobTrends, type JobTrendAnalysisInput, type JobTrendAnalysisOutput } from "@/ai/flows/job-trend-analysis-prediction"

export async function getJobTrends(
    input: JobTrendAnalysisInput
  ): Promise<JobTrendAnalysisOutput> {
    try {
      const result = await analyzeJobTrends(input)
      return result
    } catch (error) {
      console.error(error)
      throw new Error("Failed to get job trends from AI.")
    }
}
