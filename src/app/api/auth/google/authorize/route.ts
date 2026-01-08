import { NextResponse } from "next/server";
import AppConfig from "@/constants/config";

export async function GET() {
  const backendUrl = AppConfig.backend.api_base_url;

  if (!backendUrl) {
    return NextResponse.json(
      { message: "Backend URL not configured" },
      { status: 500 }
    );
  }

  return NextResponse.redirect(`${backendUrl}/auth/google/authorize`);
}
