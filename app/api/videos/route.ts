import { NextResponse } from "next/server";
import { getVideos } from "@/lib/youtube";

/** Paginated video list for the "Load more" button. API key stays server-side. */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const pageToken = searchParams.get("pageToken")?.slice(0, 200) || undefined;
  const page = await getVideos({ pageToken });
  return NextResponse.json(page, {
    status: page.status === "error" ? 502 : 200,
    headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
