import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ organizationId: string; classId: string }> }
) {
  const { organizationId, classId } = await params;
  
  return proxyToBackend({
    method: "GET",
    endpoint: `/organizations/${organizationId}/classes/${classId}`,
    request,
  });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ organizationId: string; classId: string }> }
) {
  const { organizationId, classId } = await params;
  const body = await request.json();
  
  return proxyToBackend({
    method: "PUT",
    endpoint: `/organizations/${organizationId}/classes/${classId}`,
    request,
    body,
  });
}

