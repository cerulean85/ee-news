import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { auth } from "@/shared/auth";
import { db } from "@/shared/db";
import { feeds } from "@/shared/db/schema";

type Context = { params: Promise<{ id: string }> };

export async function DELETE(_req: Request, ctx: Context) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await ctx.params;
  const result = await db
    .delete(feeds)
    .where(and(eq(feeds.id, id), eq(feeds.userId, session.user.id)))
    .returning({ id: feeds.id });

  if (result.length === 0) {
    return NextResponse.json({ error: "피드를 찾을 수 없습니다" }, {
      status: 404,
    });
  }
  return NextResponse.json({ ok: true });
}
