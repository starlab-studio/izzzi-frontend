import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ organizationId: string }> }
) {
  const organizationId = (await params).organizationId;
  const { searchParams } = new URL(request.url);
  const archived = searchParams.get("archived");
  
  const endpoint = archived !== null
    ? `/organizations/${organizationId}/classes?archived=${archived}`
    : `/organizations/${organizationId}/classes`;
  
  return proxyToBackend({
    method: "GET",
    endpoint,
    request,
  });
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ organizationId: string }> }
) {
  const organizationId = (await params).organizationId;
  const body = await request.json();
  
  return proxyToBackend({
    method: "POST",
    endpoint: `/organizations/${organizationId}/classes`,
    request,
    body,
  });
}