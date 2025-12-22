import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function PUT(request: NextRequest) {
  const body = await request.json();
  return proxyToBackend({
    method: "PUT",
    endpoint: "/profile/password",
    request,
    body,
  });
}

