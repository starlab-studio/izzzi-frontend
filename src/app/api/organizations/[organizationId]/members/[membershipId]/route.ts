import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ organizationId: string; membershipId: string }> }
) {
  const { organizationId, membershipId } = await params;

  return proxyToBackend({
    method: "DELETE",
    endpoint: `/organizations/${organizationId}/members/${membershipId}`,
    request,
  });
}
