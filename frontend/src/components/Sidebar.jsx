export default function Sidebar() {
  return (
    <aside className="glass-panel p-5 h-fit">
      <h1 className="text-xl font-bold text-cyan-300">PsyShield AI</h1>
      <p className="text-sm text-slate-400 mt-2">Cyberpsychology threat analysis platform</p>
      <nav className="mt-6 space-y-3 text-sm">
        <div className="px-3 py-2 rounded-lg bg-cyan-500/10 border border-cyan-400/20 text-cyan-200">
          Dashboard
        </div>
        <div className="px-3 py-2 rounded-lg text-slate-400 border border-transparent">Analysis History</div>
        <div className="px-3 py-2 rounded-lg text-slate-400 border border-transparent">Awareness Training</div>
      </nav>
    </aside>
  );
}
