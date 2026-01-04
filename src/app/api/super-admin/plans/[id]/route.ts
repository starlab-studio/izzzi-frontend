import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  return proxyToBackend({
    method: "PATCH",
    endpoint: `/super-admin/plans/${id}`,
    request,
    body,
  });
}

