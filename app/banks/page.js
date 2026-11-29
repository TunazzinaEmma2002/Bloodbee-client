"use client";
import { useState } from "react";
import PageHead from "@/components/PageHead";
import { useFetch } from "@/lib/hooks";
import { DISTRICTS } from "@/lib/api";

export default function Banks() {
  const [district, setDistrict] = useState("");
  const { data, loading } = useFetch(`/banks${district ? `?district=${encodeURIComponent(district)}` : ""}`);
  return (
    <>
      <PageHead icon="fa-hospital" eyebrow="Nationwide Coverage" title="Blood Banks Across Bangladesh" sub="Find the nearest blood bank and the groups it usually keeps in stock. Call before you go." />
      <div className="container page-body">
        <div className="map-hex-wrap">
          <div>
            <h3>The Hive Map</h3>
            <p>{data ? `${data.banks.length} blood bank(s)` : "Blood banks"} listed{district ? ` in ${district}` : " nationwide"}. Pick a district to narrow the list.</p>
            <select className="search-input" aria-label="District" value={district} onChange={(e) => setDistrict(e.target.value)} style={{ minWidth: 200 }}>
              <option value="">All districts</option>{DISTRICTS.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="hex-grid-deco">
            {["fa-tint", "fa-hospital", "fa-plus", "fa-tint", "fa-hospital", "fa-tint", "fa-plus", "fa-hospital"].map((ic, i) => <div key={i} className={`hex-cell${ic === "fa-tint" ? " on" : ""}`}><i className={`fas ${ic}`}></i></div>)}
          </div>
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
              </div>
            </div>
          ))}
        </div>
        {data && !data.banks.length && <div className="empty"><i className="fas fa-hospital"></i>No blood banks listed here yet.</div>}
      </div>
    </>
  );
}
