"use client";
import { useRef, useState } from "react";
import { uploadImage } from "@/lib/api";
import { useApp } from "./Providers";

// Click-to-upload box. Calls onDone(url) when ImgBB returns the image link.
export default function ImageUpload({ onDone, label = "Add Photo", hint = "", value = "", height = 170 }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const { notify } = useApp();
  async function pick(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    setBusy(true);
    try {
      const url = await uploadImage(f);
      onDone(url);
    } catch (err) {
      notify(err.message, "err");
    }
    setBusy(false);
    e.target.value = "";
  }
  return (
    <div className="img-placeholder upload-box" style={{ height, overflow: "hidden", position: "relative" }} onClick={() => ref.current?.click()} role="button" tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && ref.current?.click()}>
      {value ? <img src={value} alt="" className="upload-preview" /> : null}
      <div className={value ? "upload-over" : "upload-inner"}>
        <i className={busy ? "fas fa-spinner fa-spin" : "fas fa-camera"}></i>
        <span>{busy ? "Uploading…" : value ? "Change photo" : label}</span>
        {hint && !value && <small>{hint}</small>}
      </div>
      <input ref={ref} type="file" accept="image/*" hidden onChange={pick} />
    </div>
  );
}
