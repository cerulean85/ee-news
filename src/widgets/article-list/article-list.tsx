import { ExternalLink, Calendar, User } from "lucide-react";
import { formatDate } from "@/shared/lib/format";
import type { Article } from "@/entities/article/types";

type Props = {
  articles: Article[];
};

export function ArticleList({ articles }: Props) {
  if (articles.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-card/30 px-6 py-16 text-center">
        <p className="text-sm text-muted-foreground">
          이 피드에는 기사가 없어요
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {articles.map((article) => {
        const published = formatDate(article.publishedAt);
        return (
          <li
            key={article.id}
            className="rounded-lg border border-border bg-card transition-colors hover:border-foreground/20"
          >
            <a
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col gap-2 p-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold leading-snug">
                  {article.title}
                </h3>
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              </div>
              {article.description && (
                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {article.description}
                </p>
              )}
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                {published && (
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {published}
                  </span>
                )}
                {article.author && (
                  <span className="inline-flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {article.author}
                  </span>
                )}
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
