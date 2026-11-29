import { cookies } from "next/headers";
import { COOKIE } from "@/lib/server";

export async function POST(req) {
  if (!(await cookies()).get(COOKIE)?.value) return Response.json({ error: "Please login first" }, { status: 401 });
  const key = process.env.IMGBB_KEY;
  if (!key) return Response.json({ error: "IMGBB_KEY is not set on the client" }, { status: 500 });
  const form = await req.formData();
  const file = form.get("file");
  if (!file || typeof file === "string") return Response.json({ error: "No file" }, { status: 400 });
  if (!file.type.startsWith("image/")) return Response.json({ error: "Only image files are allowed" }, { status: 400 });
  if (file.size > 4 * 1024 * 1024) return Response.json({ error: "Image must be under 4 MB" }, { status: 400 });
  const b64 = Buffer.from(await file.arrayBuffer()).toString("base64");
  const body = new URLSearchParams({ image: b64 });
  const r = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body });
  const data = await r.json().catch(() => ({}));
  const url = data?.data?.display_url || data?.data?.url;
  if (!r.ok || !url) return Response.json({ error: data?.error?.message || "Image upload failed" }, { status: 502 });
  return Response.json({ url });
}
