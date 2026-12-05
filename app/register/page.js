"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp } from "@/components/Providers";
import { GROUPS, DISTRICTS } from "@/lib/api";

function Inner() {
  const { user, register, notify } = useApp();
  const router = useRouter();
  const params = useSearchParams();
  const wanted = params.get("role");
  const startRole = ["donor", "user", "org"].includes(wanted) ? wanted : "donor";
  // If a logged-in user comes here to become a donor, pre-fill the same details (same email and phone are allowed)
  const [f, setF] = useState({
    role: startRole, name: user?.name || "", phone: user?.phone || "", email: user?.email || "", password: "",
    gender: user?.gender || "", dob: "", bloodGroup: "", district: user?.district || "", area: user?.area || "",
  });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const iso = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  const now = new Date();
  const dobMax = iso(new Date(now.getFullYear() - 18, now.getMonth(), now.getDate()));
  const dobMin = iso(new Date(now.getFullYear() - 60, now.getMonth(), now.getDate() + 1));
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
        <h1><i className="fas fa-user-plus" style={{ color: "var(--honey-dark)" }}></i> {f.role === "donor" ? "Be a Bee!" : "Join the Hive"}</h1>
        <p className="sub">{f.role === "donor" ? "Be a Bee! Become a blood donor and save lives. Donors must be 18 or older and under 60." : "Create your free account in a minute."}</p>
        {user && user.role !== "donor" && f.role === "donor" && (
          <div className="info-note"><i className="fas fa-circle-info"></i> You are logged in as a <b>{user.role === "org" ? "organization" : "user"}</b>. To donate blood, open a separate <b>Donor account</b>. You can use the same email and phone.</div>
        )}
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
          {f.role !== "org" && (
            <div className="form-group"><label htmlFor="rg">Gender</label>
              <select id="rg" value={f.gender} onChange={set("gender")} required>
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="prefer_not">Prefer not to say</option>
              </select>
            </div>
          )}
          {f.role === "donor" && <div className="form-group"><label htmlFor="rbg">Blood group</label><select id="rbg" value={f.bloodGroup} onChange={set("bloodGroup")} required><option value="">Select</option>{GROUPS.map((g) => <option key={g}>{g}</option>)}</select></div>}
        </div>
        {f.role === "donor" && (
          <div className="form-group"><label htmlFor="rdob">Date of birth (age 18 to 59)</label>
            <input id="rdob" type="date" value={f.dob} onChange={set("dob")} min={dobMin} max={dobMax} required />
          </div>
        )}
        <div className="form-row">
          <div className="form-group"><label htmlFor="rdi">District</label><select id="rdi" value={f.district} onChange={set("district")}><option value="">Select</option>{DISTRICTS.map((g) => <option key={g}>{g}</option>)}</select></div>
          <div className="form-group"><label htmlFor="rar">Area / Upazila</label><input id="rar" value={f.area} onChange={set("area")} /></div>
        </div>
        <button className="btn btn-honey btn-block" disabled={busy}>{busy ? "Creating…" : f.role === "donor" ? "Be a Bee! 🐝" : "Create Account"}</button>
        <p className="modal-switch">Already registered? <Link href="/login">Login</Link></p>
      </form>
    </div>
  );
}
export default function Register() { return <Suspense><Inner /></Suspense>; }