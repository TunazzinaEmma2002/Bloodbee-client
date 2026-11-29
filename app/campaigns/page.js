"use client";
import { useState } from "react";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import ImageUpload from "@/components/ImageUpload";
import { useFetch, fmtDate } from "@/lib/hooks";
import { api, DISTRICTS, uploadImage } from "@/lib/api";
import { useApp } from "@/components/Providers";

export default function Campaigns() {
  const { user, notify } = useApp();
  const { data, loading, reload } = useFetch("/campaigns");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState({ title: "", organizer: "", district: "", date: "", time: "", venue: "", description: "", banner: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const canCreate = user && ["admin", "org"].includes(user.role);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try { await api("/campaigns", { method: "POST", body: f }); notify("Campaign published"); setShow(false); reload(); }
    catch (err) { notify(err.message, "err"); }
    setBusy(false);
  }
  async function join(c) {
    if (!user) return notify("Please login to register", "err");
    try { const r = await api(`/campaigns/${c._id}/join`, { method: "POST" }); notify(r.joined ? "You are registered!" : "Registration cancelled"); reload(); }
    catch (e) { notify(e.message, "err"); }
  }
    async function changeBanner(c, file) {
    if (!file) return;
    try {
      notify("Uploading…");
      const url = await uploadImage(file);
      await api(`/campaigns/${c._id}`, { method: "PATCH", body: { banner: url } });
      notify("Banner updated");
      reload();
    } catch (e) { notify(e.message, "err"); }
  }
  async function del(c) {
    try { await api(`/campaigns/${c._id}`, { method: "DELETE" }); notify("Campaign deleted"); reload(); }
    catch (e) { notify(e.message, "err"); }
  }
  return (
    <>
      <PageHead icon="fa-bullhorn" eyebrow="For Organizations" title="Upcoming Donation Campaigns" sub="NGOs, hospitals and companies list donation drives here and reach ready donors.">
        {canCreate && <div style={{ marginTop: "1.4rem" }}><button className="btn btn-primary" onClick={() => setShow(!show)}><i className="fas fa-plus"></i> Create Campaign</button></div>}
        {!user && <div style={{ marginTop: "1.4rem" }}><Link href="/register" className="btn btn-honey">Register your organization</Link></div>}
      </PageHead>
      <div className="container page-body">
        {show && (
          <form className="panel" onSubmit={submit}>
            <h3>New campaign</h3>
            <div className="form-row">
              <div className="form-group"><label htmlFor="ct">Title</label><input id="ct" value={f.title} onChange={set("title")} required /></div>
              <div className="form-group"><label htmlFor="co">Organizer</label><input id="co" placeholder={user?.name} value={f.organizer} onChange={set("organizer")} /></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label htmlFor="cd">Date</label><input id="cd" type="date" value={f.date} onChange={set("date")} required /></div>
              <div className="form-group"><label htmlFor="ci">Time</label><input id="ci" placeholder="9 AM – 5 PM" value={f.time} onChange={set("time")} /></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label htmlFor="cs">District</label><select id="cs" value={f.district} onChange={set("district")} required><option value="">Select</option>{DISTRICTS.map((d) => <option key={d}>{d}</option>)}</select></div>
              <div className="form-group"><label htmlFor="cv">Venue</label><input id="cv" value={f.venue} onChange={set("venue")} /></div>
            </div>
            <div className="form-group"><label htmlFor="cx">Description</label><textarea id="cx" value={f.description} onChange={set("description")} /></div>
            <div className="form-group"><label>Banner (800×450 recommended)</label><ImageUpload label="Add Campaign Banner" hint="Recommended 800×450" value={f.banner} onDone={(url) => setF((p) => ({ ...p, banner: url }))} /></div>
            <button className="btn btn-primary" disabled={busy}>{busy ? "Publishing…" : "Publish Campaign"}</button>
          </form>
        )}
        <div className="campaigns-grid">
          {loading && [1, 2, 3].map((i) => <div key={i} className="skeleton" />)}
          {data?.campaigns.map((c) => (
            <div className="campaign-card" key={c._id}>
              <div className={`campaign-img img-placeholder${c.banner ? " has-img" : ""}`} style={{ cursor: "default" }}>
                {c.banner ? <img className="banner" src={c.banner} alt={c.title} /> : <><i className="fas fa-droplet"></i><span>{c.title}</span></>}
                <div className="campaign-badge">{c.district}</div>
              </div>
              <div className="campaign-content">
                <h3>{c.title}</h3>
                <div className="meta">
                  <i className="fas fa-calendar"></i> {fmtDate(c.date)}{c.time ? ` · ${c.time}` : ""}<br />
                  <i className="fas fa-building"></i> {c.organizer}<br />
                  {c.venue && <><i className="fas fa-location-dot"></i> {c.venue}<br /></>}
                  <i className="fas fa-users"></i> {c.attendeeCount} registered
                </div>
                {c.description && <p style={{ fontSize: ".88rem", color: "var(--muted)", marginBottom: "1rem" }}>{c.description}</p>}
                <div className="row-gap">
                  <button className={`btn btn-sm ${c.joined ? "btn-outline" : "btn-honey"}`} style={{ flex: 1, justifyContent: "center" }} onClick={() => join(c)}>{c.joined ? "Cancel registration" : "Register Now"}</button>
                 {c.mine && (
  <>
    <label className="btn btn-outline btn-sm" style={{ cursor: "pointer" }}>
      <i className="fas fa-image"></i> {c.banner ? "Change banner" : "Add banner"}
      <input type="file" accept="image/*" hidden onChange={(e) => { changeBanner(c, e.target.files?.[0]); e.target.value = ""; }} />
    </label>
    <button className="btn btn-outline btn-sm" aria-label="Delete" onClick={() => del(c)}><i className="fas fa-trash"></i></button>
  </>
)}
                </div>
              </div>
            </div>
          ))}
        </div>
        {data && !data.campaigns.length && <div className="empty"><i className="fas fa-bullhorn"></i>No campaigns yet.</div>}
      </div>
    </>
  );
}
