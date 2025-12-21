import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ subjectId: string }> }
) {
  const { subjectId } = await params;
  const { searchParams } = new URL(request.url);
  const organizationId = searchParams.get("organizationId");
  
  // Build endpoint with query params if organizationId is provided
  const endpoint = organizationId
    ? `/subjects/${subjectId}/quizzes?organizationId=${organizationId}`
    : `/subjects/${subjectId}/quizzes`;
  
  return proxyToBackend({
    method: "GET",
    endpoint,
    request,
  });
}

