import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const params = Object.fromEntries(searchParams.entries());

  return proxyToBackend({
    method: "GET",
    endpoint: "/super-admin/organizations",
    request,
    params,
  });
}

