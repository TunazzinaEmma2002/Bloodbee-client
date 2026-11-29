"use client";
import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { useApp } from "./Providers";

export default function DonorCard({ d }) {
  const { user, notify } = useApp();
  const [phone, setPhone] = useState("");
  const [text, setText] = useState("");
  const [comments, setComments] = useState(d.comments || []);
  const [busy, setBusy] = useState(false);

  async function contact() {
    if (!user) return notify("Please login to see the donor's number", "err");
    try { setPhone((await api(`/donors/${d._id}/contact`)).phone); } catch (e) { notify(e.message, "err"); }
  }
  async function send() {
    if (!user) return notify("Please login to leave a note", "err");
    if (!text.trim()) return;
    setBusy(true);
    try {
      const r = await api(`/donors/${d._id}/comments`, { method: "POST", body: { text, rating: 5 } });
      setComments([{ by: r.comment.by, text: r.comment.text }, ...comments].slice(0, 2));
      setText("");
      notify("Thank-you note sent");
    } catch (e) { notify(e.message, "err"); }
    setBusy(false);
  }
  return (
    <div className="donor-card">
      <div className="donor-header">
        <div className="avatar-hex">
          {d.avatar ? <img src={d.avatar} alt={d.name} /> : <i className="fas fa-user"></i>}
        </div>
        <div>
          <h3>{d.name}</h3>
          <span className="blood-group-pill">{d.bloodGroup}</span>
          {d.verified && <span className="verified-badge"><i className="fas fa-circle-check"></i> Verified</span>}
        </div>
      </div>
      <div className="donor-body">
        <div className="donor-location"><i className="fas fa-location-dot"></i> {[d.area, d.district].filter(Boolean).join(", ")}</div>
        <div className="stats-row">
          <div className="stat-cell"><b>{d.donations}</b><span>Donations</span></div>
          <div className="stat-cell"><b className="honey-points">{d.honeyPoints}</b><span>Honey Pts</span></div>
          <div className="stat-cell"><b>{d.rating ?? "–"}</b><span>Rating</span></div>
        </div>
        <div className="comments-box">
          {comments.map((c, i) => (
            <div className="comment" key={c._id || i}><div className="comment-avatar">{(c.by || "?")[0]}</div><div><strong>{c.by}:</strong> {c.text}</div></div>
          ))}
          {!comments.length && <div className="comment" style={{ color: "var(--muted)" }}>No thank-you notes yet. Be the first!</div>}
          <div className="comment-input">
            <input type="text" id={`c-${d._id}`} aria-label="Thank-you note" placeholder="Leave a thank-you note…" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} />
            <button onClick={send} disabled={busy} aria-label="Send"><i className="fas fa-paper-plane"></i></button>
          </div>
        </div>
        {phone ? (
          <div className="phone-reveal"><a href={`tel:${phone}`}><i className="fas fa-phone"></i> {phone}</a></div>
        ) : (
          <button className="btn btn-primary btn-block" onClick={contact}><i className="fas fa-phone"></i> Contact Donor</button>
        )}
      </div>
    </div>
  );
}
