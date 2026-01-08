import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const organizationId = searchParams.get("organizationId");

  if (!organizationId) {
    return new Response(
      JSON.stringify({ error: "organizationId is required" }),
      {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  return proxyToBackend({
    method: "GET",
    endpoint: `/subscription/${organizationId}/current`,
    request,
  });
}
