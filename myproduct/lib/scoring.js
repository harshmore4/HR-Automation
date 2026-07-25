import { ALL_ITEMS } from "./items";

/**
 * responses: [{ item_id: "B5_E1", response_value: 4 }, ...]
 * returns: { extraversion: 3.75, agreeableness: 4.0, ... } on a 1-5 scale
 */
export function scoreTraits(responses) {
  const byTrait = {};

  for (const r of responses) {
    const item = ALL_ITEMS.find((i) => i.id === r.item_id);
    if (!item) continue;

    const value = item.reverse ? 6 - r.response_value : r.response_value;

    if (!byTrait[item.trait]) byTrait[item.trait] = [];
    byTrait[item.trait].push(value);
  }

  const result = {};
  for (const trait in byTrait) {
    const scores = byTrait[trait];
    result[trait] = +(scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2);
  }
  return result;
}

// Simple qualitative band for display - not a diagnostic label, just a UI helper
export function bandLabel(score) {
  if (score >= 4.0) return "High";
  if (score >= 3.0) return "Moderate";
  return "Low";
}

export function isComplete(responses) {
  return responses.length === ALL_ITEMS.length;
}
