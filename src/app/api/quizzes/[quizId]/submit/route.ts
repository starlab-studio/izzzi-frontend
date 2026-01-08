import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ quizId: string }> }
) {
  const { quizId } = await params;
  
  return proxyToBackend({
    method: "POST",
    endpoint: `/quizzes/${quizId}/submit`,
    request,
  });
}

