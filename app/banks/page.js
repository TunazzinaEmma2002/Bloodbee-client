"use client";
import { useState } from "react";
import PageHead from "@/components/PageHead";
import { useFetch } from "@/lib/hooks";
import { DISTRICTS } from "@/lib/api";

// Search text that Google Maps understands
const place = (b) => [b.name, b.area, b.district, "Bangladesh"].filter(Boolean).join(", ");
const openUrl = (b) => b.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place(b))}`;
const dirUrl = (b) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place(b))}`;
const embedUrl = (q, z) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=${z}&output=embed`;

export default function Banks() {
  const [district, setDistrict] = useState("");
  const [sel, setSel] = useState(null); // bank shown on the big map
  const { data, loading } = useFetch(`/banks${district ? `?district=${encodeURIComponent(district)}` : ""}`);
  const mapSrc = sel ? embedUrl(place(sel), 15) : embedUrl(`blood bank in ${district || "Bangladesh"}`, district ? 12 : 7);
  return (
    <>
      <PageHead icon="fa-hospital" eyebrow="Nationwide Coverage" title="Blood Banks Across Bangladesh" sub="Find the nearest blood bank on Google Maps and see the groups it usually keeps in stock. Call before you go." />
      <div className="container page-body">
        <div className="bank-map-box">
          <div className="bank-map-head">
            <div>
              <h3>The Hive Map</h3>
              <p>{data ? `${data.banks.length} blood bank(s)` : "Blood banks"} listed{district ? ` in ${district}` : " nationwide"}. {sel ? <>Showing <b>{sel.name}</b>.</> : "Press “Show on map” on any blood bank."}</p>
            </div>
            <select className="search-input" aria-label="District" value={district} onChange={(e) => { setDistrict(e.target.value); setSel(null); }} style={{ minWidth: 200 }}>
              <option value="">All districts</option>{DISTRICTS.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <iframe key={mapSrc} title="Blood banks on Google Maps" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
        <div className="banks-list">
          {loading && [1, 2, 3].map((i) => <div key={i} className="skeleton" style={{ height: 120 }} />)}
          {data?.banks.map((b) => (
            <div className="bank-card" key={b._id}>
              <div className="bank-hex"><i className="fas fa-hospital"></i></div>
              <div>
                <h4>{b.name}</h4>
                <p>{b.area}{b.note ? ` · ${b.note}` : ""}</p>
                <p style={{ marginBottom: ".5rem" }}>{b.groups?.join(", ")}</p>
                <span className="distance-pill">{b.district}</span>
                {b.phone && <> <a href={`tel:${b.phone}`} className="distance-pill" style={{ background: "var(--honey-dark)" }}><i className="fas fa-phone"></i> {b.phone}</a></>}
                <div className="bank-actions">
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => { setSel(b); document.querySelector(".bank-map-box")?.scrollIntoView({ behavior: "smooth", block: "center" }); }}><i className="fas fa-map-location-dot"></i> Show on map</button>
                  <a className="btn btn-outline btn-sm" href={openUrl(b)} target="_blank" rel="noopener noreferrer"><i className="fas fa-up-right-from-square"></i> Google Maps</a>
                  <a className="btn btn-honey btn-sm" href={dirUrl(b)} target="_blank" rel="noopener noreferrer"><i className="fas fa-route"></i> Directions</a>
                </div>
              </div>
            </div>
          ))}
        </div>
        {data && !data.banks.length && <div className="empty"><i className="fas fa-hospital"></i>No blood banks listed here yet.</div>}
      </div>
    </>
  );
}