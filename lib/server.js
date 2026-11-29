export const SERVER_URL = (process.env.SERVER_URL || "http://localhost:5000").replace(/\/$/, "");
export const COOKIE = "bb_token";
export const cookieOpts = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 7,
};
