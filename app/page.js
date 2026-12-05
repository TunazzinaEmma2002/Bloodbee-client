"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Bee from "@/components/Bee";
import Ecg from "@/components/Ecg";
import FloatDrops from "@/components/FloatDrops";
import CountUp from "@/components/CountUp";
import DonorCard from "@/components/DonorCard";
import { useFetch, ago } from "@/lib/hooks";
import { useApp } from "@/components/Providers";
import { api, GROUPS, DISTRICTS } from "@/lib/api";

export default function Home() {
  const router = useRouter();
  const { user, notify } = useApp();
  const stats = useFetch("/stats");
  const urgent = useFetch("/requests?urgent=1&limit=1");
  const donors = useFetch("/donors?limit=3&sort=points");
  const [f, setF] = useState({ q: "", bloodGroup: "", district: "", area: "" });
  const s = stats.data;
  const u = urgent.data?.requests?.[0];

  async function respond() {
    if (!user) return router.push("/login");
    try { await api(`/requests/${u._id}/respond`, { method: "POST" }); notify("Thank you! The requester can now see you are available."); urgent.reload(); }
    catch (e) { notify(e.message, "err"); }
  }
  function search(e) {
    e.preventDefault();
    const p = new URLSearchParams();
    Object.entries(f).forEach(([k, v]) => v && p.set(k, v));
    router.push(`/donors?${p}`);
  }

  return (
    <>
      <section id="home" className="hero honeycomb-bg">
        <FloatDrops />
        <Ecg className="hero-ecg" />
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="section-eyebrow"><i className="fas fa-shield-heart"></i> Bangladesh&apos;s Trusted Donor Network</span>
            <div className="live-chip"><span className="live-dot"></span> LIVE · {s ? s.openRequests : "…"} open request(s) · {s ? s.donors : "…"} donor(s) ready</div>
            <h1>Small Drop. Big <span className="accent">Buzz</span>.<br />Join the <span className="accent2">Hive</span>, Save a Life.</h1>
            <p>BloodBee connects verified donors, blood banks and organizations across Bangladesh — so no request for help ever goes unanswered.</p>
            <div className="hero-buttons">
              <Link href="/donors" className="btn btn-primary" style={{ padding: "1.1rem 2.2rem" }}><i className="fas fa-search"></i> Find a Donor</Link>
              <Link href="/register?role=donor" className="btn btn-honey" style={{ padding: "1.1rem 2.2rem" }}><i className="fas fa-hand-holding-heart"></i> Be a Bee!</Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat"><b><CountUp to={s?.donors} /></b><span>Registered Donors</span></div>
              <div className="hero-stat"><b><CountUp to={s?.banks} /></b><span>Blood Banks Listed</span></div>
              <div className="hero-stat"><b><CountUp to={s?.donations} /></b><span>Donations Recorded</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-hex-frame"><Bee className="hero-bee" light /></div>
            <div className="hero-drop-badge"><i className="fas fa-tint" style={{ color: "var(--blood)" }}></i> Verified Donors Only</div>
            <div className="hero-donor-badge"><b>+50</b>Honey Points / Donation</div>
          </div>
        </div>
      </section>

      {u && (
        <div className="emergency-banner">
          <Ecg className="banner-ecg" />
          <div className="emergency-content">
            <div className="emergency-text">
              <i className="fas fa-triangle-exclamation"></i>
              <div>
                <h3>URGENT: {u.bloodGroup} Needed Now</h3>
                <p>{u.hospital} · Requested {ago(u.createdAt)} · {u.responderCount} donor(s) available</p>
              </div>
            </div>
            <button className="btn btn-honey pulse-btn" style={{ padding: ".85rem 1.6rem" }} onClick={respond} disabled={u.responded}><i className="fas fa-hand-point-right"></i> {u.responded ? "You're available" : "I'm Available"}</button>
          </div>
        </div>
      )}

      <section className="search-section">
        <div className="container reveal">
          <div className="search-card">
            <form className="search-grid" onSubmit={search}>
              <input type="text" className="search-input" aria-label="Name" placeholder="Search by name" value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} />
              <select className="search-input" aria-label="Blood group" value={f.bloodGroup} onChange={(e) => setF({ ...f, bloodGroup: e.target.value })}>
                <option value="">Blood Group</option>{GROUPS.map((g) => <option key={g}>{g}</option>)}
              </select>
              <select className="search-input" aria-label="District" value={f.district} onChange={(e) => setF({ ...f, district: e.target.value })}>
                <option value="">District</option>{DISTRICTS.map((g) => <option key={g}>{g}</option>)}
              </select>
              <input type="text" className="search-input" aria-label="Area" placeholder="Upazila / Area" value={f.area} onChange={(e) => setF({ ...f, area: e.target.value })} />
              <button type="submit" className="btn btn-primary"><i className="fas fa-search"></i> Search</button>
            </form>
          </div>
        </div>
      </section>

      <section className="section-pad section-alt">
        <div className="container reveal">
          <span className="section-eyebrow"><i className="fas fa-users"></i> The Hive</span>
          <h2 className="section-title">Featured Verified Donors</h2>
          <p className="section-sub">Real people, ready to help. Every donor here is rated by the people they&apos;ve helped.</p>
          <div className="donors-grid">
            {donors.loading && [1, 2, 3].map((i) => <div key={i} className="skeleton" />)}
            {donors.data?.donors.map((d) => <DonorCard key={d._id} d={d} />)}
          </div>
          <div style={{ marginTop: "2rem", textAlign: "center" }}><Link href="/donors" className="btn btn-outline">See all donors <i className="fas fa-arrow-right"></i></Link></div>
        </div>
      </section>

      <section className="section-pad why-band">
        <div className="container reveal">
          <span className="section-eyebrow"><i className="fas fa-heart-pulse"></i> Why It Matters</span>
          <h2 className="section-title">One donation. Three chances at life.</h2>
          <p className="section-sub">A few minutes of your day can give someone a lifetime.</p>
          <div className="fact-grid">
            {[
              ["3", "lives", "One blood donation can help save up to three lives."],
              ["10", "minutes", "The donation itself usually takes about ten minutes."],
              ["3–4", "months", "Healthy adults can usually donate again after three to four months."],
            ].map(([n, u, t]) => (
              <div className="fact-card" key={u}>
                <div className="fact-drop"><i className="fas fa-droplet"></i></div>
                <b>{n}<small> {u}</small></b>
                <p>{t}</p>
              </div>
            ))}
          </div>
          <p className="fine">Eligibility rules differ by blood bank. Ask before you donate.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container center reveal">
          <span className="section-eyebrow"><i className="fas fa-diagram-project"></i> How It Works</span>
          <h2 className="section-title">Four Steps to Save a Life</h2>
          <p className="section-sub center">From sign-up to reward — the whole journey happens inside the hive.</p>
          <div className="steps-grid">
            {[
              ["fa-user-plus", "Create Profile", "Register with your blood group, location and contact details."],
              ["fa-magnifying-glass-location", "Get Matched", "Needy patients or hospitals find you by group and area."],
              ["fa-droplet", "Donate Blood", "Visit the location and complete a safe, verified donation."],
              ["fa-award", "Earn Honey Points", "Collect rewards, badges and public thanks on your profile."],
            ].map(([ic, h, p]) => (
              <div className="step-card" key={h}><div className="step-hex"><i className={`fas ${ic}`}></i></div><h4>{h}</h4><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ paddingTop: 0 }}>
        <div className="container reveal">
          <div className="cta-band">
            <div>
              <h3>Help the hive keep buzzing</h3>
              <p>Support BloodBee with bKash or Nagad{s ? ` · ৳${s.fundRaised.toLocaleString()} raised so far` : ""}.</p>
            </div>
            <Link href="/donate" className="btn btn-primary"><i className="fas fa-heart"></i> Support BloodBee</Link>
          </div>
        </div>
      </section>
    </>
  );
}