import Replicate from "replicate"

if (!process.env.REPLICATE_API_TOKEN) {
  console.warn("[v0] Warning: REPLICATE_API_TOKEN is not set")
}

export const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
})

export type ReplicateModel = 
  | "meta/llama-2-70b-chat"
  | "meta/llama-3-70b-instruct" 
  | "mistralai/mixtral-8x7b-instruct-v0.1"
  | string

export async function runReplicateModel(
  model: ReplicateModel,
  input: Record<string, unknown>
): Promise<string> {
  try {
    const output = await replicate.run(model as `${string}/${string}`, {
      input,
    })
    
    // Replicate returns different formats depending on the model
    if (Array.isArray(output)) {
      return output.join("")
    }
    if (typeof output === "string") {
      return output
    }
    return JSON.stringify(output)
  } catch (error) {
    console.error("[v0] Replicate API error:", error)
    throw error
  }
}
