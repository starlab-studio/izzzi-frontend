import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const queryString = searchParams.toString();
  const endpoint = `/subscription/calculate-price${
    queryString ? `?${queryString}` : ""
  }`;

  return proxyToBackend({
    method: "GET",
    endpoint,
    request,
  });
}
