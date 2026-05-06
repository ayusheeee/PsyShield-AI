import { useState } from "react";

export default function AnalysisForm({ onAnalyze, onSimulate, loading }) {
  const [message, setMessage] = useState("");
  const [scenario, setScenario] = useState("employee credential harvesting");

  return (
    <section className="glass-panel p-5 space-y-4">
      <h2 className="text-lg font-semibold text-slate-100">Analyze Suspicious Message</h2>
      <textarea
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        rows={7}
        placeholder="Paste suspicious email, SMS, or chat message here..."
        className="w-full rounded-xl border border-cyber-border bg-slate-900 p-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-400"
      />
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => onAnalyze(message)}
          disabled={loading || message.trim().length < 10}
          className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Run AI Analysis"}
        </button>
      </div>
      <div className="pt-2 border-t border-cyber-border space-y-3">
        <input
          value={scenario}
          onChange={(event) => setScenario(event.target.value)}
          className="w-full rounded-xl border border-cyber-border bg-slate-900 p-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          placeholder="Simulation scenario"
        />
        <button
          onClick={() => onSimulate(scenario)}
          disabled={loading}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-200 border border-cyber-border disabled:opacity-50"
        >
          Generate Similar Attack
        </button>
      </div>
    </section>
  );
}
