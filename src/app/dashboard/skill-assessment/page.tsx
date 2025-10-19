"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Loader2, Briefcase, BookOpen, BrainCircuit } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { quizQuestions } from "@/lib/data"
import { getSkillAssessment } from "./actions"
import type { SkillAssessmentOutput } from "@/ai/flows/skill-assessment-personalized-learning"

const formSchema = z.object({
  q1: z.string({ required_error: "Please select an option." }),
  q2: z.string({ required_error: "Please select an option." }),
  q3: z.string({ required_error: "Please select an option." }),
})

export default function SkillAssessmentPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<SkillAssessmentOutput | null>(null)
  const [error, setError] = useState<string | null>(null)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    setError(null)
    setResult(null)

    const quizResponses = Object.entries(values).map(([key, answerId]) => {
      const questionData = quizQuestions.find((q) => q.id === key);
      const answerData = questionData?.options.find(o => o.id === answerId);
      return {
        question: questionData?.question || '',
        answer: answerData?.text || '',
      };
    });

    try {
      const assessmentResult = await getSkillAssessment({ quizResponses })
      setResult(assessmentResult)
    } catch (e) {
      setError("An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
        <div className="flex flex-col items-center justify-center text-center gap-4 p-8 rounded-lg border bg-card">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <h2 className="font-headline text-2xl font-semibold">Analyzing Your Skills...</h2>
            <p className="text-muted-foreground">Our AI is crafting personalized recommendations for you.</p>
        </div>
    )
  }

  if (result) {
    return (
      <div className="space-y-6">
        <h1 className="font-headline text-3xl font-bold">Your Personalized Plan</h1>
        <p className="text-muted-foreground">Based on your assessment, here are our recommendations for you.</p>
        <div className="grid gap-6 lg:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Briefcase className="text-primary"/>Recommended Jobs</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2 list-disc pl-5">
                        {result.recommendedJobs.map((job, i) => <li key={i}>{job}</li>)}
                    </ul>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BookOpen className="text-primary"/>Recommended Learning Paths</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2 list-disc pl-5">
                        {result.recommendedLearningPaths.map((path, i) => <li key={i}>{path}</li>)}
                    </ul>
                </CardContent>
            </Card>
        </div>
        {result.skillGaps && result.skillGaps.length > 0 && (
            <Card className="bg-secondary/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BrainCircuit className="text-primary"/>Identified Skill Gaps</CardTitle>
                    <CardDescription>Focus on these areas to improve your job prospects.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2 list-disc pl-5">
                        {result.skillGaps.map((gap, i) => <li key={i}>{gap}</li>)}
                    </ul>
                </CardContent>
            </Card>
        )}
        <Button onClick={() => setResult(null)}>Take Assessment Again</Button>
      </div>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Skill Assessment</CardTitle>
        <CardDescription>Answer a few questions to help us understand your skills and interests.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {quizQuestions.map((q, index) => (
              <FormField
                key={q.id}
                control={form.control}
                name={q.id as "q1" | "q2" | "q3"}
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-lg font-semibold">{index + 1}. {q.question}</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-2"
                      >
                        {q.options.map((opt) => (
                            <FormItem key={opt.id} className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                    <RadioGroupItem value={opt.id} />
                                </FormControl>
                                <FormLabel className="font-normal">{opt.text}</FormLabel>
                            </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Get My Recommendations
            </Button>
            {error && <p className="text-sm font-medium text-destructive">{error}</p>}
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
