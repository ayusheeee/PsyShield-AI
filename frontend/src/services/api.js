const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

function getAuthHeaders() {
  const token = localStorage.getItem("psyshield_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function parseJson(response, fallbackMessage) {
  if (!response.ok) {
    let detail = fallbackMessage;
    try {
      const body = await response.json();
      detail = body.detail || fallbackMessage;
    } catch {
      detail = fallbackMessage;
    }
    throw new Error(detail);
  }
  return response.json();
}

export function saveToken(token) {
  localStorage.setItem("psyshield_token", token);
}

export function clearToken() {
  localStorage.removeItem("psyshield_token");
}

export function hasToken() {
  return Boolean(localStorage.getItem("psyshield_token"));
}

export async function registerUser(username, password) {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return parseJson(response, "Unable to register user.");
}

export async function loginUser(username, password) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return parseJson(response, "Unable to log in.");
}

export async function fetchCurrentUser() {
  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  return parseJson(response, "Unable to fetch current user.");
}

export async function analyzeMessage(message) {
  const response = await fetch(`${API_BASE_URL}/analysis`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify({ message }),
  });
  return parseJson(response, "Unable to analyze message.");
}

export async function fetchHistory() {
  const response = await fetch(`${API_BASE_URL}/analysis/history`, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  return parseJson(response, "Unable to load analysis history.");
}

export async function generateSimulation(scenario) {
  const response = await fetch(`${API_BASE_URL}/simulation`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ scenario }),
  });
  if (!response.ok) {
    throw new Error("Unable to generate simulation.");
  }
  return response.json();
}
