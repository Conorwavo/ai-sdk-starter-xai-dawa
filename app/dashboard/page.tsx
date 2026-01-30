"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Loader2, Send, Music, AudioWaveform as Waveform, Tag, Download, RefreshCw } from "lucide-react"
import { analyzeProject } from "@/lib/analyze-project"
import type { ProjectAnalysis } from "@/types/project"
import ProjectInsights from "@/components/project-insights"
import Header from "@/components/header"
import { AudioWaveform } from "@/components/audio-waveform"

export default function Dashboard() {
  const [loading, setLoading] = useState(false)
  const [projectDescription, setProjectDescription] = useState("")
  const [analysis, setAnalysis] = useState<ProjectAnalysis | null>(null)
  const [activeTab, setActiveTab] = useState("describe")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const result = await analyzeProject(projectDescription)
      setAnalysis(result)
      setActiveTab("insights")
    } catch (error) {
      console.error("Error analyzing project:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAudioAnalysis = (audioAnalysis: any) => {
    console.log("[v0] Audio analysis complete:", audioAnalysis)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container py-8 px-4 md:px-6">
        <h1 className="text-3xl font-bold mb-6">Your Ableton AI Assistant</h1>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-4 mb-8">
            <TabsTrigger value="describe" className="flex items-center gap-2">
              <Music className="h-4 w-4" />
              <span className="hidden sm:inline">Describe Project</span>
              <span className="sm:hidden">Describe</span>
            </TabsTrigger>
            <TabsTrigger value="audio" className="flex items-center gap-2">
              <Waveform className="h-4 w-4" />
              <span className="hidden sm:inline">Audio Upload</span>
              <span className="sm:hidden">Audio</span>
            </TabsTrigger>
            <TabsTrigger value="insights" disabled={!analysis} className="flex items-center gap-2">
              <Waveform className="h-4 w-4" />
              <span className="hidden sm:inline">Insights</span>
              <span className="sm:hidden">Insights</span>
            </TabsTrigger>
            <TabsTrigger value="distribution" disabled={!analysis} className="flex items-center gap-2">
              <Tag className="h-4 w-4" />
              <span className="hidden sm:inline">Distribution</span>
              <span className="sm:hidden">Distro</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="describe">
            <Card>
              <CardHeader>
                <CardTitle>Describe Your Ableton Project</CardTitle>
                <CardDescription>
                  Tell us about your project in natural language. Include details about your genre, instruments, desired
                  sound, and any specific challenges you're facing.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Textarea
                    placeholder="Example: I'm working on a lo-fi hip hop track with sampled vinyl drums, a Rhodes piano, and some ambient textures. I'm struggling to get the bass to sit right in the mix and need help with arrangement structure."
                    className="min-h-[200px]"
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    required
                  />
                  <div className="flex justify-end">
                    <Button
                      type="submit"
                      disabled={loading || projectDescription.trim().length === 0}
                      className="gap-2"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Analyze Project
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="audio">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upload Your Audio</CardTitle>
                  <CardDescription>
                    Upload an audio file to visualize the waveform and get AI-powered analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <AudioWaveform onAnalysisComplete={handleAudioAnalysis} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>What You'll Get</CardTitle>
                  <CardDescription>AI analysis features for your uploaded audio</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 border rounded-lg">
                      <h3 className="font-semibold mb-2">Waveform Visualization</h3>
                      <p className="text-sm text-muted-foreground">
                        See your audio amplitude over time with interactive playback
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h3 className="font-semibold mb-2">Audio Analysis</h3>
                      <p className="text-sm text-muted-foreground">
                        Get insights on tempo, key, loudness, and spectral characteristics
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h3 className="font-semibold mb-2">Mix Suggestions</h3>
                      <p className="text-sm text-muted-foreground">
                        Receive AI recommendations to improve your mix balance
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="insights">{analysis && <ProjectInsights analysis={analysis} />}</TabsContent>

          <TabsContent value="distribution">
            {analysis && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Distribution Metadata</CardTitle>
                    <CardDescription>Suggested metadata for your track based on AI analysis</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-medium mb-2">Genre Tags</h3>
                      <div className="flex flex-wrap gap-2">
                        {analysis.genres.map((genre, index) => (
                          <Badge key={index} variant="secondary">
                            {genre}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium mb-2">Mood Tags</h3>
                      <div className="flex flex-wrap gap-2">
                        {analysis.moods.map((mood, index) => (
                          <Badge key={index} variant="outline">
                            {mood}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium mb-2">Similar Artists</h3>
                      <p className="text-sm text-gray-500">{analysis.similarArtists.join(", ")}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Royalty Management</CardTitle>
                    <CardDescription>Information for royalty collection and rights management</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-medium mb-2">Sample Clearance</h3>
                      {analysis.samples.length > 0 ? (
                        <ul className="list-disc pl-5 text-sm space-y-1">
                          {analysis.samples.map((sample, index) => (
                            <li key={index}>{sample}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-gray-500">No samples detected that require clearance</p>
                      )}
                    </div>

                    <div>
                      <h3 className="font-medium mb-2">Export Options</h3>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          <Download className="h-4 w-4" />
                          Export Metadata
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          <RefreshCw className="h-4 w-4" />
                          Refresh Analysis
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
