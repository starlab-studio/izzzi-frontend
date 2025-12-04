import { NextRequest, NextResponse } from "next/server";

import AppConfig from "@/constants/config";

const API_URL = AppConfig.backend.api_base_url;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const response = await fetch(`${API_URL}/auth/signin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.json();
      return NextResponse.json(error, { status: response.status });
    }

    const data = await response.json();
    const cookies = response.headers.get("set-cookie");
    const nextResponse = NextResponse.json(data);

    if (cookies) {
      const cookieArray = cookies.split(", ");
      cookieArray.forEach((cookie) => {
        nextResponse.headers.append("Set-Cookie", cookie);
      });
    }

    return nextResponse;
  } catch (error) {
    console.log("ERROR FROM PROXY : ", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
