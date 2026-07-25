"use client";
import { useState } from "react";
import { ALL_ITEMS } from "@/lib/items";

export default function Assessment() {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  function setAnswer(itemId, value) {
    setAnswers((prev) => ({ ...prev, [itemId]: value }));
  }

  const complete = Object.keys(answers).length === ALL_ITEMS.length;

  async function submit() {
    setLoading(true);
    const responses = Object.entries(answers).map(([item_id, response_value]) => ({
      item_id,
      response_value,
    }));
    const res = await fetch("/api/assess", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ candidateId: "demo-candidate", responses }),
    });
    const data = await res.json();
    setResult(data);
    setLoading(false);
  }

  const scale = [
    { v: 1, label: "Strongly disagree" },
    { v: 2, label: "Disagree" },
    { v: 3, label: "Neutral" },
    { v: 4, label: "Agree" },
    { v: 5, label: "Strongly agree" },
  ];

  return (
    <main className="min-h-screen bg-[#0B0D0E] text-[#EDEDEA] px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <a href="/" className="text-sm text-[#8FBF9F] hover:underline">← Back to screening desk</a>
        <h1 className="text-3xl font-semibold tracking-tight mt-3 mb-2">Quick self-assessment</h1>
        <p className="text-[#9A9A94] text-sm mb-2">
          8 minutes. Answer honestly — there are no right answers. This informs the recruiter
          alongside your resume; it never makes the decision on its own.
        </p>
        <p className="text-[#6B6B65] text-xs mb-10">
          Your responses are stored securely and used only for this application.
        </p>

        {!result && (
          <div className="space-y-6">
            {ALL_ITEMS.map((item, idx) => (
              <div key={item.id} className="border border-[#2A2E30] rounded-lg p-4">
                <div className="text-sm mb-3">
                  <span className="text-[#6B6B65] mr-2">{idx + 1}.</span>
                  {item.text}
                </div>
                <div className="flex gap-2">
                  {scale.map((s) => (
                    <button
                      key={s.v}
                      onClick={() => setAnswer(item.id, s.v)}
                      className={`flex-1 text-xs py-2 rounded border transition ${
                        answers[item.id] === s.v
                          ? "bg-[#8FBF9F] text-[#0B0D0E] border-[#8FBF9F]"
                          : "border-[#2A2E30] text-[#9A9A94] hover:border-[#8FBF9F]"
                      }`}
                    >
                      {s.v}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <button
              onClick={submit}
              disabled={!complete || loading}
              className="bg-[#8FBF9F] text-[#0B0D0E] font-medium rounded-md px-5 py-2.5 text-sm hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              {loading ? "Scoring…" : complete ? "Submit assessment" : `${Object.keys(answers).length}/${ALL_ITEMS.length} answered`}
            </button>
          </div>
        )}

        {result && !result.error && (
          <div className="border border-[#2A2E30] rounded-lg p-6 space-y-3">
            <h2 className="font-medium mb-2">Your trait scores</h2>
            {Object.entries(result.traitScores).map(([trait, score]) => (
              <div key={trait} className="flex items-center justify-between text-sm">
                <span className="capitalize text-[#D5D5D0]">{trait.replace("_", " ")}</span>
                <span className="text-[#8FBF9F] font-medium">{score} / 5</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
