"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import PageHead from "@/components/PageHead";
import DonorCard from "@/components/DonorCard";
import { useFetch } from "@/lib/hooks";
import { GROUPS, DISTRICTS } from "@/lib/api";

function Inner() {
  const sp = useSearchParams();
  const [f, setF] = useState({ q: sp.get("q") || "", bloodGroup: sp.get("bloodGroup") || "", district: sp.get("district") || "", area: sp.get("area") || "" });
  const [applied, setApplied] = useState(f);
  const qs = new URLSearchParams(Object.entries(applied).filter(([, v]) => v)).toString();
  const { data, loading, error } = useFetch(`/donors?${qs}`);
  return (
    <>
      <PageHead icon="fa-users" eyebrow="The Hive" title="Find a Donor" sub="Search verified donors by blood group and area. Log in to see their phone number." />
      <div className="container page-body">
        <form className="filter-bar" onSubmit={(e) => { e.preventDefault(); setApplied(f); }}>
          <input className="search-input" aria-label="Name" placeholder="Name" value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} />
          <select className="search-input" aria-label="Blood group" value={f.bloodGroup} onChange={(e) => setF({ ...f, bloodGroup: e.target.value })}><option value="">Any group</option>{GROUPS.map((g) => <option key={g}>{g}</option>)}</select>
          <select className="search-input" aria-label="District" value={f.district} onChange={(e) => setF({ ...f, district: e.target.value })}><option value="">Any district</option>{DISTRICTS.map((g) => <option key={g}>{g}</option>)}</select>
          <input className="search-input" aria-label="Area" placeholder="Area" value={f.area} onChange={(e) => setF({ ...f, area: e.target.value })} />
          <button className="btn btn-primary"><i className="fas fa-search"></i> Search</button>
        </form>
        {error && <div className="form-error">{error}</div>}
        <div className="donors-grid">
          {loading && [1, 2, 3].map((i) => <div key={i} className="skeleton" />)}
          {data?.donors.map((d) => <DonorCard key={d._id} d={d} />)}
        </div>
        {data && !data.donors.length && <div className="empty"><i className="fas fa-magnifying-glass"></i>No donors match this search. Try another group or district.</div>}
      </div>
    </>
  );
}
export default function Page() { return <Suspense><Inner /></Suspense>; }
