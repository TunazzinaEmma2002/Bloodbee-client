"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PageHead from "@/components/PageHead";
import ImageUpload from "@/components/ImageUpload";
import RequestCard from "@/components/RequestCard";
import { useFetch, fmtDate } from "@/lib/hooks";
import { api, GROUPS, DISTRICTS } from "@/lib/api";
import { useApp } from "@/components/Providers";

export default function Dashboard() {
  const { user, ready, setUser, notify } = useApp();
  const router = useRouter();
  const reqs = useFetch(user ? "/requests/mine" : null);
  const pays = useFetch(user ? "/payments/mine" : null);
  const [tab, setTab] = useState("requests");
  const [f, setF] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (ready && !user) router.replace("/login"); }, [ready, user, router]);
  useEffect(() => { if (user) setF({ name: user.name, phone: user.phone, gender: user.gender || "", dob: user.dob || "", bloodGroup: user.bloodGroup || "", district: user.district || "", area: user.area || "", bio: user.bio || "", avatar: user.avatar || "", available: user.available !== false }); }, [user]);
  if (!user || !f) return <div className="page-top container"><div className="skeleton" /></div>;

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  async function save(patch = f) {
    setBusy(true);
    try { const r = await api("/auth/me", { method: "PATCH", body: patch }); setUser(r.user); notify("Profile saved"); }
    catch (e) { notify(e.message, "err"); }
    setBusy(false);
  }
  const isDonor = user.role === "donor";

  return (
    <>
      <PageHead icon="fa-gauge" eyebrow="My Hive" title={`Hello, ${user.name.split(" ")[0]}`} sub={isDonor ? "Track your Honey Points, requests and payments." : "Manage your profile, requests and payments."} />
      <div className="container page-body">
        {user.role === "user" && (
          <div className="info-note" style={{ marginBottom: "1.2rem" }}>
            <i className="fas fa-hand-holding-heart"></i> Want to donate blood too? Open a separate <b>Donor account</b>. You can use the same email and phone.{" "}
            <Link href="/register?role=donor" className="btn btn-honey btn-sm" style={{ marginLeft: ".4rem" }}>Create Donor Account</Link>
          </div>
        )}
        <div className="stat-tiles">
          {isDonor && <div className="stat-tile"><b>{user.donations}</b><span>Donations</span></div>}
          {isDonor && <div className="stat-tile"><b style={{ color: "var(--honey-dark)" }}>{user.honeyPoints}</b><span>Honey Points</span></div>}
          <div className="stat-tile"><b>{reqs.data?.requests.length ?? "–"}</b><span>My requests</span></div>
          <div className="stat-tile"><b>{pays.data?.payments.length ?? "–"}</b><span>My payments</span></div>
        </div>
        <div className="dash-grid">
          <div className="panel">
            <h3>My profile</h3>
            <div className="profile-pic"><ImageUpload height={130} label="Add Photo" value={f.avatar} onDone={(url) => { setF({ ...f, avatar: url }); save({ avatar: url }); }} /></div>
            <div className="form-group"><label htmlFor="pn">Name</label><input id="pn" value={f.name} onChange={set("name")} /></div>
            <div className="form-group"><label htmlFor="pph">Phone</label><input id="pph" value={f.phone} onChange={set("phone")} /></div>
            {user.role !== "org" && (
              <div className="form-group"><label htmlFor="pg">Gender</label>
                <select id="pg" value={f.gender} onChange={set("gender")}>
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="prefer_not">Prefer not to say</option>
                </select>
              </div>
            )}
            {isDonor && <div className="form-group"><label htmlFor="pdob">Date of birth (age 18 to 59)</label><input id="pdob" type="date" value={f.dob} onChange={set("dob")} /></div>}
            {isDonor && <div className="form-group"><label htmlFor="pbg">Blood group</label><select id="pbg" value={f.bloodGroup} onChange={set("bloodGroup")}>{GROUPS.map((g) => <option key={g}>{g}</option>)}</select></div>}
            <div className="form-group"><label htmlFor="pd">District</label><select id="pd" value={f.district} onChange={set("district")}><option value="">Select</option>{DISTRICTS.map((g) => <option key={g}>{g}</option>)}</select></div>
            <div className="form-group"><label htmlFor="pa">Area</label><input id="pa" value={f.area} onChange={set("area")} /></div>
            {isDonor && <label className="check"><input type="checkbox" checked={f.available} onChange={set("available")} /> Show me in donor search (I am available)</label>}
            <button className="btn btn-primary btn-block" disabled={busy} onClick={() => save()}>{busy ? "Saving…" : "Save Profile"}</button>
          </div>
          <div>
            <div className="tabs">
              <button className={tab === "requests" ? "on" : ""} onClick={() => setTab("requests")}>My Requests</button>
              <button className={tab === "payments" ? "on" : ""} onClick={() => setTab("payments")}>My Payments</button>
            </div>
            {tab === "requests" && (
              <>
                <div className="req-grid">{reqs.data?.requests.map((r) => <RequestCard key={r._id} r={r} onChange={reqs.reload} />)}</div>
                {reqs.data && !reqs.data.requests.length && <div className="empty"><i className="fas fa-hand-holding-medical"></i>You have not posted a request. <Link href="/requests" style={{ color: "var(--blood)", fontWeight: 600 }}>Post one</Link></div>}
              </>
            )}
            {tab === "payments" && (
              <div className="panel"><div className="tbl-wrap"><table className="tbl"><thead><tr><th>Date</th><th>Method</th><th>Amount</th><th>TrxID</th><th>Status</th></tr></thead>
                <tbody>{pays.data?.payments.map((p) => <tr key={p._id}><td>{fmtDate(p.createdAt)}</td><td><span className={`pill pill-${p.method}`}>{p.method}</span></td><td>৳{p.amount}</td><td>{p.trxId}</td><td><span className={`pill pill-${p.status}`}>{p.status}</span></td></tr>)}</tbody></table></div>
                {pays.data && !pays.data.payments.length && <div className="empty" style={{ border: "none" }}>No payments yet. <Link href="/donate" style={{ color: "var(--blood)", fontWeight: 600 }}>Support BloodBee</Link></div>}</div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}