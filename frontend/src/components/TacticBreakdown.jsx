const LABELS = {
  urgency: "Urgency",
  fear_manipulation: "Fear Manipulation",
  authority_pressure: "Authority Pressure",
  reward_bait: "Reward Bait",
  scarcity_tactics: "Scarcity Tactics",
  trust_exploitation: "Trust Exploitation",
};

export default function TacticBreakdown({ result }) {
  if (!result) return null;
  const entries = Object.entries(result.tactic_scores || {});

  return (
    <section className="glass-panel p-5">
      <h3 className="font-semibold text-slate-100 mb-4">Psychological Tactic Breakdown</h3>
      <div className="space-y-3">
        {entries.map(([key, value]) => (
          <div key={key}>
            <div className="flex justify-between text-sm text-slate-300">
              <span>{LABELS[key] || key}</span>
              <span>{Math.round(value * 100)}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 mt-1">
              <div className="h-2 rounded-full bg-cyan-400" style={{ width: `${Math.round(value * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
