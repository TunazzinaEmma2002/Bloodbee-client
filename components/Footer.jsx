import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo"><i className="fas fa-tint" style={{ color: "var(--blood)" }}></i><span className="word-blood" style={{ color: "var(--blood)" }}>Blood</span><span className="word-bee" style={{ color: "var(--honey)" }}>Bee</span></div>
            <p>A trusted hive connecting donors, blood banks and organizations across Bangladesh — one drop at a time.</p>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <Link href="/donors">Find Donor</Link>
            <Link href="/requests">Blood Requests</Link>
            <Link href="/banks">Blood Banks</Link>
            <Link href="/campaigns">Campaigns</Link>
          </div>
          <div className="footer-col">
            <h4>Account</h4>
            <Link href="/register">Join the Hive</Link>
            <Link href="/login">Login</Link>
            <Link href="/dashboard">Donor Dashboard</Link>
            <Link href="/donate">Support BloodBee</Link>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <Link href="/location">Our Location</Link>
            <Link href="/gallery">Gallery</Link>
          </div>
        </div>
        <div className="footer-bottom">© 2026 BloodBee. All rights reserved. Made with 🐝 &amp; ❤️ in Bangladesh.</div>
      </div>
    </footer>
  );
}
