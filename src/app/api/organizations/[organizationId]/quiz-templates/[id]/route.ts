import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ organizationId: string; id: string }> }
) {
  const { organizationId, id } = await params;
  
  return proxyToBackend({
    method: "GET",
    endpoint: `/organizations/${organizationId}/quiz-templates/${id}`,
    request,
  });
}

