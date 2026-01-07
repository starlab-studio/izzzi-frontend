import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{
      organizationId: string;
      subjectId: string;
      alertId: string;
    }>;
  }
) {
  const { organizationId, subjectId, alertId } = await params;

  return proxyToBackend({
    method: "GET",
    endpoint: `/feedback/organizations/${organizationId}/subjects/${subjectId}/alerts/${alertId}/comments`,
    request,
  });
}
