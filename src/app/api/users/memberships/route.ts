import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(request: NextRequest) {
  return proxyToBackend({
    method: "GET",
    endpoint: "/users/memberships",
    request,
  });
}
