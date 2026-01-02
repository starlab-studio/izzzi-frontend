import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ subjectId: string }> }
) {
  const { subjectId } = await params;

  return proxyToBackend({
    method: "GET",
    endpoint: `/feedback/subjects/${subjectId}`,
    request,
  });
}
