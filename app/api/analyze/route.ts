import { replicate } from "@/lib/replicate"
import { NextResponse } from "next/server"

export const maxDuration = 60

export async function POST(req: Request) {
  try {
    const { description } = await req.json()

    if (!description) {
      return NextResponse.json(
        { error: "Description is required" },
        { status: 400 }
      )
    }

    if (!process.env.REPLICATE_API_TOKEN) {
      return NextResponse.json(
        { error: "REPLICATE_API_TOKEN is not configured. Please add your Replicate API token in the Vars section." },
        { status: 500 }
      )
    }

    const systemPrompt = `You are an expert music producer and audio engineer specializing in Ableton Live. 
Analyze the following music project description and provide detailed insights.

Return your analysis as a valid JSON object with this exact structure:
{
  "summary": "Brief 2-3 sentence summary of the project",
  "genres": ["genre1", "genre2", "genre3"],
  "moods": ["mood1", "mood2", "mood3"],
  "key": "Musical key (e.g., 'F Minor')",
  "bpm": 120,
  "plugins": ["plugin1", "plugin2", "plugin3", "plugin4", "plugin5"],
  "instruments": ["instrument1", "instrument2", "instrument3", "instrument4"],
  "samples": ["sample type 1", "sample type 2", "sample type 3"],
  "structure": ["section1", "section2", "section3", "section4", "section5"],
  "similarArtists": ["artist1", "artist2", "artist3", "artist4"],
  "suggestions": {
    "mixing": ["suggestion1", "suggestion2", "suggestion3"],
    "arrangement": ["suggestion1", "suggestion2", "suggestion3"],
    "soundDesign": ["suggestion1", "suggestion2", "suggestion3"]
  }
}

Be specific and detailed based on what the user describes. Infer plugins, samples, and techniques commonly used in the described genre/style.`

    const output = await replicate.run("meta/llama-2-70b-chat", {
      input: {
        prompt: `${systemPrompt}\n\nProject Description: ${description}\n\nJSON Analysis:`,
        max_new_tokens: 2000,
        temperature: 0.7,
        top_p: 0.9,
      },
    })

    // Replicate returns an array of strings for streaming models
    const responseText = Array.isArray(output) ? output.join("") : String(output)
    
    console.log("[v0] Replicate raw response:", responseText.substring(0, 500))

    // Try to extract JSON from the response
    let analysis
    try {
      // Find JSON in the response (it might have text before/after)
      const jsonMatch = responseText.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        analysis = JSON.parse(jsonMatch[0])
      } else {
        throw new Error("No JSON found in response")
      }
    } catch (parseError) {
      console.error("[v0] Failed to parse Replicate response:", parseError)
      // Return a structured error response
      return NextResponse.json(
        { 
          error: "Failed to parse AI response", 
          rawResponse: responseText.substring(0, 1000) 
        },
        { status: 500 }
      )
    }

    return NextResponse.json({ analysis })
  } catch (error) {
    console.error("[v0] API error:", error)
    return NextResponse.json(
      { 
        error: error instanceof Error ? error.message : "Failed to analyze project",
        details: String(error)
      },
      { status: 500 }
    )
  }
}
