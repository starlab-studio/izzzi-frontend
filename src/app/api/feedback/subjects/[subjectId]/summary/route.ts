import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ subjectId: string }> }
) {
  const { subjectId } = await params;
  const { searchParams } = new URL(request.url);
  const organizationId = searchParams.get("organizationId");

  const queryParams = new URLSearchParams();
  if (organizationId) queryParams.append("organizationId", organizationId);

  const endpoint = `/feedback/subjects/${subjectId}/summary${
    queryParams.toString() ? `?${queryParams.toString()}` : ""
  }`;

  return proxyToBackend({
    method: "GET",
    endpoint,
    request,
  });
}
