import { desc, eq } from "drizzle-orm";
import { db } from "@/shared/db";
import { feeds } from "@/shared/db/schema";
import { AddFeedDialog } from "@/features/add-feed/add-feed-dialog";
import { FeedList } from "@/widgets/feed-list/feed-list";
import type { FeedSummary } from "@/entities/feed/types";

type Props = { userId: string };

export async function HomeView({ userId }: Props) {
  const rows = await db
    .select()
    .from(feeds)
    .where(eq(feeds.userId, userId))
    .orderBy(desc(feeds.createdAt));

  const feedList: FeedSummary[] = rows.map((r) => ({
    id: r.id,
    url: r.url,
    title: r.title,
    description: r.description,
    siteUrl: r.siteUrl,
    createdAt: r.createdAt.toISOString(),
  }));

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight">내 피드</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            구독 중인 RSS 피드 {feedList.length}개
          </p>
        </div>
        <AddFeedDialog />
      </div>
      <FeedList feeds={feedList} />
    </main>
  );
}
