"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PageHead from "@/components/PageHead";
import { useFetch, fmtDate } from "@/lib/hooks";
import { api, DISTRICTS } from "@/lib/api";
import { useApp } from "@/components/Providers";

export default function Admin() {
  const { user, ready, notify } = useApp();
  const router = useRouter();
  const ok = user?.role === "admin";
  const [tab, setTab] = useState("payments");
  const ov = useFetch(ok ? "/admin/overview" : null);
  const pays = useFetch(ok ? "/admin/payments" : null);
  const users = useFetch(ok ? "/admin/users" : null);
  const banks = useFetch(ok ? "/banks" : null);
  const [b, setB] = useState({ name: "", area: "", district: "", phone: "", groups: "", note: "", mapUrl: "" });

  useEffect(() => { if (ready && !ok) router.replace("/"); }, [ready, ok, router]);
  if (!ok) return <div className="page-top container"><div className="skeleton" /></div>;

  async function act(fn, msg, reloads) {
    try { await fn(); notify(msg); reloads.forEach((r) => r()); } catch (e) { notify(e.message, "err"); }
  }
  const setPay = (p, status) => act(() => api(`/admin/payments/${p._id}`, { method: "PATCH", body: { status } }), `Payment ${status}`, [pays.reload, ov.reload]);
  const patchUser = (u, body, msg) => act(() => api(`/admin/users/${u._id}`, { method: "PATCH", body }), msg, [users.reload]);
  const donated = (u) => act(() => api(`/admin/users/${u._id}/donation`, { method: "POST" }), `+50 Honey Points for ${u.name}`, [users.reload]);
  const delUser = (u) => act(() => api(`/admin/users/${u._id}`, { method: "DELETE" }), "User deleted", [users.reload, ov.reload]);
  const addBank = (e) => { e.preventDefault(); act(() => api("/banks", { method: "POST", body: b }), "Blood bank added", [banks.reload]).then(() => setB({ name: "", area: "", district: "", phone: "", groups: "", note: "", mapUrl: "" })); };
  const delBank = (x) => act(() => api(`/banks/${x._id}`, { method: "DELETE" }), "Blood bank deleted", [banks.reload]);

  const o = ov.data;
  return (
    <>
      <PageHead icon="fa-shield-halved" eyebrow="Admin" title="Admin Panel" sub="Verify payments, manage donors and blood banks." />
      <div className="container page-body">
        <div className="stat-tiles">
          <div className="stat-tile"><b>{o?.pendingPayments ?? "–"}</b><span>Payments to verify</span></div>
          <div className="stat-tile"><b>{o?.users ?? "–"}</b><span>Users</span></div>
          <div className="stat-tile"><b>{o?.donors ?? "–"}</b><span>Donors</span></div>
          <div className="stat-tile"><b>{o?.openRequests ?? "–"}</b><span>Open requests</span></div>
        </div>
        <div className="tabs">
          {[["payments", "Payments"], ["users", "Users"], ["banks", "Blood Banks"]].map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}
        </div>

        {tab === "payments" && (
          <div className="panel"><div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Date</th><th>User</th><th>Method</th><th>Amount</th><th>Sender</th><th>TrxID</th><th>Status</th><th></th></tr></thead>
            <tbody>{pays.data?.payments.map((p) => (
              <tr key={p._id}><td>{fmtDate(p.createdAt)}</td><td>{p.userName}</td><td><span className={`pill pill-${p.method}`}>{p.method}</span></td><td>৳{p.amount}</td><td>{p.senderNumber}</td><td>{p.trxId}</td><td><span className={`pill pill-${p.status}`}>{p.status}</span></td>
                <td><div className="row-gap">{p.status !== "verified" && <button className="btn btn-honey btn-sm" onClick={() => setPay(p, "verified")}>Verify</button>}{p.status === "pending" && <button className="btn btn-outline btn-sm" onClick={() => setPay(p, "rejected")}>Reject</button>}</div></td></tr>
            ))}</tbody></table></div>
            {pays.data && !pays.data.payments.length && <div className="empty" style={{ border: "none" }}>No payments submitted yet.</div>}</div>
        )}

        {tab === "users" && (
          <div className="panel"><div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Name</th><th>Role</th><th>Group</th><th>Phone</th><th>Donations</th><th>Verified</th><th></th></tr></thead>
            <tbody>{users.data?.users.map((u) => (
              <tr key={u._id}><td>{u.name}<br /><small style={{ color: "var(--muted)" }}>{u.email}</small></td>
                <td><select aria-label="Role" value={u.role} onChange={(e) => patchUser(u, { role: e.target.value }, "Role updated")} className="search-input" style={{ padding: ".3rem .5rem" }}>{["user", "donor", "org", "admin"].map((r) => <option key={r}>{r}</option>)}</select></td>
                <td>{u.bloodGroup || "–"}</td><td>{u.phone}</td><td>{u.donations} · {u.honeyPoints} pts</td>
                <td><input type="checkbox" aria-label="Verified" checked={!!u.verified} onChange={(e) => patchUser(u, { verified: e.target.checked }, "Updated")} /></td>
                <td><div className="row-gap">{u.role === "donor" && <button className="btn btn-honey btn-sm" onClick={() => donated(u)}>+ Donation</button>}{u._id !== user._id && <button className="btn btn-outline btn-sm" aria-label="Delete user" onClick={() => delUser(u)}><i className="fas fa-trash"></i></button>}</div></td></tr>
            ))}</tbody></table></div></div>
        )}

        {tab === "banks" && (
          <>
            <form className="panel" onSubmit={addBank}>
              <h3>Add blood bank</h3>
              <div className="form-row">
                <div className="form-group"><label htmlFor="bn">Name</label><input id="bn" value={b.name} onChange={(e) => setB({ ...b, name: e.target.value })} required /></div>
                <div className="form-group"><label htmlFor="ba">Area</label><input id="ba" value={b.area} onChange={(e) => setB({ ...b, area: e.target.value })} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label htmlFor="bd">District</label><select id="bd" value={b.district} onChange={(e) => setB({ ...b, district: e.target.value })} required><option value="">Select</option>{DISTRICTS.map((d) => <option key={d}>{d}</option>)}</select></div>
                <div className="form-group"><label htmlFor="bp">Phone</label><input id="bp" value={b.phone} onChange={(e) => setB({ ...b, phone: e.target.value })} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label htmlFor="bg">Groups (comma separated)</label><input id="bg" placeholder="O+, A+, B+" value={b.groups} onChange={(e) => setB({ ...b, groups: e.target.value })} /></div>
                <div className="form-group"><label htmlFor="bo">Note</label><input id="bo" value={b.note} onChange={(e) => setB({ ...b, note: e.target.value })} /></div>
              </div>
              <div className="form-group"><label htmlFor="bm">Google Maps link (optional)</label><input id="bm" placeholder="https://maps.app.goo.gl/..." value={b.mapUrl} onChange={(e) => setB({ ...b, mapUrl: e.target.value })} /></div>
              <button className="btn btn-primary">Add Blood Bank</button>
            </form>
            <div className="panel"><div className="tbl-wrap"><table className="tbl"><thead><tr><th>Name</th><th>District</th><th>Groups</th><th></th></tr></thead>
              <tbody>{banks.data?.banks.map((x) => <tr key={x._id}><td>{x.name}</td><td>{x.district}</td><td>{x.groups?.join(", ")}</td><td><button className="btn btn-outline btn-sm" aria-label="Delete bank" onClick={() => delBank(x)}><i className="fas fa-trash"></i></button></td></tr>)}</tbody></table></div></div>
          </>
        )}
      </div>
    </>
  );
}