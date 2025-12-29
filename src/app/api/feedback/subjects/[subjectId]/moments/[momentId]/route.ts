import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ subjectId: string; momentId: string }> }
) {
  const { subjectId, momentId } = await params;
  const { searchParams } = new URL(request.url);
  const organizationId = searchParams.get("organizationId");

  const endpoint = organizationId
    ? `/v1/feedback/subjects/${subjectId}/moments/${momentId}?organizationId=${organizationId}`
    : `/v1/feedback/subjects/${subjectId}/moments/${momentId}`;

  return proxyToBackend({
    method: "GET",
    endpoint,
    request,
  });
}
