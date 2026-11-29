"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "./Providers";

const LINKS = [
  ["/", "Home"], ["/donors", "Find Donor"], ["/requests", "Requests"], ["/banks", "Blood Banks"],
  ["/campaigns", "Campaigns"], ["/gallery", "Gallery"], ["/donate", "Support"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, ready, logout, theme, toggleTheme } = useApp();
  const path = usePathname();
  const router = useRouter();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  return (
    <header className={`header${scrolled ? " scrolled" : ""}`}>
      <nav className="nav-container">
        <Link href="/" className="logo">
          <i className="fas fa-tint logo-drop"></i>
          <span><span className="word-blood">Blood</span><span className="word-bee">Bee</span></span>
        </Link>
        <ul className={`nav-menu${open ? " open" : ""}`}>
          {LINKS.map(([href, label]) => (
            <li key={href}><Link href={href} className={path === href ? "active" : ""}>{label}</Link></li>
          ))}
          {ready && !user && (
            <>
              <li className="mobile-only"><Link href="/login">Login</Link></li>
              <li className="mobile-only"><Link href="/register">Join the Hive</Link></li>
            </>
          )}
        </ul>
        <div className="auth-buttons">
          <button className="btn btn-outline icon-btn theme-toggle" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} title={theme === "dark" ? "Light mode" : "Dark mode"}>
            <i className={theme === "dark" ? "fas fa-sun" : "fas fa-moon"}></i>
          </button>
          {ready && !user && (
            <>
              <Link href="/login" className="btn btn-outline desk-only"><i className="fas fa-sign-in-alt"></i> Login</Link>
              <Link href="/register" className="btn btn-primary desk-only"><i className="fas fa-user-plus"></i> Join the Hive</Link>
            </>
          )}
          {ready && user && (
            <>
              {user.role === "admin" && <Link href="/admin" className="btn btn-outline icon-btn" aria-label="Admin panel" title="Admin panel"><i className="fas fa-shield-halved"></i></Link>}
              <Link href="/dashboard" className="btn btn-honey user-chip">
                {user.avatar ? <img src={user.avatar} alt="" className="nav-avatar" /> : <i className="fas fa-user"></i>}
                <span>{user.name.split(" ")[0]}</span>
              </Link>
              <button className="btn btn-outline icon-btn" aria-label="Logout" title="Logout" onClick={async () => { await logout(); router.push("/"); }}><i className="fas fa-right-from-bracket"></i></button>
            </>
          )}
          <button className="hamburger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i className={open ? "fas fa-xmark" : "fas fa-bars"}></i></button>
        </div>
      </nav>
    </header>
  );
}
