"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Upload, Play, Pause, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface AudioWaveformProps {
  onAnalysisComplete?: (analysis: AudioAnalysis) => void
}

interface AudioAnalysis {
  duration: number
  peaks: number[]
  sampleRate: number
  fileName: string
}

export function AudioWaveform({ onAnalysisComplete }: AudioWaveformProps) {
  const [audioFile, setAudioFile] = useState<File | null>(null)
  const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [peaks, setPeaks] = useState<number[]>([])

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null)
  const animationFrameRef = useRef<number | null>(null)
  const startTimeRef = useRef<number>(0)

  // Initialize audio context
  useEffect(() => {
    audioContextRef.current = new AudioContext()
    return () => {
      audioContextRef.current?.close()
    }
  }, [])

  // Handle file upload
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setAudioFile(file)
    setIsPlaying(false)
    setCurrentTime(0)

    // Decode audio file
    const arrayBuffer = await file.arrayBuffer()
    const audioBuffer = await audioContextRef.current!.decodeAudioData(arrayBuffer)
    setAudioBuffer(audioBuffer)
    setDuration(audioBuffer.duration)

    // Extract peaks for waveform visualization
    const channelData = audioBuffer.getChannelData(0)
    const samples = 1000 // Number of visual points
    const blockSize = Math.floor(channelData.length / samples)
    const extractedPeaks: number[] = []

    for (let i = 0; i < samples; i++) {
      const start = blockSize * i
      let sum = 0
      for (let j = 0; j < blockSize; j++) {
        sum += Math.abs(channelData[start + j])
      }
      extractedPeaks.push(sum / blockSize)
    }

    setPeaks(extractedPeaks)

    // Call analysis callback
    onAnalysisComplete?.({
      duration: audioBuffer.duration,
      peaks: extractedPeaks,
      sampleRate: audioBuffer.sampleRate,
      fileName: file.name,
    })
  }

  // Draw waveform
  useEffect(() => {
    if (!canvasRef.current || peaks.length === 0) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const { width, height } = canvas
    const midHeight = height / 2

    // Clear canvas
    ctx.fillStyle = "hsl(var(--background))"
    ctx.fillRect(0, 0, width, height)

    // Draw waveform bars
    const barWidth = width / peaks.length
    const maxPeak = Math.max(...peaks)

    peaks.forEach((peak, i) => {
      const barHeight = (peak / maxPeak) * midHeight * 0.9
      const x = i * barWidth

      // Color bars based on playback position
      const progress = currentTime / duration
      const isPast = i / peaks.length < progress

      ctx.fillStyle = isPast ? "hsl(var(--primary))" : "hsl(var(--muted-foreground) / 0.3)"

      // Draw top bar
      ctx.fillRect(x, midHeight - barHeight, Math.max(barWidth - 1, 1), barHeight)
      // Draw bottom bar (mirror)
      ctx.fillRect(x, midHeight, Math.max(barWidth - 1, 1), barHeight)
    })

    // Draw playhead
    if (duration > 0) {
      const playheadX = (currentTime / duration) * width
      ctx.strokeStyle = "hsl(var(--primary))"
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(playheadX, 0)
      ctx.lineTo(playheadX, height)
      ctx.stroke()
    }
  }, [peaks, currentTime, duration])

  // Play/pause functionality
  const togglePlayback = () => {
    if (!audioBuffer || !audioContextRef.current) return

    if (isPlaying) {
      sourceNodeRef.current?.stop()
      setIsPlaying(false)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    } else {
      const source = audioContextRef.current.createBufferSource()
      source.buffer = audioBuffer
      source.connect(audioContextRef.current.destination)
      source.start(0, currentTime)
      sourceNodeRef.current = source
      startTimeRef.current = audioContextRef.current.currentTime - currentTime
      setIsPlaying(true)

      // Update playback position
      const updatePosition = () => {
        if (audioContextRef.current) {
          const elapsed = audioContextRef.current.currentTime - startTimeRef.current
          setCurrentTime(Math.min(elapsed, duration))

          if (elapsed >= duration) {
            setIsPlaying(false)
            setCurrentTime(0)
          } else {
            animationFrameRef.current = requestAnimationFrame(updatePosition)
          }
        }
      }
      updatePosition()

      source.onended = () => {
        setIsPlaying(false)
        setCurrentTime(0)
      }
    }
  }

  // Seek functionality
  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current || !duration) return

    const rect = canvasRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const clickProgress = x / rect.width
    const newTime = clickProgress * duration

    setCurrentTime(newTime)

    if (isPlaying) {
      sourceNodeRef.current?.stop()
      const source = audioContextRef.current!.createBufferSource()
      source.buffer = audioBuffer!
      source.connect(audioContextRef.current!.destination)
      source.start(0, newTime)
      sourceNodeRef.current = source
      startTimeRef.current = audioContextRef.current!.currentTime - newTime
    }
  }

  const clearAudio = () => {
    if (isPlaying) {
      sourceNodeRef.current?.stop()
    }
    setAudioFile(null)
    setAudioBuffer(null)
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(0)
    setPeaks([])
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <Card className="p-6 bg-card border-border">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Audio Waveform</h3>
          {audioFile && (
            <Button variant="ghost" size="sm" onClick={clearAudio}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {!audioFile ? (
          <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer hover:bg-accent/50 transition-colors">
            <div className="flex flex-col items-center justify-center gap-2">
              <Upload className="h-8 w-8 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Click to upload audio file</p>
              <p className="text-xs text-muted-foreground">MP3, WAV, OGG up to 50MB</p>
            </div>
            <input type="file" className="hidden" accept="audio/*" onChange={handleFileUpload} />
          </label>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="truncate flex-1">{audioFile.name}</span>
            </div>

            <div className="relative">
              <canvas
                ref={canvasRef}
                width={800}
                height={160}
                className="w-full h-40 rounded-lg cursor-pointer"
                onClick={handleCanvasClick}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button size="sm" onClick={togglePlayback} className="h-10 w-10 rounded-full p-0">
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
                </Button>
                <div className="text-sm font-mono text-muted-foreground">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
