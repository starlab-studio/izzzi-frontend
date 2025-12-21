import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ subjectId: string }> }
) {
  const { subjectId } = await params;
  const { searchParams } = new URL(request.url);
  const organizationId = searchParams.get("organizationId");
  const body = await request.json();
  
  // Build endpoint with query params if organizationId is provided
  const endpoint = organizationId
    ? `/subjects/${subjectId}/quizzes/reassign?organizationId=${organizationId}`
    : `/subjects/${subjectId}/quizzes/reassign`;
  
  return proxyToBackend({
    method: "PUT",
    endpoint,
    request,
    body,
  });
}

