"use client";
import { useEffect, useState } from "react";
import Bee from "./Bee";

export default function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("bb_intro") === "1"; sessionStorage.setItem("bb_intro", "1"); } catch {}
    const t = setTimeout(() => setDone(true), seen ? 150 : 2600);
    return () => clearTimeout(t);
  }, []);
  return (
    <div id="loader" className={done ? "done" : ""}>
      <div className="loader-bee-wrap"><Bee className="loader-bee" size={180} /></div>
      <div className="loader-text">
        <h2><span className="word-blood">Blood</span><span className="word-bee">Bee</span></h2>
        <p>Buzzing your way to a life-saving match…</p>
      </div>
      <div className="loader-bar"><span></span></div>
    </div>
  );
}
