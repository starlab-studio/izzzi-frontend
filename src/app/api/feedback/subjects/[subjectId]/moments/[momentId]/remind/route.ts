import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ subjectId: string; momentId: string }> }
) {
  const { subjectId, momentId } = await params;

  return proxyToBackend({
    method: "POST",
    endpoint: `/feedback/subjects/${subjectId}/moments/${momentId}/remind`,
    request,
  });
}
