import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(request: NextRequest) {
  return proxyToBackend({
    method: "GET",
    endpoint: "/notifications",
    request,
  });
}

export async function POST(request: NextRequest) {
  return proxyToBackend({
    method: "POST",
    endpoint: "/notifications/mark-all-read",
    request,
  });
}
