"use client";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { ago } from "@/lib/hooks";
import { useApp } from "./Providers";

export default function RequestCard({ r, onChange }) {
  const { user, notify } = useApp();
  const router = useRouter();
  async function respond() {
    if (!user) return notify("Please login first", "err");
    if (user.role !== "donor") {
      notify("Only donors can help. Please open a Donor account first (same email and phone is fine).", "err");
      return router.push("/register?role=donor");
    }
    try { await api(`/requests/${r._id}/respond`, { method: "POST" }); notify("Thank you! The requester can now see you are available."); onChange?.(); }
    catch (e) { notify(e.message, "err"); }
  }
  async function close() {
    try { await api(`/requests/${r._id}/close`, { method: "PATCH" }); notify("Request closed"); onChange?.(); }
    catch (e) { notify(e.message, "err"); }
  }
  return (
    <div className={`req-card${r.urgent ? " urgent" : ""}`}>
      <div className="req-top">
        <div className="req-group">{r.bloodGroup}</div>
        <div>
          <h3>{r.patientName}</h3>
          <div className="row-gap">
            {r.urgent && <span className="pill pill-urgent">URGENT</span>}
            <span className={`pill pill-${r.status}`}>{r.status}</span>
          </div>
        </div>
      </div>
      <div className="req-meta">
        <i className="fas fa-hospital"></i> {r.hospital}, {r.district}<br />
        <i className="fas fa-droplet"></i> {r.units} bag(s) needed · <i className="fas fa-clock"></i> {ago(r.createdAt)}<br />
        <i className="fas fa-users"></i> {r.responderCount} donor(s) available
      </div>
      {r.note && <div className="req-meta">“{r.note}”</div>}
      {r.contactPhone && <div className="req-meta"><i className="fas fa-phone"></i> <a href={`tel:${r.contactPhone}`}>{r.contactPhone}</a></div>}
      {r.responders?.length > 0 && (
        <div className="comments-box">
          {r.responders.map((x, i) => <div className="comment" key={i}><div className="comment-avatar">{x.name[0]}</div><div><strong>{x.name}</strong> ({x.bloodGroup}) · <a href={`tel:${x.phone}`}>{x.phone}</a></div></div>)}
        </div>
      )}
      {r.status === "open" && (
        <div className="row-gap">
          {!r.mine && <button className="btn btn-honey btn-sm" disabled={r.responded} onClick={respond}><i className="fas fa-hand-point-right"></i> {r.responded ? "You're available" : "I'm Available"}</button>}
          {r.mine && <button className="btn btn-outline btn-sm" onClick={close}><i className="fas fa-check"></i> Mark as fulfilled</button>}
        </div>
      )}
    </div>
  );
}