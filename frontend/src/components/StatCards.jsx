export default function StatCards({ history }) {
  const total = history.length;
  const highRisk = history.filter((item) => item.risk_label === "High Risk").length;
  const suspicious = history.filter((item) => item.risk_label === "Suspicious").length;

  const cards = [
    { label: "Total Analyses", value: total, color: "text-cyan-300" },
    { label: "Suspicious", value: suspicious, color: "text-amber-300" },
    { label: "High Risk", value: highRisk, color: "text-red-300" },
  ];

  return (
    <section className="grid sm:grid-cols-3 gap-4">
      {cards.map((card) => (
        <article key={card.label} className="glass-panel p-4 animate-pulseGlow">
          <p className="text-sm text-slate-400">{card.label}</p>
          <p className={`text-3xl font-bold mt-2 ${card.color}`}>{card.value}</p>
        </article>
      ))}
    </section>
  );
}
