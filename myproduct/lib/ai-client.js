// NVIDIA NIM uses an OpenAI-compatible /chat/completions endpoint,
// not Anthropic's /v1/messages format. This wraps that difference away
// so the API routes don't need to know which provider is behind them.
//
// Docs: https://build.nvidia.com  (grab your key from there — "prototype" keys
// are the free/testing keys they hand out, rate-limited but fine for building).

const NVIDIA_BASE_URL = "https://integrate.api.nvidia.com/v1/chat/completions";

// A solid general-purpose instruct model on NVIDIA NIM. Swap this if you want
// to try another one from build.nvidia.com's model catalog.
const NVIDIA_MODEL = "meta/llama-3.1-70b-instruct";

export async function callNvidia(prompt, maxTokens = 1000) {
  const response = await fetch(NVIDIA_BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.NVIDIA_API_KEY}`,
    },
    body: JSON.stringify({
      model: NVIDIA_MODEL,
      messages: [{ role: "user", content: prompt }],
      max_tokens: maxTokens,
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`NVIDIA API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content ?? "";
}

export function parseJsonSafely(text) {
  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}
