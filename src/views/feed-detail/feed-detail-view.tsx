import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, AlertTriangle } from "lucide-react";
import { and, eq } from "drizzle-orm";
import { db } from "@/shared/db";
import { feeds } from "@/shared/db/schema";
import { fetchFeed } from "@/shared/lib/rss-parser";
import { ArticleList } from "@/widgets/article-list/article-list";
import { Button } from "@/shared/ui/button";
import type { Article } from "@/entities/article/types";

type Props = {
  feedId: string;
  userId: string;
};

export async function FeedDetailView({ feedId, userId }: Props) {
  const [feed] = await db
    .select()
    .from(feeds)
    .where(and(eq(feeds.id, feedId), eq(feeds.userId, userId)))
    .limit(1);

  if (!feed) {
    notFound();
  }

  let articles: Article[] = [];
  let error: string | null = null;
  try {
    const parsed = await fetchFeed(feed.url);
    articles = parsed.articles;
  } catch (err) {
    error =
      err instanceof Error
        ? err.message
        : "피드를 불러오지 못했습니다";
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6">
      <div className="mb-5 flex items-center gap-2">
        <Button asChild variant="ghost" size="icon" aria-label="뒤로 가기">
          <Link href="/">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg font-bold tracking-tight">
            {feed.title}
          </h1>
          {feed.description && (
            <p className="truncate text-xs text-muted-foreground">
              {feed.description}
            </p>
          )}
        </div>
        {feed.siteUrl && (
          <Button asChild variant="ghost" size="icon" aria-label="사이트 열기">
            <a
              href={feed.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        )}
      </div>

      {error ? (
        <div className="flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p className="font-medium">피드를 불러올 수 없습니다</p>
            <p className="mt-1 text-destructive/90">{error}</p>
          </div>
        </div>
      ) : (
        <ArticleList articles={articles} />
      )}
    </main>
  );
}
