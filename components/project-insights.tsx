import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import type { ProjectAnalysis } from "@/types/project"
import { AudioWaveformIcon as Waveform, Music2, Layers, Sparkles } from "lucide-react"

interface ProjectInsightsProps {
  analysis: ProjectAnalysis
}

export default function ProjectInsights({ analysis }: ProjectInsightsProps) {
  return (
    <div className="grid grid-cols-1 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Waveform className="h-5 w-5" />
            Project Overview
          </CardTitle>
          <CardDescription>AI analysis of your Ableton project based on your description</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium mb-2 text-lg">Project Summary</h3>
              <p className="text-gray-500 dark:text-gray-400">{analysis.summary}</p>
            </div>
            <div>
              <h3 className="font-medium mb-2 text-lg">Key Characteristics</h3>
              <div className="flex flex-wrap gap-2">
                {analysis.genres.map((genre, index) => (
                  <Badge key={index} variant="secondary">
                    {genre}
                  </Badge>
                ))}
                {analysis.moods.map((mood, index) => (
                  <Badge key={index} variant="outline">
                    {mood}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Music2 className="h-5 w-5" />
              Detected Elements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="plugins">
                <AccordionTrigger>Plugins ({analysis.plugins.length})</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc pl-5 space-y-1">
                    {analysis.plugins.map((plugin, index) => (
                      <li key={index}>{plugin}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="instruments">
                <AccordionTrigger>Instruments ({analysis.instruments.length})</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc pl-5 space-y-1">
                    {analysis.instruments.map((instrument, index) => (
                      <li key={index}>{instrument}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="samples">
                <AccordionTrigger>Samples ({analysis.samples.length})</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc pl-5 space-y-1">
                    {analysis.samples.map((sample, index) => (
                      <li key={index}>{sample}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="h-5 w-5" />
              Song Structure
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium mb-2">Structure</h3>
                <div className="flex flex-wrap gap-2">
                  {analysis.structure.map((section, index) => (
                    <Badge key={index} variant="outline" className="px-3 py-1">
                      {section}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-medium mb-2">Key & BPM</h3>
                <div className="flex gap-4">
                  <div className="bg-muted px-3 py-1 rounded-md text-sm">Key: {analysis.key}</div>
                  <div className="bg-muted px-3 py-1 rounded-md text-sm">BPM: {analysis.bpm}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            Improvement Suggestions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="mixing">
              <AccordionTrigger>Mixing Improvements</AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc pl-5 space-y-2">
                  {analysis.suggestions.mixing.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="arrangement">
              <AccordionTrigger>Arrangement Suggestions</AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc pl-5 space-y-2">
                  {analysis.suggestions.arrangement.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="sound-design">
              <AccordionTrigger>Sound Design Ideas</AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc pl-5 space-y-2">
                  {analysis.suggestions.soundDesign.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  )
}
