import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ organizationId: string }> }
) {
  const id = (await params).organizationId;
  console.log("ID ", id);
  return proxyToBackend({
    method: "GET",
    endpoint: `/organizations/${id}`,
    request,
  });
}
