import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ quizId: string }> }
) {
  const { quizId } = await params;
  const { searchParams } = new URL(request.url);
  const organizationId = searchParams.get("organizationId");
  
  // Build endpoint with query params if organizationId is provided
  const endpoint = organizationId
    ? `/quizzes/${quizId}/qrcode?organizationId=${organizationId}`
    : `/quizzes/${quizId}/qrcode`;
  
  return proxyToBackend({
    method: "GET",
    endpoint,
    request,
  });
}

