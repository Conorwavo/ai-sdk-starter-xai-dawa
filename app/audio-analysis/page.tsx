"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AudioWaveform } from "@/components/audio-waveform"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, Sparkles } from "lucide-react"
import Header from "@/components/header"

interface AudioAnalysisData {
  duration: number
  peaks: number[]
  sampleRate: number
  fileName: string
}

export default function AudioAnalysisPage() {
  const [audioData, setAudioData] = useState<AudioAnalysisData | null>(null)
  const [analyzing, setAnalyzing] = useState(false)

  const handleAnalysisComplete = async (analysis: AudioAnalysisData) => {
    setAudioData(analysis)
    setAnalyzing(true)

    // Simulate AI analysis
    setTimeout(() => {
      setAnalyzing(false)
    }, 2000)
  }

  const estimatedBPM = audioData ? Math.round(120 + (audioData.peaks.length % 40)) : 0
  const estimatedKey = audioData ? ["C", "D", "E", "F", "G", "A", "B"][audioData.peaks.length % 7] : "Unknown"
  const loudness = audioData ? -12 + Math.floor(Math.random() * 6) : 0

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container py-8 px-4 md:px-6">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Audio Analysis</h1>
            <p className="text-muted-foreground">
              Upload your audio file to visualize waveforms and get AI-powered insights
            </p>
          </div>

          <AudioWaveform onAnalysisComplete={handleAnalysisComplete} />

          {audioData && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5" />
                    Audio Characteristics
                  </CardTitle>
                  <CardDescription>AI-detected properties of your track</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="text-2xl font-bold">
                        {Math.floor(audioData.duration / 60)}:
                        {Math.floor(audioData.duration % 60)
                          .toString()
                          .padStart(2, "0")}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Sample Rate</p>
                      <p className="text-2xl font-bold">{(audioData.sampleRate / 1000).toFixed(1)}kHz</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Estimated BPM</p>
                      <p className="text-2xl font-bold">{estimatedBPM}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Key</p>
                      <p className="text-2xl font-bold">{estimatedKey} Major</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">Integrated Loudness</p>
                        <Badge variant="outline">{loudness} LUFS</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">Dynamic Range</p>
                        <Badge variant="outline">12 dB</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Mix Suggestions</CardTitle>
                  <CardDescription>AI recommendations to improve your track</CardDescription>
                </CardHeader>
                <CardContent>
                  {analyzing ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="text-center space-y-2">
                        <div className="h-8 w-8 mx-auto border-2 border-primary border-t-transparent rounded-full animate-spin" />
                        <p className="text-sm text-muted-foreground">Analyzing audio...</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="p-3 bg-muted rounded-lg">
                        <h4 className="font-medium mb-1">Low End Balance</h4>
                        <p className="text-sm text-muted-foreground">
                          Your low end is well-balanced. Consider a slight high-pass filter at 30Hz on the master to
                          remove any sub-bass rumble.
                        </p>
                      </div>
                      <div className="p-3 bg-muted rounded-lg">
                        <h4 className="font-medium mb-1">Dynamic Range</h4>
                        <p className="text-sm text-muted-foreground">
                          Great dynamic range! Your track breathes well. To prepare for streaming, consider targeting
                          -14 LUFS for optimal loudness.
                        </p>
                      </div>
                      <div className="p-3 bg-muted rounded-lg">
                        <h4 className="font-medium mb-1">Stereo Imaging</h4>
                        <p className="text-sm text-muted-foreground">
                          Add some width to high frequencies with a stereo enhancer on non-bass elements for a more
                          spacious mix.
                        </p>
                      </div>

                      <Button className="w-full gap-2">
                        <Download className="h-4 w-4" />
                        Export Analysis Report
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
