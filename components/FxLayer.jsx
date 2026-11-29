"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const COLORS = ["#D42A3D", "#A11B2B", "#E8485A", "#7D1220", "#F26A79"];
const TARGET = "button, a, .btn, [role=button], summary, select, input[type=checkbox], .chips button";

function el(cls, css) {
  const n = document.createElement("div");
  n.className = cls;
  Object.assign(n.style, css);
  document.body.appendChild(n);
  return n;
}

// Blood-drop burst: a big drop pops up, small drops fly out, a ring ripples.
function burst(x, y) {
  const ring = el("fx-ring", { left: x + "px", top: y + "px" });
  ring.animate([{ transform: "translate(-50%,-50%) scale(.2)", opacity: 0.8 }, { transform: "translate(-50%,-50%) scale(3.2)", opacity: 0 }], { duration: 600, easing: "ease-out" }).onfinish = () => ring.remove();

  const big = el("fx-big", { left: x + "px", top: y + "px" });
  big.animate([
    { transform: "translate(-50%,-50%) scale(.2) rotate(-45deg)", opacity: 0 },
    { transform: "translate(-50%,-90%) scale(1.25) rotate(-45deg)", opacity: 1, offset: 0.3 },
    { transform: "translate(-50%,-260%) scale(.9) rotate(-45deg)", opacity: 0 },
  ], { duration: 900, easing: "cubic-bezier(.2,.8,.3,1)" }).onfinish = () => big.remove();

  const n = 11;
  for (let i = 0; i < n; i++) {
    const ang = (Math.PI * 2 * i) / n + Math.random() * 0.5;
    const dist = 38 + Math.random() * 62;
    const dx = Math.cos(ang) * dist;
    const dy = Math.sin(ang) * dist;
    const size = 6 + Math.random() * 9;
    const rot = (ang * 180) / Math.PI + 45;
    const d = el("fx-drop", { left: x + "px", top: y + "px", width: size + "px", height: size + "px", background: COLORS[i % COLORS.length] });
    d.animate([
      { transform: `translate(-50%,-50%) translate(0,0) rotate(${rot}deg) scale(.3)`, opacity: 1 },
      { transform: `translate(-50%,-50%) translate(${dx}px,${dy}px) rotate(${rot}deg) scale(1)`, opacity: 1, offset: 0.55 },
      { transform: `translate(-50%,-50%) translate(${dx * 1.15}px,${dy + 70}px) rotate(${rot}deg) scale(.25)`, opacity: 0 },
    ], { duration: 650 + Math.random() * 350, easing: "cubic-bezier(.2,.7,.4,1)" }).onfinish = () => d.remove();
  }
}

export default function FxLayer() {
  const path = usePathname();

  useEffect(() => {
    document.body.classList.add("fx-ready");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const onClick = (e) => {
      const t = e.target.closest?.(TARGET);
      if (!t || t.disabled) return;
      let x = e.clientX, y = e.clientY;
      if (!x && !y) { const r = t.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
      burst(x, y);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Scroll reveal for elements marked .reveal
  useEffect(() => {
    const items = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { items.forEach((i) => i.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [path]);

  return null;
}
