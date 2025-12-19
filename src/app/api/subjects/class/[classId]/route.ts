import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ classId: string }> }
) {
  const { classId } = await params;
  const { searchParams } = new URL(request.url);
  const organizationId = searchParams.get("organizationId");
  
  // Build endpoint with query params if organizationId is provided
  const endpoint = organizationId
    ? `/subjects/class/${classId}?organizationId=${organizationId}`
    : `/subjects/class/${classId}`;
  
  return proxyToBackend({
    method: "GET",
    endpoint,
    request,
  });
}
