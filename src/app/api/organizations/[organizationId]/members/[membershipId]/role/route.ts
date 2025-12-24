import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ organizationId: string; membershipId: string }> }
) {
  const { organizationId, membershipId } = await params;
  const body = await request.json();

  return proxyToBackend({
    method: "PATCH",
    endpoint: `/organizations/${organizationId}/members/${membershipId}/role`,
    request,
    body,
  });
}
