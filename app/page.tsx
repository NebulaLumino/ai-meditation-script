"use client";

import { useState } from "react";

const FOCUS_OPTIONS = [
  "Stress Reduction & Relaxation",
  "Anxiety & Overwhelm",
  "Sleep & Rest",
  "Self-Compassion & Kindness",
  "Gratitude & Joy",
  "Focus & Concentration",
  "Breath Awareness",
  "Body Acceptance",
];

const EXPERIENCE_OPTIONS = ["Beginner", "Some Experience", "Experienced"];
const STYLE_OPTIONS = [
  "Guided Visualization",
  "Breath-Focused",
  "Body Scan",
  "Loving-Kindness",
  "Mindfulness of Sensations",
  "Mixed / All Styles",
];

export default function Home() {
  const [form, setForm] = useState({
    duration: "10",
    focus: "Stress Reduction & Relaxation",
    experience: "Beginner",
    style: "Guided Visualization",
    intention: "",
  });
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const generate = async () => {
    setLoading(true);
    setError("");
    setPlan("");

    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }
      setPlan(data.plan);
    } catch {
      setError("Failed to connect to the meditation service.");
    } finally {
      setLoading(false);
    }
  };

  const copyPlan = () => {
    navigator.clipboard.writeText(plan);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <header className="border-b border-violet-900/50 sticky top-0 z-10 bg-gray-900/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <span className="text-2xl">🧘</span>
          <div>
            <h1 className="text-lg font-bold text-white">AI Meditation Script Generator</h1>
            <p className="text-xs text-gray-400">Personalized mindfulness scripts · Powered by DeepSeek</p>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-4xl font-extrabold text-white">Find your calm, anytime 🕊️</h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            Customize your session and get a personalized guided meditation script you can read aloud or record.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-gray-800/60 rounded-2xl border border-violet-900/40 p-6 space-y-5">
            <h3 className="font-bold text-violet-400 text-sm uppercase tracking-wide">Session Setup</h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Duration (minutes)</label>
                <select
                  name="duration"
                  value={form.duration}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                >
                  {["5", "10", "15", "20", "30"].map((d) => <option key={d} value={d}>{d} min</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Experience Level</label>
                <select
                  name="experience"
                  value={form.experience}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                >
                  {EXPERIENCE_OPTIONS.map((e) => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Primary Focus</label>
              <select
                name="focus"
                value={form.focus}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
              >
                {FOCUS_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Style Preference</label>
              <select
                name="style"
                value={form.style}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
              >
                {STYLE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Personal Intention (optional)</label>
              <textarea
                name="intention"
                value={form.intention}
                onChange={handleChange}
                placeholder="e.g. I want to cultivate self-compassion, release tension from my shoulders..."
                rows={3}
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none transition-all"
              />
            </div>

            <button
              onClick={generate}
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? <span>⚙️ Creating your script...</span> : <span>🧘 Generate Meditation Script</span>}
            </button>

            {error && (
              <div className="bg-red-900/30 border border-red-800 rounded-xl px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )}
          </div>

          {/* Output */}
          <div>
            {plan ? (
              <div className="bg-gray-800/60 rounded-2xl border border-violet-900/40 overflow-hidden h-full">
                <div className="bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-4 flex items-center justify-between">
                  <h3 className="text-white font-bold text-sm">🧘 Your Meditation Script</h3>
                  <button
                    onClick={copyPlan}
                    className="text-xs text-white/90 hover:text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-all"
                  >
                    {copied ? "✅ Copied!" : "📋 Copy"}
                  </button>
                </div>
                <div className="px-6 py-5 overflow-y-auto max-h-[65vh]">
                  <pre className="text-gray-300 text-sm whitespace-pre-wrap" style={{ fontSize: "0.88rem", lineHeight: "1.85" }}>
                    {plan}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="bg-gray-800/60 rounded-2xl border border-violet-900/40 p-8 text-center h-full flex flex-col justify-center items-center">
                <span className="text-5xl mb-4">🧘</span>
                <p className="text-base font-medium text-gray-400">No script yet</p>
                <p className="text-xs text-gray-500 mt-1">Set your preferences and click Generate</p>
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-gray-600 mt-6 pb-4">
          AI Meditation Script Generator · {new Date().getFullYear()} · For personal use only
        </p>
      </div>
    </main>
  );
}
