import Link from "next/link";
import { ChevronRight, Rss } from "lucide-react";
import { DeleteFeedButton } from "@/features/delete-feed/delete-feed-button";
import type { FeedSummary } from "@/entities/feed/types";

type Props = {
  feeds: FeedSummary[];
};

export function FeedList({ feeds }: Props) {
  if (feeds.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card/30 px-6 py-16 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Rss className="h-6 w-6" />
        </div>
        <h3 className="text-base font-semibold">아직 등록된 RSS가 없어요</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          상단의 &ldquo;RSS 추가&rdquo; 버튼으로 첫 피드를 등록해보세요.
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {feeds.map((feed) => (
        <li
          key={feed.id}
          className="group flex items-center gap-2 rounded-lg border border-border bg-card p-1 pr-2 transition-colors hover:border-foreground/20"
        >
          <Link
            href={`/feeds/${feed.id}`}
            className="flex flex-1 items-center gap-3 rounded-md p-3 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <Rss className="h-5 w-5" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-sm font-medium">
                {feed.title}
              </span>
              {feed.description ? (
                <span className="truncate text-xs text-muted-foreground">
                  {feed.description}
                </span>
              ) : (
                <span className="truncate text-xs text-muted-foreground">
                  {feed.url}
                </span>
              )}
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
          <DeleteFeedButton feedId={feed.id} feedTitle={feed.title} />
        </li>
      ))}
    </ul>
  );
}
