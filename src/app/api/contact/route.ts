import { NextRequest, NextResponse } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function POST(request: NextRequest) {
  const body = await request.json();
  return proxyToBackend({
    method: "POST",
    endpoint: "/contact",
    request,
    body,
    requireAuth: false,
  });
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const params = Object.fromEntries(searchParams.entries());
  
  return proxyToBackend({
    method: "GET",
    endpoint: "/contact",
    request,
    params,
  });
}

