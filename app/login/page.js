"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/Providers";

function Inner() {
  const { login, notify } = useApp();
  const router = useRouter();
  const [f, setF] = useState({ identifier: "", password: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true); setErr("");
    try { const u = await login(f); notify(`Welcome back, ${u.name.split(" ")[0]}!`); router.push(u.role === "admin" ? "/admin" : "/dashboard"); }
    catch (er) { setErr(er.message); }
    setBusy(false);
  }
  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <h1><i className="fas fa-sign-in-alt" style={{ color: "var(--blood)" }}></i> Welcome Back</h1>
        <p className="sub">Login to contact donors, post requests and track your Honey Points.</p>
        {err && <div className="form-error">{err}</div>}
        <div className="form-group"><label htmlFor="li">Phone or Email</label><input id="li" autoComplete="username" placeholder="01XXXXXXXXX" value={f.identifier} onChange={(e) => setF({ ...f, identifier: e.target.value })} required /></div>
        <div className="form-group"><label htmlFor="lp">Password</label><input id="lp" type="password" autoComplete="current-password" placeholder="••••••••" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required /></div>
        <button className="btn btn-primary btn-block" disabled={busy}>{busy ? "Logging in…" : "Login"}</button>
        <p className="modal-switch">New to the hive? <Link href="/register">Join now</Link></p>
      </form>
    </div>
  );
}
export default function Page() { return <Suspense><Inner /></Suspense>; }
