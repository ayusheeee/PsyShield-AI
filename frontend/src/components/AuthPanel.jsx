import { useState } from "react";

export default function AuthPanel({ onRegister, onLogin, loading }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <section className="min-h-screen flex items-center justify-center p-4 bg-cyber-bg">
      <div className="glass-panel w-full max-w-md p-6 space-y-4">
        <h1 className="text-2xl font-bold text-cyan-300">PsyShield AI</h1>
        <p className="text-sm text-slate-400">Sign in to keep your analysis history private.</p>
        <input
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Username"
          className="w-full rounded-xl border border-cyber-border bg-slate-900 p-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        />
        <input
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password (min 8 chars)"
          type="password"
          className="w-full rounded-xl border border-cyber-border bg-slate-900 p-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        />
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onLogin(username, password)}
            disabled={loading || !username || password.length < 8}
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold disabled:opacity-50"
          >
            Login
          </button>
          <button
            onClick={() => onRegister(username, password)}
            disabled={loading || !username || password.length < 8}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-200 border border-cyber-border disabled:opacity-50"
          >
            Register
          </button>
        </div>
      </div>
    </section>
  );
}
