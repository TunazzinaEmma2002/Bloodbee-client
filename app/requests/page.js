"use client";
import { useState } from "react";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import RequestCard from "@/components/RequestCard";
import { useFetch } from "@/lib/hooks";
import { api, GROUPS, DISTRICTS } from "@/lib/api";
import { useApp } from "@/components/Providers";

export default function Requests() {
  const { user, notify } = useApp();
  const [group, setGroup] = useState("");
  const { data, loading, reload } = useFetch(`/requests${group ? `?bloodGroup=${encodeURIComponent(group)}` : ""}`);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState({ patientName: "", bloodGroup: "", hospital: "", district: "", units: 1, contactPhone: "", note: "", urgent: false });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await api("/requests", { method: "POST", body: f });
      notify("Request posted. Donors can now see it.");
      setShow(false);
      reload();
    } catch (err) { notify(err.message, "err"); }
    setBusy(false);
  }
  return (
    <>
      <PageHead icon="fa-triangle-exclamation" eyebrow="Needs Blood" title="Blood Requests" sub="Patients and hospitals post here. If your group matches, tap I'm Available.">
        <div style={{ marginTop: "1.4rem" }}>
          {user ? <button className="btn btn-primary" onClick={() => setShow(!show)}><i className="fas fa-plus"></i> Post a Request</button> : <Link href="/login" className="btn btn-primary">Login to post a request</Link>}
        </div>
      </PageHead>
      <div className="container page-body">
        {show && (
          <form className="panel" onSubmit={submit}>
            <h3>New blood request</h3>
            <div className="form-row">
              <div className="form-group"><label htmlFor="rp">Patient name</label><input id="rp" value={f.patientName} onChange={set("patientName")} required /></div>
              <div className="form-group"><label htmlFor="rg">Blood group</label><select id="rg" value={f.bloodGroup} onChange={set("bloodGroup")} required><option value="">Select</option>{GROUPS.map((g) => <option key={g}>{g}</option>)}</select></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label htmlFor="rh">Hospital</label><input id="rh" value={f.hospital} onChange={set("hospital")} required /></div>
              <div className="form-group"><label htmlFor="rd">District</label><select id="rd" value={f.district} onChange={set("district")} required><option value="">Select</option>{DISTRICTS.map((g) => <option key={g}>{g}</option>)}</select></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label htmlFor="ru">Bags needed</label><input id="ru" type="number" min="1" max="10" value={f.units} onChange={set("units")} /></div>
              <div className="form-group"><label htmlFor="rc">Contact phone</label><input id="rc" placeholder="01XXXXXXXXX" value={f.contactPhone} onChange={set("contactPhone")} required /></div>
            </div>
            <div className="form-group"><label htmlFor="rn">Note (optional)</label><textarea id="rn" value={f.note} onChange={set("note")} /></div>
            <label className="check"><input type="checkbox" checked={f.urgent} onChange={set("urgent")} /> This is urgent (needed within 24 hours)</label>
            <button className="btn btn-primary" disabled={busy}>{busy ? "Posting…" : "Post Request"}</button>
          </form>
        )}
        <div className="chips">
          <button className={!group ? "on" : ""} onClick={() => setGroup("")}>All</button>
          {GROUPS.map((g) => <button key={g} className={group === g ? "on" : ""} onClick={() => setGroup(g)}>{g}</button>)}
        </div>
        <div className="req-grid">
          {loading && [1, 2, 3].map((i) => <div key={i} className="skeleton" />)}
          {data?.requests.map((r) => <RequestCard key={r._id} r={r} onChange={reload} />)}
        </div>
        {data && !data.requests.length && <div className="empty"><i className="fas fa-heart-circle-check"></i>No open requests{group ? ` for ${group}` : ""} right now.</div>}
      </div>
    </>
  );
}
