import { replicate } from "@/lib/replicate"
import { NextResponse } from "next/server"

export const maxDuration = 60

export async function POST(req: Request) {
  try {
    const { messages, projectContext } = await req.json()

    if (!process.env.REPLICATE_API_TOKEN) {
      return NextResponse.json(
        { error: "REPLICATE_API_TOKEN is not configured. Please add your Replicate API token in the Vars section." },
        { status: 500 }
      )
    }

    const systemPrompt = `You are an expert music production assistant specializing in Ableton Live. 
You help producers improve their music through mixing advice, arrangement suggestions, sound design tips, and creative ideas.

${projectContext ? `Current Project Context:\n${JSON.stringify(projectContext, null, 2)}\n\n` : ""}

Be helpful, specific, and technical when appropriate. Reference specific Ableton features, plugins, and techniques.
Keep responses concise but informative.`

    // Format messages for Llama
    const formattedMessages = messages
      .map((m: { role: string; content: string }) => 
        `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`
      )
      .join("\n\n")

    const output = await replicate.run("meta/llama-2-70b-chat", {
      input: {
        prompt: `${systemPrompt}\n\n${formattedMessages}\n\nAssistant:`,
        max_new_tokens: 1000,
        temperature: 0.7,
        top_p: 0.9,
      },
    })

    const responseText = Array.isArray(output) ? output.join("") : String(output)

    return NextResponse.json({ 
      message: {
        role: "assistant",
        content: responseText.trim()
      }
    })
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to get response" },
      { status: 500 }
    )
  }
}
