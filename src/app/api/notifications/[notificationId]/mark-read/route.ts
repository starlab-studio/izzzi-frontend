import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ notificationId: string }> }
) {
  const { notificationId } = await params;

  return proxyToBackend({
    method: "PATCH",
    endpoint: `/notifications/${notificationId}/mark-read`,
    request,
  });
}
