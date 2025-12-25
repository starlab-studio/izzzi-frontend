import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function POST(request: NextRequest) {
  const body = await request.json();

  return proxyToBackend({
    method: "POST",
    endpoint: "/organizations/invitations/accept",
    request,
    body,
  });
}
