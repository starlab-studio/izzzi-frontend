import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function POST(
  request: NextRequest,
  {
    params,
  }: { params: Promise<{ organizationId: string; subscriptionId: string }> }
) {
  const { organizationId, subscriptionId } = await params;
  const body = await request.json();
  return proxyToBackend({
    method: "POST",
    endpoint: `/subscription/${organizationId}/${subscriptionId}/cancel`,
    request,
    body,
  });
}
