import { cookies } from "next/headers";
import { SERVER_URL, COOKIE, cookieOpts } from "@/lib/server";

export async function POST(req) {
  try {
    const r = await fetch(`${SERVER_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: await req.text(),
      cache: "no-store",
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) return Response.json({ error: data.error || "Something went wrong", roles: data.roles }, { status: r.status });
    (await cookies()).set(COOKIE, data.token, cookieOpts);
    return Response.json({ user: data.user });
  } catch {
    return Response.json({ error: "Cannot reach the BloodBee server" }, { status: 502 });
  }
}