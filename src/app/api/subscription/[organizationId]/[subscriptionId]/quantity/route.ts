import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function PATCH(
  request: NextRequest,
  {
    params,
  }: { params: Promise<{ organizationId: string; subscriptionId: string }> }
) {
  const { organizationId, subscriptionId } = await params;
  const body = await request.json();
  return proxyToBackend({
    method: "PATCH",
    endpoint: `/subscription/${organizationId}/${subscriptionId}/quantity`,
    request,
    body,
  });
}
