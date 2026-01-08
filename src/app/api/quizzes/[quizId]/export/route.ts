import { NextRequest, NextResponse } from "next/server";
import AppConfig from "@/constants/config";

const API_URL = AppConfig.backend.api_base_url;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ quizId: string }> }
) {
  const { quizId } = await params;
  const { searchParams } = new URL(request.url);
  const organizationId = searchParams.get("organizationId");
  const format = searchParams.get("format") || "csv";
  
  const endpoint = organizationId
    ? `/quizzes/${quizId}/export?organizationId=${encodeURIComponent(organizationId)}&format=${format}`
    : `/quizzes/${quizId}/export?format=${format}`;
  
  const cookies = request.headers.get("cookie");
  
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "GET",
    headers: {
      ...(cookies && { Cookie: cookies }),
    },
    credentials: "include",
  });

  if (!response.ok) {
    return NextResponse.json(
      { success: false, message: "Failed to export statistics" },
      { status: response.status }
    );
  }

  const blob = await response.blob();
  const contentDisposition = response.headers.get("content-disposition");
  const contentType = response.headers.get("content-type") || (format === "xlsx" ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" : "text/csv; charset=utf-8");
  
  return new NextResponse(blob, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      ...(contentDisposition && { "Content-Disposition": contentDisposition }),
    },
  });
}

