import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ accessToken: string }> }
) {
  const { accessToken } = await params;
  
  return proxyToBackend({
    method: "GET",
    endpoint: `/public/quizzes/${accessToken}`,
    request,
  });
}

