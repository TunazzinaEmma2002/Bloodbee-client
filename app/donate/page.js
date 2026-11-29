"use client";
import { useState } from "react";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { useFetch, fmtDate } from "@/lib/hooks";
import { api } from "@/lib/api";
import { useApp } from "@/components/Providers";

const AMOUNTS = [100, 200, 500, 1000];

export default function Donate() {
  const { user, notify } = useApp();
  const info = useFetch("/payments/info");
  const mine = useFetch(user ? "/payments/mine" : null);
  const [f, setF] = useState({ method: "bkash", amount: 200, senderNumber: "", trxId: "", purpose: "fund", message: "" });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const number = info.data?.[f.method] || "…";

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await api("/payments", { method: "POST", body: { ...f, amount: Number(f.amount) } });
      notify("Thank you! We will verify your payment soon.");
      setF({ ...f, trxId: "", message: "" });
      mine.reload();
    } catch (er) { notify(er.message, "err"); }
    setBusy(false);
  }
  async function copy() { try { await navigator.clipboard.writeText(number); notify("Number copied"); } catch { notify(number); } }

  return (
    <>
      <PageHead icon="fa-heart" eyebrow="Support the Hive" title="Support BloodBee" sub="Your money pays for awareness campaigns, donor kits and emergency transport. Send via bKash or Nagad, then submit your TrxID." />
      <div className="container page-body">
        <div className="pay-grid">
          <div>
            <div className="pay-methods">
              <button type="button" className={`pay-method bkash${f.method === "bkash" ? " on" : ""}`} onClick={() => setF({ ...f, method: "bkash" })}><b style={{ color: "#E2136E" }}>bKash</b><span>Send Money</span></button>
              <button type="button" className={`pay-method nagad${f.method === "nagad" ? " on" : ""}`} onClick={() => setF({ ...f, method: "nagad" })}><b style={{ color: "#C96F00" }}>Nagad</b><span>Send Money</span></button>
            </div>
            <div className="pay-steps">
              <b>How to pay</b>
              <ol>
                <li>Open your {f.method === "bkash" ? "bKash" : "Nagad"} app and choose <b>Send Money</b>.</li>
                <li>Send to this number:
                  <div className="pay-number">{number} <button type="button" className="btn btn-outline btn-sm" onClick={copy}><i className="fas fa-copy"></i> Copy</button></div>
                </li>
                <li>Copy the <b>TrxID</b> from the confirmation SMS.</li>
                <li>Fill the form and submit. An admin verifies it within a day.</li>
              </ol>
            </div>
          </div>
          <div>
            {user ? (
              <form className="panel" onSubmit={submit}>
                <h3>I have sent the money</h3>
                <div className="chips">{AMOUNTS.map((a) => <button type="button" key={a} className={Number(f.amount) === a ? "on" : ""} onClick={() => setF({ ...f, amount: a })}>৳{a}</button>)}</div>
                <div className="form-row">
                  <div className="form-group"><label htmlFor="pa">Amount (BDT)</label><input id="pa" type="number" min="10" value={f.amount} onChange={set("amount")} required /></div>
                  <div className="form-group"><label htmlFor="pp">For</label><select id="pp" value={f.purpose} onChange={set("purpose")}><option value="fund">General fund</option><option value="campaign">Donation campaigns</option><option value="emergency">Emergency help</option></select></div>
                </div>
                <div className="form-row">
                  <div className="form-group"><label htmlFor="ps">Your {f.method === "bkash" ? "bKash" : "Nagad"} number</label><input id="ps" placeholder="01XXXXXXXXX" value={f.senderNumber} onChange={set("senderNumber")} required /></div>
                  <div className="form-group"><label htmlFor="pt">TrxID</label><input id="pt" placeholder="9AB3C4D5EF" value={f.trxId} onChange={set("trxId")} required /></div>
                </div>
                <div className="form-group"><label htmlFor="pm">Message (optional)</label><input id="pm" maxLength={200} value={f.message} onChange={set("message")} /></div>
                <button className="btn btn-primary btn-block" disabled={busy}>{busy ? "Submitting…" : "Submit Payment"}</button>
              </form>
            ) : (
              <div className="panel"><h3>Login to submit your payment</h3><p style={{ color: "var(--muted)", marginBottom: "1rem" }}>We need your account so we can thank you and track your payment.</p><Link href="/login" className="btn btn-primary">Login</Link></div>
            )}
          </div>
        </div>

        {user && mine.data?.payments?.length > 0 && (
          <div className="panel" style={{ marginTop: "2rem" }}>
            <h3>My payments</h3>
            <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Date</th><th>Method</th><th>Amount</th><th>TrxID</th><th>Status</th></tr></thead>
              <tbody>{mine.data.payments.map((p) => <tr key={p._id}><td>{fmtDate(p.createdAt)}</td><td><span className={`pill pill-${p.method}`}>{p.method}</span></td><td>৳{p.amount}</td><td>{p.trxId}</td><td><span className={`pill pill-${p.status}`}>{p.status}</span></td></tr>)}</tbody></table></div>
          </div>
        )}
      </div>
    </>
  );
}
