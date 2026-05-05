import { NextResponse } from "next/server";
import { and, desc, eq } from "drizzle-orm";
import { auth } from "@/shared/auth";
import { ensureUserExists } from "@/shared/auth/ensure-user";
import { db } from "@/shared/db";
import { feeds } from "@/shared/db/schema";
import { fetchFeed } from "@/shared/lib/rss-parser";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const rows = await db
    .select()
    .from(feeds)
    .where(eq(feeds.userId, session.user.id))
    .orderBy(desc(feeds.createdAt));
  return NextResponse.json({ feeds: rows });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureUserExists(session.user);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다" }, { status: 400 });
  }

  const url = (body as { url?: string }).url?.trim();
  if (!url) {
    return NextResponse.json(
      { error: "RSS 주소를 입력해주세요" },
      { status: 400 }
    );
  }

  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
      throw new Error("invalid protocol");
    }
  } catch {
    return NextResponse.json(
      { error: "유효한 URL이 아닙니다" },
      { status: 400 }
    );
  }

  const existing = await db
    .select()
    .from(feeds)
    .where(and(eq(feeds.userId, session.user.id), eq(feeds.url, url)))
    .limit(1);
  if (existing.length > 0) {
    return NextResponse.json(
      { error: "이미 등록된 RSS 주소입니다" },
      { status: 409 }
    );
  }

  let parsed;
  try {
    parsed = await fetchFeed(url);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "피드를 불러오지 못했습니다";
    return NextResponse.json({ error: message }, { status: 422 });
  }

  const [created] = await db
    .insert(feeds)
    .values({
      userId: session.user.id,
      url,
      title: parsed.title,
      description: parsed.description,
      siteUrl: parsed.siteUrl,
    })
    .returning();

  return NextResponse.json({ feed: created }, { status: 201 });
}
