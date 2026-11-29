"use client";
import { useState } from "react";
import PageHead from "@/components/PageHead";
import ImageUpload from "@/components/ImageUpload";
import { useFetch } from "@/lib/hooks";
import { api } from "@/lib/api";
import { useApp } from "@/components/Providers";

export default function Gallery() {
  const { user, notify } = useApp();
  const { data, loading, reload } = useFetch("/gallery");
  const [cap, setCap] = useState("");
  async function add(url) {
    try { await api("/gallery", { method: "POST", body: { url, caption: cap } }); setCap(""); notify("Photo posted to the gallery"); reload(); }
    catch (e) { notify(e.message, "err"); }
  }
  async function del(it) {
    try { await api(`/gallery/${it._id}`, { method: "DELETE" }); notify("Photo removed"); reload(); }
    catch (e) { notify(e.message, "err"); }
  }
  return (
    <>
      <PageHead icon="fa-images" eyebrow="Your Photos" title="Moments From the Hive" sub="Photos from donation drives, shared by donors and organizers." />
      <div className="container page-body">
        {user && (
          <div className="panel" style={{ maxWidth: 520 }}>
            <h3>Post a photo</h3>
            <div className="form-group"><label htmlFor="gc">Caption (optional)</label><input id="gc" value={cap} maxLength={120} onChange={(e) => setCap(e.target.value)} placeholder="Ramna Park camp, 15 Feb" /></div>
            <ImageUpload label="Add Photo" hint="JPG or PNG, up to 4 MB" onDone={add} />
          </div>
        )}
        {!user && <p className="section-sub">Login to post your own photos.</p>}
        <div className="gallery-grid">
          {loading && [1, 2, 3, 4].map((i) => <div key={i} className="skeleton" style={{ height: 190 }} />)}
          {data?.items.map((it) => (
            <div className="gal-item" key={it._id}>
              <img src={it.url} alt={it.caption || "Donation drive photo"} loading="lazy" />
              {(it.caption || it.byName) && <div className="cap">{it.caption || `by ${it.byName}`}</div>}
              {user && (user._id === String(it.by) || user.role === "admin") && <button className="del" aria-label="Delete photo" onClick={() => del(it)}><i className="fas fa-trash"></i></button>}
            </div>
          ))}
        </div>
        {data && !data.items.length && <div className="empty"><i className="fas fa-camera"></i>No photos yet. Be the first to post one.</div>}
      </div>
    </>
  );
}
