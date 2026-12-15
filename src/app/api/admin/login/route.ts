import { NextRequest, NextResponse } from "next/server";
import {
  createAdminSessionToken,
  getSessionCookieOptions,
  isAdminConfigured,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Kredensial Admin belum diatur di server. Tambahkan ADMIN_USERNAME, ADMIN_PASSWORD, dan ADMIN_SESSION_SECRET di Vercel Environment Variables (Type: Secret), lalu Redeploy.",
      },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    const username = String(body.username || "");
    const password = String(body.password || "");

    if (!verifyAdminCredentials(username, password)) {
      return NextResponse.json(
        { error: "Username atau password tidak valid." },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken(username.trim());
    const res = NextResponse.json({ authenticated: true });
    res.cookies.set({
      ...getSessionCookieOptions(),
      value: token,
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: "Permintaan login tidak valid." },
      { status: 400 }
    );
  }
}
