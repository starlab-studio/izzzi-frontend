import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(request: NextRequest) {
  return proxyToBackend({
    method: "GET",
    endpoint: "/profile",
    request,
  });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  return proxyToBackend({
    method: "PUT",
    endpoint: "/profile",
    request,
    body,
  });
}

export async function DELETE(request: NextRequest) {
  return proxyToBackend({
    method: "DELETE",
    endpoint: "/profile",
    request,
  });
}

