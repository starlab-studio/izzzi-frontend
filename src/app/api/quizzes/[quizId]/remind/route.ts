import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ quizId: string }> }
) {
  const { quizId } = await params;
  const { searchParams } = new URL(request.url);
  const organizationId = searchParams.get("organizationId");
  const body = await request.json();
  
  // Build endpoint with query params if organizationId is provided
  const endpoint = organizationId
    ? `/quizzes/${quizId}/remind?organizationId=${organizationId}`
    : `/quizzes/${quizId}/remind`;
  
  return proxyToBackend({
    method: "POST",
    endpoint,
    request,
    body,
  });
}

