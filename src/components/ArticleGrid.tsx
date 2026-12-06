import type { Article } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";

interface ArticleGridProps {
  articles: Article[];
  compact?: boolean;
}

export default function ArticleGrid({ articles, compact = false }: ArticleGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} compact={compact} />
      ))}
    </div>
  );
}
