import { resumeMatchPrompt } from "@/lib/prompts";
import { callNvidia, parseJsonSafely } from "@/lib/ai-client";

export async function POST(req) {
  const { jobTitle, jobDescription, mustHaveSkills, resumeText } = await req.json();

  try {
    const text = await callNvidia(
      resumeMatchPrompt({ jobTitle, jobDescription, mustHaveSkills, resumeText })
    );
    const parsed = parseJsonSafely(text);
    return Response.json(parsed);
  } catch (err) {
    return Response.json(
      { error: err.message || "Failed to score candidate", raw: err.toString() },
      { status: 500 }
    );
  }
}
