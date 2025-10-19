import Image from "next/image"
import { Download } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { learningModules } from "@/lib/data"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function LearningPage() {

  const getImage = (id: string) => {
    return PlaceHolderImages.find(img => img.id === id);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Learning Paths</h1>
        <p className="text-muted-foreground">
          Hands-on courses to build practical skills for high-demand jobs.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {learningModules.map((course) => {
          const image = getImage(course.image);
          return (
            <Card key={course.id} className="flex flex-col">
              <CardHeader className="p-0">
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    width={400}
                    height={225}
                    className="rounded-t-lg object-cover aspect-video"
                    data-ai-hint={image.imageHint}
                  />
                )}
              </CardHeader>
              <div className="flex flex-col flex-1 p-6">
                <CardTitle className="font-headline text-xl mb-2">{course.title}</CardTitle>
                <CardDescription className="flex-1">{course.description}</CardDescription>
                <div className="flex justify-between text-sm text-muted-foreground mt-4">
                    <span>{course.duration}</span>
                    <span>{course.modules} modules</span>
                </div>
              </div>
              <CardFooter>
                <Button className="w-full">
                  <Download className="mr-2 h-4 w-4" /> Download for Offline
                </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
