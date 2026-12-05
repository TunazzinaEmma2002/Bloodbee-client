"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "@/lib/api";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export default function Providers({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState(null);
  const [theme, setThemeState] = useState("light");
  useEffect(() => { setThemeState(document.documentElement.dataset.theme === "dark" ? "dark" : "light"); }, []);
  const toggleTheme = useCallback(() => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("bb_theme", next); } catch {}
    setThemeState(next);
  }, []);

  const notify = useCallback((msg, type = "ok") => {
    setToast({ msg, type, k: Date.now() });
  }, []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(t);
  }, [toast]);

  const refresh = useCallback(async () => {
    try {
      const d = await api("/auth/me");
      setUser(d.user);
    } catch {
      setUser(null);
    }
    setReady(true);
  }, []);
  useEffect(() => { refresh(); }, [refresh]);

  async function authCall(kind, body) {
    const res = await fetch(`/api/auth/${kind}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) { const err = new Error(d.error || "Something went wrong"); err.roles = d.roles; throw err; }
    setUser(d.user);
    return d.user;
  }
  const login = (b) => authCall("login", b);
  const register = (b) => authCall("register", b);
  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  }

  return (
    <Ctx.Provider value={{ user, setUser, ready, login, register, logout, refresh, notify, theme, toggleTheme }}>
      {children}
      {toast && <div key={toast.k} className={`toast toast-${toast.type}`} role="status">{toast.msg}</div>}
    </Ctx.Provider>
  );
}