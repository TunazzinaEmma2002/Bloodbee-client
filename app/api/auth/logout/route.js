import { cookies } from "next/headers";
import { COOKIE } from "@/lib/server";

export async function POST() {
  (await cookies()).delete(COOKIE);
  return Response.json({ ok: true });
}
