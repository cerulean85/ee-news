import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { auth } from "@/shared/auth";
import { db } from "@/shared/db";
import { feeds } from "@/shared/db/schema";
import { fetchFeed } from "@/shared/lib/rss-parser";

type Context = { params: Promise<{ id: string }> };

export async function GET(_req: Request, ctx: Context) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await ctx.params;

  const [feed] = await db
    .select()
    .from(feeds)
    .where(and(eq(feeds.id, id), eq(feeds.userId, session.user.id)))
    .limit(1);

  if (!feed) {
    return NextResponse.json(
      { error: "피드를 찾을 수 없습니다" },
      { status: 404 }
    );
  }

  try {
    const parsed = await fetchFeed(feed.url);
    return NextResponse.json({
      feed: {
        id: feed.id,
        title: parsed.title || feed.title,
        description: parsed.description ?? feed.description,
        siteUrl: parsed.siteUrl ?? feed.siteUrl,
        url: feed.url,
      },
      articles: parsed.articles,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "피드를 불러오지 못했습니다";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
