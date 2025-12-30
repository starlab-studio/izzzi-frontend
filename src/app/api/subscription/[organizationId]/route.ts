import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ organizationId: string }> }
) {
  const { organizationId } = await params;
  const endpoint = `/subscription/${organizationId}`;

  return proxyToBackend({
    method: "POST",
    endpoint,
    request,
  });
}
