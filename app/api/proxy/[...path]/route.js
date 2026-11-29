import { cookies } from "next/headers";
import { SERVER_URL, COOKIE } from "@/lib/server";

async function handler(req, { params }) {
  const { path } = await params;
  const token = (await cookies()).get(COOKIE)?.value;
  const url = `${SERVER_URL}/api/${path.join("/")}${new URL(req.url).search}`;
  const hasBody = !["GET", "HEAD"].includes(req.method);
  try {
    const r = await fetch(url, {
      method: req.method,
      headers: {
        ...(hasBody ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: hasBody ? await req.text() : undefined,
      cache: "no-store",
    });
    const text = await r.text();
    return new Response(text, { status: r.status, headers: { "Content-Type": "application/json" } });
  } catch {
    return Response.json({ error: "Cannot reach the BloodBee server" }, { status: 502 });
  }
}
export { handler as GET, handler as POST, handler as PATCH, handler as PUT, handler as DELETE };
