import { NextRequest, NextResponse } from "next/server";
import AppConfig from "@/constants/config";

const API_URL = AppConfig.backend.api_base_url;

type ProxyOptions = {
  method: string;
  endpoint: string;
  request: NextRequest;
  body?: any;
  params?: Record<string, string>;
  requireAuth?: boolean;
};

function normalizeCookieForFrontend(cookie: string): string {
  const parts = cookie.split(";").map((part) => part.trim());

  const nameValue = parts[0];
  if (!nameValue) return cookie;

  const normalizedParts = [nameValue];
  let hasPath = false;

  for (let i = 1; i < parts.length; i++) {
    const part = parts[i];
    const lowerPart = part.toLowerCase();

    if (lowerPart.startsWith("domain=")) {
      continue;
    }

    if (lowerPart.startsWith("path=")) {
      hasPath = true;
      normalizedParts.push("Path=/");
      continue;
    }

    normalizedParts.push(part);
  }

  if (!hasPath) {
    normalizedParts.push("Path=/");
  }

  return normalizedParts.join("; ");
}

export async function proxyToBackend({
  method,
  endpoint,
  request,
  body,
  params,
  requireAuth = true,
}: ProxyOptions) {
  try {
    const cookies = request.headers.get("cookie");

    // Build URL with query params if provided
    let url = `${API_URL}${endpoint}`;
    if (params && Object.keys(params).length > 0) {
      const searchParams = new URLSearchParams(params);
      url = `${url}?${searchParams.toString()}`;
    }

    if (
      endpoint === "/auth/refresh-token" ||
      endpoint === "/auth/login" ||
      endpoint === "/auth/google/complete-registration"
    ) {
      console.log(`[BFF Proxy] ${endpoint} request`, {
        hasCookies: !!cookies,
        cookieKeys: cookies
          ? cookies.split(";").map((c) => c.split("=")[0].trim())
          : [],
        hasRefreshToken: cookies?.includes("refreshToken"),
        hasAccessToken: cookies?.includes("accessToken"),
      });
    }

    let requestBody = body;
    if (
      requestBody === undefined &&
      ["POST", "PUT", "PATCH"].includes(method.toUpperCase())
    ) {
      try {
        const contentLength = request.headers.get("content-length");
        if (contentLength && parseInt(contentLength) > 0) {
          requestBody = await request.json();
        }
      } catch (e) {
        // This is fine - the request will be sent without a body
      }
    }

    const userAgent = request.headers.get("user-agent");
    const forwardedFor = request.headers.get("x-forwarded-for");
    const realIp = request.headers.get("x-real-ip");

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(requireAuth && cookies && { Cookie: cookies }),
        ...(userAgent && { "user-agent": userAgent }),
        ...(forwardedFor && { "x-forwarded-for": forwardedFor }),
        ...(realIp && { "x-real-ip": realIp }),
      },
      ...(requestBody && { body: JSON.stringify(requestBody) }),
      credentials: requireAuth ? "include" : "omit",
    });

    let data;
    try {
      const contentType = response.headers.get("content-type");
      if (contentType?.includes("application/json")) {
        data = await response.json();
      } else {
        data = { message: await response.text() };
      }

      if (
        endpoint === "/auth/refresh-token" ||
        endpoint === "/auth/login" ||
        endpoint === "/auth/google/complete-registration"
      ) {
        if (response.status === 200) {
          console.log(`[BFF Proxy] ${endpoint} successful`, {
            status: response.status,
            hasSetCookie: response.headers.has("set-cookie"),
            setCookieHeader: response.headers
              .get("set-cookie")
              ?.substring(0, 100),
          });
        } else {
          console.error(`[BFF Proxy] ${endpoint} failed`, {
            status: response.status,
            statusText: response.statusText,
            data,
          });
        }
      }
    } catch (parseError) {
      data = {
        message: "Failed to parse response",
        code: "PARSE_ERROR",
      };
    }

    const nextResponse = NextResponse.json(data, { status: response.status });

    try {
      let setCookieHeaders: string[] = [];

      if (typeof response.headers.getSetCookie === "function") {
        setCookieHeaders = response.headers.getSetCookie();
      } else {
        const setCookieHeader = response.headers.get("set-cookie");
        if (setCookieHeader) {
          setCookieHeaders = setCookieHeader.split(/,\s*(?=\w+\s*=\s*)/);
        }
      }

      if (endpoint === "/auth/logout") {
        const isProduction = process.env.NODE_ENV === "production";
        const cookieOptions = [
          `access_token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly; ${
            isProduction ? "Secure; " : ""
          }SameSite=Lax`,
          `refresh_token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly; ${
            isProduction ? "Secure; " : ""
          }SameSite=Lax`,
        ];

        cookieOptions.forEach((cookie) => {
          nextResponse.headers.append("Set-Cookie", cookie);
        });
      } else if (setCookieHeaders && setCookieHeaders.length > 0) {
        if (
          endpoint === "/auth/refresh-token" ||
          endpoint === "/auth/login" ||
          endpoint === "/auth/google/complete-registration"
        ) {
          console.log(`[BFF Proxy] Setting new cookies after ${endpoint}`, {
            cookieCount: setCookieHeaders.length,
            cookies: setCookieHeaders.map((c) => {
              const parts = c.split(";")[0].split("=");
              return {
                name: parts[0],
                hasValue: !!parts[1],
                preview: c.substring(0, 50),
              };
            }),
          });
        }

        setCookieHeaders.forEach((cookie) => {
          // Normalize cookie to remove domain restrictions and ensure proper path
          const normalizedCookie = normalizeCookieForFrontend(cookie.trim());
          nextResponse.headers.append("Set-Cookie", normalizedCookie);
        });
      } else {
        if (endpoint === "/auth/login" && response.status === 200) {
          const allHeaders = Array.from(response.headers.entries());
          console.log(
            "[BFF Proxy] All response headers:",
            allHeaders.map(([k, v]) => [k, v.substring(0, 50)])
          );
        } else if (endpoint === "/auth/refresh-token") {
        }
      }
    } catch (cookieError) {
      console.error("[BFF Proxy] Failed to copy cookies:", cookieError);
    }

    return nextResponse;
  } catch (error) {
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
