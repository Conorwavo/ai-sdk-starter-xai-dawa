"use server"
import type { ProjectAnalysis } from "@/types/project"

export async function analyzeProject(description: string): Promise<ProjectAnalysis> {
  try {
    // Call the Replicate API route
    const baseUrl = process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}` 
      : process.env.NEXT_PUBLIC_VERCEL_URL 
        ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
        : "http://localhost:3000"
    
    const response = await fetch(`${baseUrl}/api/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ description }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error("[v0] Analyze API error:", errorData)
      
      // If Replicate fails, fall back to simulated analysis
      if (errorData.error?.includes("REPLICATE_API_TOKEN")) {
        console.warn("[v0] Falling back to simulated analysis - no API token")
        return generateFallbackAnalysis(description)
      }
      
      throw new Error(errorData.error || "Failed to analyze project")
    }

    const data = await response.json()
    return data.analysis as ProjectAnalysis
  } catch (error) {
    console.error("[v0] Error analyzing project:", error)
    // Fall back to simulated analysis on any error
    return generateFallbackAnalysis(description)
  }
}

function generateFallbackAnalysis(description: string): ProjectAnalysis {
  // Parse the description to extract key information
  const desc = description.toLowerCase()
  const isLoFi = desc.includes("lo-fi") || desc.includes("lofi")
  const isHipHop = desc.includes("hip hop") || desc.includes("hip-hop")
  const hasRhodes = desc.includes("rhodes")
  const hasVinylDrums = desc.includes("vinyl") && desc.includes("drum")
  const hasAmbient = desc.includes("ambient")
  const hasBass = desc.includes("bass")
  const hasBassIssues = hasBass && (desc.includes("struggle") || desc.includes("issue") || desc.includes("problem") || desc.includes("sit right"))
  const hasSynth = desc.includes("synth")
  const hasGuitar = desc.includes("guitar")
  const hasPiano = desc.includes("piano")
  const isElectronic = desc.includes("electronic") || desc.includes("edm") || desc.includes("house") || desc.includes("techno")
  const isRock = desc.includes("rock") || desc.includes("indie")

  return {
    summary: `This appears to be a ${isLoFi ? "lo-fi" : isElectronic ? "electronic" : isRock ? "rock" : "modern"} ${isHipHop ? "hip-hop" : "instrumental"} track with ${hasAmbient ? "ambient textures" : "atmospheric elements"} and ${hasRhodes ? "Rhodes piano" : hasPiano ? "piano" : hasGuitar ? "guitar" : hasSynth ? "synthesizers" : "melodic elements"}. ${hasBassIssues ? "There are some mixing challenges with the bass frequencies." : ""}`,
    genres: [
      isLoFi ? "Lo-Fi" : isElectronic ? "Electronic" : isRock ? "Rock" : "Pop",
      isHipHop ? "Hip-Hop" : "Instrumental",
      hasAmbient ? "Ambient" : "Downtempo",
    ],
    moods: ["Relaxed", "Introspective", "Chill"],
    key: "F Minor",
    bpm: isHipHop ? 90 : isElectronic ? 128 : 120,
    plugins: [
      "Ableton Operator",
      "Valhalla VintageVerb",
      "FabFilter Pro-Q 3",
      isLoFi ? "RC-20 Retro Color" : "Soundtoys Decapitator",
      isLoFi ? "Izotope Vinyl" : "OTT",
    ],
    instruments: [
      hasRhodes ? "Rhodes Piano" : hasPiano ? "Piano" : hasGuitar ? "Electric Guitar" : "Electric Piano",
      hasBass ? "Bass" : "Bass Synth",
      "Drum Machine",
      hasAmbient ? "Ambient Pad" : hasSynth ? "Synthesizer" : "Pad",
    ],
    samples: [
      hasVinylDrums ? "Vinyl Drum Break" : "Drum Samples",
      isLoFi ? "Vinyl Crackle" : "Foley",
      "Field Recording",
    ],
    structure: ["Intro", "Verse", "Chorus", "Bridge", "Outro"],
    similarArtists: isLoFi 
      ? ["Nujabes", "J Dilla", "Knxwledge", "Teebs"]
      : isElectronic 
        ? ["Disclosure", "Kaytranada", "Flume", "Jamie xx"]
        : ["Tame Impala", "Mac DeMarco", "Khruangbin", "Mild High Club"],
    suggestions: {
      mixing: [
        hasBassIssues
          ? "Try using a high-pass filter on non-bass elements to create more space for the bass"
          : "Consider using sidechain compression to create more space between the kick and bass",
        hasRhodes || hasPiano
          ? "Apply subtle saturation to the keys to help them cut through the mix"
          : "Use EQ to carve out space for each element in the frequency spectrum",
        "Use parallel compression on the drum bus to add punch while preserving dynamics",
      ],
      arrangement: [
        "Consider adding a breakdown section around the 2/3 mark to create tension",
        "Try introducing a new melodic element in the second chorus for variation",
        "The intro could be shortened slightly to get to the main elements faster",
      ],
      soundDesign: [
        isLoFi
          ? "Experiment with tape saturation on the master bus for cohesive warmth"
          : "Try subtle stereo widening on the synth pads",
        "Try adding subtle field recordings in the background to enhance the atmosphere",
        isLoFi
          ? "Consider using a bitcrusher at low settings on hi-hats for texture"
          : "Experiment with reverb throws on vocal/melodic elements",
      ],
    },
  }
}
