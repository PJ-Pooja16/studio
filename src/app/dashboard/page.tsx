import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Lightbulb,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { jobAlerts, learningModules } from "@/lib/data"

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Welcome Back!</h1>
        <p className="text-muted-foreground">
          Ready to unlock your next opportunity? Let's get started.
        </p>
      </div>

      <Card className="bg-primary/10 border-primary/20">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Lightbulb className="text-primary" />
            Start Your Journey
          </CardTitle>
          <CardDescription>
            Take a quick assessment to find the best jobs and learning paths for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/dashboard/skill-assessment">
              Start Skill Assessment <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
                <Briefcase className="text-primary"/>
                New Job Alerts
            </CardTitle>
            <CardDescription>
              {jobAlerts.length} new opportunities in your area.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {jobAlerts.slice(0, 2).map((job) => (
                <div key={job.id} className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{job.title}</h3>
                    <p className="text-sm text-muted-foreground">{job.company} - {job.location}</p>
                  </div>
                  <p className="text-xs text-muted-foreground whitespace-nowrap">{job.posted}</p>
                </div>
              ))}
            </div>
          </CardContent>
          <CardContent>
             <Button variant="outline" asChild>
                <Link href="/dashboard/job-alerts">View All Jobs <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
                <BookOpen className="text-primary"/>
                Recommended Learning
            </CardTitle>
            <CardDescription>
              Continue learning to improve your skills.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
                {learningModules.slice(0,2).map((course) => (
                    <div key={course.id} className="flex items-center gap-4">
                        <div className="bg-muted rounded-md p-3">
                           <BookOpen className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div>
                            <h3 className="font-semibold">{course.title}</h3>
                            <p className="text-sm text-muted-foreground">{course.duration}</p>
                        </div>
                    </div>
                ))}
            </div>
          </CardContent>
           <CardContent>
             <Button variant="outline" asChild>
                <Link href="/dashboard/learning">View All Courses <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
