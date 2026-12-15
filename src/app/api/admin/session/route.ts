import { NextResponse } from "next/server";
import { isAdminConfigured, isRequestAuthenticated } from "@/lib/admin-auth";

export async function GET() {
  const configured = isAdminConfigured();
  const authenticated = configured ? await isRequestAuthenticated() : false;
  return NextResponse.json({ authenticated, configured });
}
