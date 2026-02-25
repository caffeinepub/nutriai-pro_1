import { Calendar, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { BlogArticle } from '../data/mockBlogArticles';

const CATEGORY_COLORS: Record<string, string> = {
  Nutrition: 'bg-primary/10 text-primary border-primary/20',
  Fitness: 'bg-secondary/10 text-secondary border-secondary/20',
  Recipes: 'bg-accent/10 text-accent-foreground border-accent/20',
  Wellness: 'bg-purple-100 text-purple-700 border-purple-200',
};

interface BlogArticleCardProps {
  article: BlogArticle;
  onClick: (article: BlogArticle) => void;
}

export default function BlogArticleCard({ article, onClick }: BlogArticleCardProps) {
  return (
    <button
      onClick={() => onClick(article)}
      className="bg-white rounded-2xl shadow-neu hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden text-left w-full group"
    >
      <div className="h-36 bg-gradient-to-br from-muted to-background flex items-center justify-center text-6xl">
        {article.emoji}
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="outline" className={`text-xs ${CATEGORY_COLORS[article.category] || ''}`}>
            {article.category}
          </Badge>
        </div>
        <h3 className="font-heading font-semibold text-sm text-foreground leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">{article.excerpt}</p>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{article.date}</span>
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{article.readTime}</span>
        </div>
      </div>
    </button>
  );
}
