import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function POST(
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
    method: "POST",
    endpoint: `/feedback/organizations/${organizationId}/subjects/${subjectId}/alerts/${alertId}/send-message`,
    request,
  });
}

