import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ organizationId: string; classId: string }> }
) {
  const { organizationId, classId } = await params;
  
  return proxyToBackend({
    method: "POST",
    endpoint: `/organizations/${organizationId}/classes/${classId}/archive`,
    request,
  });
}

