import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ subjectId: string; alertId: string }> }
) {
  const { subjectId, alertId } = await params;

  return proxyToBackend({
    method: "PATCH",
    endpoint: `/feedback/subjects/${subjectId}/alerts/${alertId}/mark-processed`,
    request,
  });
}
