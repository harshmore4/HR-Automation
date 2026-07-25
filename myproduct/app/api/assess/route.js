import { scoreTraits, isComplete } from "@/lib/scoring";

export async function POST(req) {
  const { candidateId, responses } = await req.json();

  if (!isComplete(responses)) {
    return Response.json(
      { error: "Incomplete assessment", received: responses.length },
      { status: 400 }
    );
  }

  const traitScores = scoreTraits(responses);

  // TODO: write responses + traitScores to Supabase here
  // (assessment_responses table, then trait_scores table)

  return Response.json({ candidateId, traitScores });
}
