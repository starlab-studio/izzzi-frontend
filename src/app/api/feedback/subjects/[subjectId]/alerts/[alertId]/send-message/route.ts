import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ subjectId: string; alertId: string }> }
) {
  const { subjectId, alertId } = await params;

  return proxyToBackend({
    method: "POST",
    endpoint: `/feedback/subjects/${subjectId}/alerts/${alertId}/send-message`,
    request,
  });
}
