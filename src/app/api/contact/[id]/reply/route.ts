import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await request.json();
  return proxyToBackend({
    method: "POST",
    endpoint: `/contact/${params.id}/reply`,
    request,
    body,
  });
}

