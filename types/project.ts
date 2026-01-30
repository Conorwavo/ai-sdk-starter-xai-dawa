export interface ProjectAnalysis {
  summary: string
  genres: string[]
  moods: string[]
  key: string
  bpm: number
  plugins: string[]
  instruments: string[]
  samples: string[]
  structure: string[]
  similarArtists: string[]
  suggestions: {
    mixing: string[]
    arrangement: string[]
    soundDesign: string[]
  }
}

export interface AudioAnalysis {
  duration: number
  peaks: number[]
  sampleRate: number
  fileName: string
}
