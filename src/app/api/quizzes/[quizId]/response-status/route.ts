import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ quizId: string }> }
) {
  const { quizId } = await params;
  
  return proxyToBackend({
    method: "GET",
    endpoint: `/quizzes/${quizId}/response-status`,
    request,
  });
}

