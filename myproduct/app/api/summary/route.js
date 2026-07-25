import { candidateSummaryPrompt } from "@/lib/prompts";
import { callNvidia, parseJsonSafely } from "@/lib/ai-client";

export async function POST(req) {
  const { jobTitle, resumeScore, traitScores } = await req.json();

  try {
    const text = await callNvidia(
      candidateSummaryPrompt({ jobTitle, resumeScore, traitScores }),
      600
    );
    const parsed = parseJsonSafely(text);
    return Response.json(parsed);
  } catch (err) {
    return Response.json(
      { error: err.message || "Failed to generate summary", raw: err.toString() },
      { status: 500 }
    );
  }
}
