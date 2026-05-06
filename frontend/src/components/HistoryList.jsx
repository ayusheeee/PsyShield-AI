export default function HistoryList({ history }) {
  return (
    <section className="glass-panel p-5">
      <h3 className="font-semibold text-slate-100 mb-4">Recent Analysis History</h3>
      <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
        {history.length === 0 ? (
          <p className="text-sm text-slate-400">No analyses yet. Start by scanning a suspicious message.</p>
        ) : (
          history.map((item) => (
            <article key={item.id} className="rounded-xl border border-cyber-border p-3 bg-slate-900/50">
              <div className="flex justify-between items-center">
                <p className="text-sm text-slate-200 font-medium">{item.risk_label}</p>
                <p className="text-xs text-slate-500">{new Date(item.created_at).toLocaleString()}</p>
              </div>
              <p className="text-xs text-slate-400 mt-2 line-clamp-3">{item.message}</p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
