import { useEffect, useState } from "react";
import AnalysisForm from "./components/AnalysisForm";
import AuthPanel from "./components/AuthPanel";
import HistoryList from "./components/HistoryList";
import RiskScore from "./components/RiskScore";
import Sidebar from "./components/Sidebar";
import StatCards from "./components/StatCards";
import TacticBreakdown from "./components/TacticBreakdown";
import {
  analyzeMessage,
  clearToken,
  fetchCurrentUser,
  fetchHistory,
  generateSimulation,
  hasToken,
  loginUser,
  registerUser,
  saveToken,
} from "./services/api";

export default function App() {
  const [history, setHistory] = useState([]);
  const [latestResult, setLatestResult] = useState(null);
  const [simulationMessage, setSimulationMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  async function loadHistory() {
    try {
      const data = await fetchHistory();
      setHistory(data);
    } catch {
      setError("Could not fetch history from backend.");
    }
  }

  async function loadCurrentUser() {
    try {
      const user = await fetchCurrentUser();
      setCurrentUser(user);
      return true;
    } catch {
      clearToken();
      setCurrentUser(null);
      return false;
    }
  }

  useEffect(() => {
    async function bootstrap() {
      if (!hasToken()) return;
      const valid = await loadCurrentUser();
      if (valid) {
        await loadHistory();
      }
    }
    bootstrap();
  }, []);

  async function handleRegister(username, password) {
    setLoading(true);
    setError("");
    try {
      await registerUser(username, password);
      const login = await loginUser(username, password);
      saveToken(login.access_token);
      await loadCurrentUser();
      await loadHistory();
    } catch (err) {
      setError(err.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(username, password) {
    setLoading(true);
    setError("");
    try {
      const result = await loginUser(username, password);
      saveToken(result.access_token);
      await loadCurrentUser();
      await loadHistory();
    } catch (err) {
      setError(err.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    clearToken();
    setCurrentUser(null);
    setLatestResult(null);
    setHistory([]);
    setSimulationMessage("");
  }

  async function handleAnalyze(message) {
    setLoading(true);
    setError("");
    try {
      const result = await analyzeMessage(message);
      setLatestResult(result);
      await loadHistory();
    } catch (err) {
      setError(err.message || "Analysis failed. Ensure backend is running.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSimulation(scenario) {
    setLoading(true);
    setError("");
    try {
      const result = await generateSimulation(scenario);
      setSimulationMessage(result.simulated_message);
    } catch (err) {
      setError(err.message || "Could not generate simulation.");
    } finally {
      setLoading(false);
    }
  }

  if (!currentUser) {
    return (
      <>
        <AuthPanel onRegister={handleRegister} onLogin={handleLogin} loading={loading} />
        {error && (
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 glass-panel p-3 text-sm text-red-300 border-red-400/40">
            {error}
          </div>
        )}
      </>
    );
  }

  return (
    <main className="min-h-screen bg-cyber-bg p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[260px_1fr] gap-6">
        <Sidebar />
        <section className="space-y-6">
          <header>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-3xl font-bold text-slate-100">AI Cyber Manipulation Dashboard</h2>
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-400">Signed in as {currentUser.username}</span>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-lg text-sm border border-cyber-border bg-slate-900 hover:bg-slate-800"
                >
                  Logout
                </button>
              </div>
            </div>
            <p className="text-slate-400 mt-2">
              Analyze phishing messages for psychological influence tactics.
            </p>
          </header>

          <StatCards history={history} />

          {error && <div className="glass-panel p-3 text-sm text-red-300 border-red-400/40">{error}</div>}

          <div className="grid xl:grid-cols-2 gap-5">
            <AnalysisForm onAnalyze={handleAnalyze} onSimulate={handleSimulation} loading={loading} />
            <div className="space-y-5">
              <RiskScore result={latestResult} />
              <TacticBreakdown result={latestResult} />
              {simulationMessage && (
                <section className="glass-panel p-5">
                  <h3 className="font-semibold text-slate-100 mb-2">Generated Awareness Simulation</h3>
                  <p className="text-sm text-slate-300">{simulationMessage}</p>
                </section>
              )}
            </div>
          </div>

          <HistoryList history={history} />
        </section>
      </div>
    </main>
  );
}
