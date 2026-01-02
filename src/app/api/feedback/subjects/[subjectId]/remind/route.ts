import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ subjectId: string }> }
) {
  const { subjectId } = await params;

  return proxyToBackend({
    method: "POST",
    endpoint: `/feedback/subjects/${subjectId}/remind`,
    request,
  });
}
