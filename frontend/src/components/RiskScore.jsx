function getRiskStyles(label) {
  if (label === "High Risk") return "bg-red-500/20 text-red-300 border-red-400/30";
  if (label === "Suspicious") return "bg-amber-500/20 text-amber-300 border-amber-400/30";
  return "bg-emerald-500/20 text-emerald-300 border-emerald-400/30";
}

export default function RiskScore({ result }) {
  if (!result) return null;
  const percent = Math.round(result.risk_score * 100);

  return (
    <section className="glass-panel p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-slate-100">Risk Indicator</h3>
        <span className={`px-3 py-1 rounded-full border text-sm ${getRiskStyles(result.risk_label)}`}>
          {result.risk_label}
        </span>
      </div>
      <div>
        <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-3 rounded-full bg-gradient-to-r from-cyan-400 via-amber-400 to-red-500"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="text-sm text-slate-400 mt-2">{percent}% manipulation risk</p>
      </div>
      <p className="text-slate-200 text-sm">{result.explanation}</p>
    </section>
  );
}
