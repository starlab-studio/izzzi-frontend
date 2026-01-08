import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ organizationId: string }> }
) {
  const organizationId = (await params).organizationId;
  
  return proxyToBackend({
    method: "GET",
    endpoint: `/organizations/${organizationId}/quiz-templates/pairs`,
    request,
  });
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ organizationId: string }> }
) {
  const organizationId = (await params).organizationId;
  
  return proxyToBackend({
    method: "POST",
    endpoint: `/organizations/${organizationId}/quiz-templates/pairs`,
    request,
  });
}

