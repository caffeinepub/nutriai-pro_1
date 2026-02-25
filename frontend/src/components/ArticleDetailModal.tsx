import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User } from 'lucide-react';
import type { BlogArticle } from '../data/mockBlogArticles';

const CATEGORY_COLORS: Record<string, string> = {
  Nutrition: 'bg-primary/10 text-primary border-primary/20',
  Fitness: 'bg-secondary/10 text-secondary border-secondary/20',
  Recipes: 'bg-accent/10 text-accent-foreground border-accent/20',
  Wellness: 'bg-purple-100 text-purple-700 border-purple-200',
};

interface ArticleDetailModalProps {
  article: BlogArticle | null;
  onClose: () => void;
}

export default function ArticleDetailModal({ article, onClose }: ArticleDetailModalProps) {
  if (!article) return null;

  return (
    <Dialog open={!!article} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className={`text-xs ${CATEGORY_COLORS[article.category] || ''}`}>
              {article.category}
            </Badge>
          </div>
          <DialogTitle className="font-heading text-xl leading-snug text-left">{article.title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="h-40 bg-gradient-to-br from-muted to-background rounded-xl flex items-center justify-center text-7xl">
            {article.emoji}
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
            <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{article.author} · {article.authorRole}</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{article.date}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{article.readTime}</span>
          </div>

          <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed">
            {article.content.split('\n\n').map((para, i) => {
              if (para.startsWith('**') || para.includes('**')) {
                return (
                  <p key={i} className="mb-3 text-foreground/80"
                    dangerouslySetInnerHTML={{
                      __html: para.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>')
                    }}
                  />
                );
              }
              return <p key={i} className="mb-3">{para}</p>;
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
