import { NextRequest } from "next/server";
import { proxyToBackend } from "@/lib/api/api-proxy";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const organizationId = searchParams.get("organizationId");
  const tab = searchParams.get("tab");
  const search = searchParams.get("search");
  const sort = searchParams.get("sort");
  const filter = searchParams.get("filter");

  const queryParams = new URLSearchParams();
  if (organizationId) queryParams.append("organizationId", organizationId);
  if (tab) queryParams.append("tab", tab);
  if (search) queryParams.append("search", search);
  if (sort) queryParams.append("sort", sort);
  if (filter) queryParams.append("filter", filter);

  const endpoint = `/v1/feedback/subjects${
    queryParams.toString() ? `?${queryParams.toString()}` : ""
  }`;

  return proxyToBackend({
    method: "GET",
    endpoint,
    request,
  });
}
