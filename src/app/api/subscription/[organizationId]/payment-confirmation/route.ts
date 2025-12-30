import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ organizationId: string }> }
) {
  const { organizationId } = await params;
  return proxyToBackend({
    method: "GET",
    endpoint: `/subscription/${organizationId}/payment-confirmation`,
    request,
  });
}
