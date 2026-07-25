"use client";
import { useState } from "react";

export default function Home() {
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [mustHaveSkills, setMustHaveSkills] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  async function handleScreen(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobTitle,
          jobDescription,
          mustHaveSkills: mustHaveSkills.split(",").map((s) => s.trim()).filter(Boolean),
          resumeText,
        }),
      });
      const data = await res.json();
      if (data.error) setError(data.error);
      else setResult(data);
    } catch (err) {
      setError("Something went wrong. Check your ANTHROPIC_API_KEY is set.");
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#0B0D0E] text-[#EDEDEA] px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-baseline justify-between mb-1">
          <h1 className="text-3xl font-semibold tracking-tight">Screening Desk</h1>
          <a href="/assessment" className="text-sm text-[#8FBF9F] hover:underline">
            Take psychometric assessment →
          </a>
        </div>
        <p className="text-[#9A9A94] mb-10 text-sm">
          Paste a job and a resume. Claude scores the fit — a human still decides.
        </p>

        <form onSubmit={handleScreen} className="space-y-5">
          <div>
            <label className="block text-sm text-[#9A9A94] mb-1">Job title</label>
            <input
              className="w-full bg-[#15181A] border border-[#2A2E30] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#8FBF9F]"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="Social Media Marketing Intern"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-[#9A9A94] mb-1">Job description</label>
            <textarea
              className="w-full bg-[#15181A] border border-[#2A2E30] rounded-md px-3 py-2 text-sm h-24 focus:outline-none focus:border-[#8FBF9F]"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Manage Instagram/LinkedIn content, basic analytics, content calendar."
              required
            />
          </div>

          <div>
            <label className="block text-sm text-[#9A9A94] mb-1">Must-have skills (comma separated)</label>
            <input
              className="w-full bg-[#15181A] border border-[#2A2E30] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#8FBF9F]"
              value={mustHaveSkills}
              onChange={(e) => setMustHaveSkills(e.target.value)}
              placeholder="content creation, analytics, canva"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-[#9A9A94] mb-1">Candidate resume (paste text)</label>
            <textarea
              className="w-full bg-[#15181A] border border-[#2A2E30] rounded-md px-3 py-2 text-sm h-36 focus:outline-none focus:border-[#8FBF9F]"
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Managed a 10k-follower Instagram page, used Canva daily..."
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-[#8FBF9F] text-[#0B0D0E] font-medium rounded-md px-5 py-2.5 text-sm hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Screening…" : "Screen candidate"}
          </button>
        </form>

        {error && (
          <div className="mt-8 border border-red-900 bg-red-950/40 text-red-300 rounded-md p-4 text-sm">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-8 border border-[#2A2E30] rounded-lg p-6 space-y-4">
            <div className="flex gap-6">
              <div>
                <div className="text-2xl font-semibold text-[#8FBF9F]">{result.skills_match_score}</div>
                <div className="text-xs text-[#9A9A94]">Skills match</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-[#8FBF9F]">{result.experience_fit_score}</div>
                <div className="text-xs text-[#9A9A94]">Experience fit</div>
              </div>
            </div>
            <p className="text-sm text-[#D5D5D0]">{result.reasoning}</p>
            {result.matched_skills?.length > 0 && (
              <div>
                <div className="text-xs text-[#9A9A94] mb-1">Matched skills</div>
                <div className="flex flex-wrap gap-2">
                  {result.matched_skills.map((s) => (
                    <span key={s} className="text-xs bg-[#1B2A20] text-[#8FBF9F] px-2 py-1 rounded">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {result.missing_skills?.length > 0 && (
              <div>
                <div className="text-xs text-[#9A9A94] mb-1">Missing skills</div>
                <div className="flex flex-wrap gap-2">
                  {result.missing_skills.map((s) => (
                    <span key={s} className="text-xs bg-[#2A1B1B] text-[#C98B8B] px-2 py-1 rounded">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {result.red_flags?.length > 0 && (
              <div>
                <div className="text-xs text-[#9A9A94] mb-1">Flags for the recruiter to check</div>
                <ul className="text-sm text-[#D5D5D0] list-disc list-inside">
                  {result.red_flags.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
