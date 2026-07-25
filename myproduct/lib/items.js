// Source: International Personality Item Pool (IPIP) - public domain, free for commercial use.
// This is the IPIP-20 mini-markers set (4 items per Big Five trait) + a short trait-EI scale.
// "reverse: true" items must be scored as (6 - response) before averaging.
// Likert scale: 1 = Strongly Disagree, 5 = Strongly Agree

export const BIG_FIVE_ITEMS = [
  // Extraversion
  { id: "B5_E1", trait: "extraversion", text: "I am the life of the party.", reverse: false },
  { id: "B5_E2", trait: "extraversion", text: "I don't talk a lot.", reverse: true },
  { id: "B5_E3", trait: "extraversion", text: "I feel comfortable around people.", reverse: false },
  { id: "B5_E4", trait: "extraversion", text: "I keep in the background.", reverse: true },

  // Agreeableness
  { id: "B5_A1", trait: "agreeableness", text: "I sympathize with others' feelings.", reverse: false },
  { id: "B5_A2", trait: "agreeableness", text: "I am not interested in other people's problems.", reverse: true },
  { id: "B5_A3", trait: "agreeableness", text: "I feel others' emotions.", reverse: false },
  { id: "B5_A4", trait: "agreeableness", text: "I am not really interested in others.", reverse: true },

  // Conscientiousness
  { id: "B5_C1", trait: "conscientiousness", text: "I get chores done right away.", reverse: false },
  { id: "B5_C2", trait: "conscientiousness", text: "I often forget to put things back in their proper place.", reverse: true },
  { id: "B5_C3", trait: "conscientiousness", text: "I like order.", reverse: false },
  { id: "B5_C4", trait: "conscientiousness", text: "I make a mess of things.", reverse: true },

  // Emotional Stability (reverse of Neuroticism)
  { id: "B5_N1", trait: "emotional_stability", text: "I am relaxed most of the time.", reverse: false },
  { id: "B5_N2", trait: "emotional_stability", text: "I get stressed out easily.", reverse: true },
  { id: "B5_N3", trait: "emotional_stability", text: "I seldom feel blue.", reverse: false },
  { id: "B5_N4", trait: "emotional_stability", text: "I worry about things.", reverse: true },

  // Openness
  { id: "B5_O1", trait: "openness", text: "I have a vivid imagination.", reverse: false },
  { id: "B5_O2", trait: "openness", text: "I am not interested in abstract ideas.", reverse: true },
  { id: "B5_O3", trait: "openness", text: "I have excellent ideas.", reverse: false },
  { id: "B5_O4", trait: "openness", text: "I do not have a good imagination.", reverse: true },
];

// Short trait-EI scale (self-report, workplace-framed). Not a clinical instrument.
// Adapted item style from published trait-EI research; write your own final wording
// before shipping to avoid copying any single copyrighted instrument verbatim.
export const EI_ITEMS = [
  { id: "EI1", trait: "ei_composite", text: "I can tell how a coworker is feeling even when they don't say it directly.", reverse: false },
  { id: "EI2", trait: "ei_composite", text: "When I'm frustrated at work, I can calm myself down without it affecting my behavior.", reverse: false },
  { id: "EI3", trait: "ei_composite", text: "I find it hard to control my temper under pressure.", reverse: true },
  { id: "EI4", trait: "ei_composite", text: "I adjust how I communicate depending on who I'm talking to.", reverse: false },
  { id: "EI5", trait: "ei_composite", text: "I struggle to understand why people react the way they do.", reverse: true },
  { id: "EI6", trait: "ei_composite", text: "I stay composed when a plan falls apart at the last minute.", reverse: false },
];

export const ALL_ITEMS = [...BIG_FIVE_ITEMS, ...EI_ITEMS];
