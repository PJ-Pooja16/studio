import Image from "next/image"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent } from "@/components/ui/card"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

export default function SupportPage() {
    const resumeImage = PlaceHolderImages.find(img => img.id === 'resume-template');

    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-2">
                <h1 className="font-headline text-3xl font-bold tracking-tight">Application Support</h1>
                <p className="text-muted-foreground">
                Guidance for resumes, interviews, and finding work.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                <Card>
                    <CardContent className="p-6">
                        <h2 className="font-headline text-2xl mb-4">Simple Resume Template</h2>
                        <p className="text-muted-foreground mb-4">Use this simple template to create your resume. Click the button to download.</p>
                         {resumeImage && (
                            <Image
                                src={resumeImage.imageUrl}
                                alt={resumeImage.description}
                                width={400}
                                height={500}
                                className="rounded-lg object-cover border w-full"
                                data-ai-hint={resumeImage.imageHint}
                            />
                         )}
                         <Button className="w-full mt-4">
                            <Download className="mr-2 h-4 w-4" /> Download Template
                         </Button>
                    </CardContent>
                </Card>

                <div className="space-y-4">
                    <h2 className="font-headline text-2xl">Interview & Work Guidance</h2>
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="item-1">
                            <AccordionTrigger className="font-semibold">How to prepare for an interview?</AccordionTrigger>
                            <AccordionContent className="space-y-2 text-muted-foreground">
                                <p>1. Research the company and the job role.</p>
                                <p>2. Prepare answers to common questions.</p>
                                <p>3. Dress professionally and arrive on time.</p>
                                <p>4. Ask questions about the job and company.</p>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger className="font-semibold">What is an apprenticeship?</AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">
                                An apprenticeship is a paid job where you learn and gain valuable experiences. You'll earn a wage and get holiday pay. It's a great way to start a new career.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3">
                            <AccordionTrigger className="font-semibold">How to start freelance work?</AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">
                                Freelancing means you work for yourself. You can start by offering your skills (like plumbing, writing, or marketing) to people and businesses in your area. Use your network and local groups to find your first clients.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </div>
        </div>
    )
}
