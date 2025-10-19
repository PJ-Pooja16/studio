"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Loader2, TrendingUp, Newspaper } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getJobTrends } from "./actions"
import type { JobTrendAnalysisOutput } from "@/ai/flows/job-trend-analysis-prediction"

const formSchema = z.object({
  region: z.string().min(2, { message: "Region must be at least 2 characters." }),
})

export default function JobTrendsPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<JobTrendAnalysisOutput | null>(null)
  const [error, setError] = useState<string | null>(null)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      region: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    setError(null)
    setResult(null)

    try {
      const trendsResult = await getJobTrends({ region: values.region })
      setResult(trendsResult)
    } catch (e) {
      setError("An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }
  
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Job Trend Analysis</h1>
        <p className="text-muted-foreground">
          Analyze the local labor market to predict emerging high-demand skills.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Analyze a Region</CardTitle>
          <CardDescription>Enter a region (e.g., "North Karnataka", "West Bengal") to see job trends.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="region"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Region</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Rural Maharashtra" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Analyze Trends
              </Button>
              {error && <p className="text-sm font-medium text-destructive">{error}</p>}
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {isLoading && (
        <div className="flex flex-col items-center justify-center text-center gap-4 p-8 rounded-lg border bg-card">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <h2 className="font-headline text-2xl font-semibold">Analyzing Job Market...</h2>
            <p className="text-muted-foreground">Our AI is crunching the numbers on the latest job trends.</p>
        </div>
      )}

      {result && (
        <div className="space-y-6">
            <h2 className="font-headline text-2xl font-bold">Analysis Results</h2>
            <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><TrendingUp className="text-primary"/>Emerging Skills</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2 list-disc pl-5">
                            {result.emergingSkills.map((skill, i) => <li key={i}>{skill}</li>)}
                        </ul>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Newspaper className="text-primary"/>Job Market Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground leading-relaxed">{result.jobMarketOverview}</p>
                    </CardContent>
                </Card>
            </div>
        </div>
      )}
    </div>
  )
}
