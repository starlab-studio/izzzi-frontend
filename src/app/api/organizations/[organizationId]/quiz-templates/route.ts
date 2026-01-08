import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ organizationId: string }> }
) {
  const organizationId = (await params).organizationId;
  const body = await request.json();
  
  return proxyToBackend({
    method: "POST",
    endpoint: `/organizations/${organizationId}/quiz-templates`,
    request,
    body,
  });
}

