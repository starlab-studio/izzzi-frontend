import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ subjectId: string }> }
) {
  const { subjectId } = await params;
  const { searchParams } = new URL(request.url);
  const organizationId = searchParams.get("organizationId");
  const formType = searchParams.get("formType");
  const periodDays = searchParams.get("periodDays");

  const queryParams = new URLSearchParams();
  if (organizationId) queryParams.append("organizationId", organizationId);
  if (formType) queryParams.append("formType", formType);
  if (periodDays) queryParams.append("periodDays", periodDays);

  const endpoint = `/feedback/subjects/${subjectId}/summary/generate${
    queryParams.toString() ? `?${queryParams.toString()}` : ""
  }`;

  return proxyToBackend({
    method: "POST",
    endpoint,
    request,
  });
}
