// Keep prompts asking for STRICT JSON so you can parse without regex.

export function resumeMatchPrompt({ jobTitle, jobDescription, mustHaveSkills, resumeText }) {
  return `You are an HR screening assistant. You do NOT make hire/reject decisions -
you produce a structured, evidence-based assessment for a human recruiter to review.

JOB TITLE: ${jobTitle}
JOB DESCRIPTION: ${jobDescription}
MUST-HAVE SKILLS: ${mustHaveSkills.join(", ")}

CANDIDATE RESUME:
${resumeText}

Return ONLY valid JSON, no preamble, no markdown fences, in this exact shape:
{
  "skills_match_score": <0-100 integer>,
  "experience_fit_score": <0-100 integer>,
  "matched_skills": [<strings>],
  "missing_skills": [<strings>],
  "reasoning": "<2-3 sentence plain-language explanation citing specific resume evidence>",
  "red_flags": [<strings, e.g. "employment gap 2023-2024 unexplained" - factual only, no speculation about the person>]
}

Rules:
- Base every claim strictly on resume text provided. Do not infer things not stated.
- red_flags must be factual and job-relevant only (e.g. missing required certification).
  Never include anything about the candidate's demographics, name-based inferences, or personal characteristics.
- This is a screening aid, not a decision. Do not include hire/reject recommendations.`;
}

export function candidateSummaryPrompt({ jobTitle, resumeScore, traitScores }) {
  return `You are writing a plain-language candidate summary for a human recruiter.
This summary informs but never replaces human judgment. Do NOT use clinical or
diagnostic language (no mentions of anxiety, disorders, mental health conditions).
Only describe workplace-relevant behavioral tendencies.

JOB TITLE: ${jobTitle}

RESUME/SKILLS ASSESSMENT:
${JSON.stringify(resumeScore, null, 2)}

BIG FIVE + EI TRAIT SCORES (1-5 scale, 5 = high):
${JSON.stringify(traitScores, null, 2)}

Return ONLY valid JSON, no preamble, no markdown fences:
{
  "summary": "<3-4 sentence plain-language synthesis combining skills fit and trait profile>",
  "recommend_for": "<short phrase, e.g. 'collaborative team roles, client-facing work'>",
  "interview_focus_areas": [<1-3 strings suggesting what the human interviewer should probe on>]
}`;
}

export function outreachDraftPrompt({ candidateName, jobTitle, stage }) {
  // stage: "invite_to_assessment" | "invite_to_interview" | "reject_polite"
  const stageInstructions = {
    invite_to_assessment: "Invite them to complete a short 8-minute screening assessment.",
    invite_to_interview: "Invite them to schedule a first-round interview.",
    reject_polite: "Politely decline, warm tone, leave door open for future roles.",
  };

  return `Draft a short, warm, professional email for a candidate named ${candidateName}
applying for ${jobTitle}. ${stageInstructions[stage]}
This is a DRAFT for human review before sending - do not imply it was sent already.
Keep it under 120 words. Return plain text only, no JSON, no subject line prefix like "Subject:".`;
}
