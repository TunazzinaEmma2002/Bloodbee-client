"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/Providers";
import { GROUPS, DISTRICTS } from "@/lib/api";

export default function Register() {
  const { register, notify } = useApp();
  const router = useRouter();
  const [f, setF] = useState({ role: "donor", name: "", phone: "", email: "", password: "", bloodGroup: "", district: "", area: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    setBusy(true); setErr("");
    try { await register(f); notify("Welcome to the hive! 🐝"); router.push("/dashboard"); }
    catch (er) { setErr(er.message); }
    setBusy(false);
  }
  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <h1><i className="fas fa-user-plus" style={{ color: "var(--honey-dark)" }}></i> Join the Hive</h1>
        <p className="sub">Create your free account in a minute.</p>
        {err && <div className="form-error">{err}</div>}
        <div className="role-pick" role="group" aria-label="Account type">
          {[["donor", "I'm a Donor"], ["user", "I need blood"], ["org", "Organization"]].map(([v, l]) => (
            <button type="button" key={v} className={f.role === v ? "on" : ""} onClick={() => setF({ ...f, role: v })}>{l}</button>
          ))}
        </div>
        <div className="form-group"><label htmlFor="rn">{f.role === "org" ? "Organization name" : "Full name"}</label><input id="rn" value={f.name} onChange={set("name")} required /></div>
        <div className="form-row">
          <div className="form-group"><label htmlFor="rph">Phone</label><input id="rph" placeholder="01XXXXXXXXX" value={f.phone} onChange={set("phone")} required /></div>
          <div className="form-group"><label htmlFor="rem">Email</label><input id="rem" type="email" value={f.email} onChange={set("email")} required /></div>
        </div>
        <div className="form-group"><label htmlFor="rpw">Password (min 6)</label><input id="rpw" type="password" autoComplete="new-password" value={f.password} onChange={set("password")} required /></div>
        <div className="form-row">
          {f.role === "donor" && <div className="form-group"><label htmlFor="rbg">Blood group</label><select id="rbg" value={f.bloodGroup} onChange={set("bloodGroup")} required><option value="">Select</option>{GROUPS.map((g) => <option key={g}>{g}</option>)}</select></div>}
          <div className="form-group"><label htmlFor="rdi">District</label><select id="rdi" value={f.district} onChange={set("district")}><option value="">Select</option>{DISTRICTS.map((g) => <option key={g}>{g}</option>)}</select></div>
        </div>
        <div className="form-group"><label htmlFor="rar">Area / Upazila</label><input id="rar" value={f.area} onChange={set("area")} /></div>
        <button className="btn btn-honey btn-block" disabled={busy}>{busy ? "Creating…" : "Create Account"}</button>
        <p className="modal-switch">Already registered? <Link href="/login">Login</Link></p>
      </form>
    </div>
  );
}
