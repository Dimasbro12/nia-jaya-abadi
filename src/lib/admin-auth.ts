import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "nja_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 jam

function getAdminConfig() {
  const username = process.env.ADMIN_USERNAME?.trim() || "";
  const password = process.env.ADMIN_PASSWORD || "";
  const secret =
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    (password ? crypto.createHash("sha256").update(`nja:${password}`).digest("hex") : "");

  return {
    configured: Boolean(username && password && secret),
    username,
    password,
    secret,
  };
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function isAdminConfigured(): boolean {
  return getAdminConfig().configured;
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const cfg = getAdminConfig();
  if (!cfg.configured) return false;
  return safeEqual(username.trim(), cfg.username) && safeEqual(password, cfg.password);
}

export function createAdminSessionToken(username: string): string {
  const cfg = getAdminConfig();
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ u: username, exp })).toString("base64url");
  const sig = crypto
    .createHmac("sha256", cfg.secret)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const cfg = getAdminConfig();
  if (!cfg.configured) return false;

  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;

  const expectedSig = crypto
    .createHmac("sha256", cfg.secret)
    .update(payload)
    .digest("base64url");

  if (!safeEqual(sig, expectedSig)) return false;

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { u?: string; exp?: number };
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return false;
    }
    return parsed.u === cfg.username;
  } catch {
    return false;
  }
}

export async function isRequestAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

export function getSessionCookieOptions() {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}
