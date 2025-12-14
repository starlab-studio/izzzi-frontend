import { NextRequest, NextResponse } from "next/server";
import AppConfig from "@/constants/config";

const API_URL = AppConfig.backend.api_base_url;

type ProxyOptions = {
  method: string;
  endpoint: string;
  request: NextRequest;
  body?: any;
};

export async function proxyToBackend({
  method,
  endpoint,
  request,
  body,
}: ProxyOptions) {
  try {
    const cookies = request.headers.get("cookie");

    const response = await fetch(`${API_URL}${endpoint}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(cookies && { Cookie: cookies }),
      },
      ...(body && { body: JSON.stringify(body) }),
      credentials: "include",
    });

    let data;
    const contentType = response.headers.get("content-type");
    if (contentType?.includes("application/json")) {
      data = await response.json();
    } else {
      data = { message: await response.text() };
    }

    const nextResponse = NextResponse.json(data, { status: response.status });

    const setCookieHeaders = response.headers.getSetCookie?.() || [];
    setCookieHeaders.forEach((cookie) => {
      nextResponse.headers.append("Set-Cookie", cookie);
    });

    return nextResponse;
  } catch (error) {
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
