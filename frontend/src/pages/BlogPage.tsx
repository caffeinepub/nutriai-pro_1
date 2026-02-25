import { useState } from 'react';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import BlogArticleCard from '../components/BlogArticleCard';
import ArticleDetailModal from '../components/ArticleDetailModal';
import NewsletterSignupForm from '../components/NewsletterSignupForm';
import { MOCK_BLOG_ARTICLES, type BlogArticle } from '../data/mockBlogArticles';

const CATEGORIES = ['All', 'Nutrition', 'Fitness', 'Recipes', 'Wellness'] as const;
type Category = typeof CATEGORIES[number];

const CATEGORY_COLORS: Record<string, string> = {
  Nutrition: 'bg-primary/10 text-primary border-primary/20',
  Fitness: 'bg-secondary/10 text-secondary border-secondary/20',
  Recipes: 'bg-accent/10 text-accent-foreground border-accent/20',
  Wellness: 'bg-purple-100 text-purple-700 border-purple-200',
};

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  const featured = MOCK_BLOG_ARTICLES[0];
  const filtered = MOCK_BLOG_ARTICLES.slice(1).filter(
    a => activeCategory === 'All' || a.category === activeCategory
  );

  return (
    <div>
      {/* Hero / Featured Article */}
      <section className="relative overflow-hidden">
        <div className="h-72 sm:h-96 relative">
          <img
            src="/assets/generated/blog-hero-banner.dim_1200x400.png"
            alt="NutriAI Pro Blog"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 to-foreground/30" />
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-2xl">
                <Badge variant="outline" className={`mb-4 ${CATEGORY_COLORS[featured.category] || ''}`}>
                  {featured.category}
                </Badge>
                <h1 className="font-heading font-black text-2xl sm:text-4xl text-white mb-4 leading-tight">
                  {featured.title}
                </h1>
                <p className="text-white/80 text-sm sm:text-base mb-5 line-clamp-2">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-white/70 text-sm mb-5 flex-wrap">
                  <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{featured.author}</span>
                  <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{featured.date}</span>
                  <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{featured.readTime}</span>
                </div>
                <Button
                  onClick={() => setSelectedArticle(featured)}
                  className="bg-white text-foreground hover:bg-white/90 gap-2 font-heading font-semibold"
                >
                  Read Article <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-16 bg-background-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex gap-2 flex-wrap mb-10">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-heading font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-primary text-primary-foreground shadow-brand-green'
                    : 'bg-white text-muted-foreground hover:text-foreground shadow-neu-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <p className="text-4xl mb-3">📝</p>
              <p className="font-heading font-semibold">No articles in this category yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-16">
              {filtered.map(article => (
                <BlogArticleCard key={article.id} article={article} onClick={setSelectedArticle} />
              ))}
            </div>
          )}

          {/* Newsletter */}
          <div className="bg-gradient-brand rounded-3xl p-10 text-center">
            <div className="text-4xl mb-4">📬</div>
            <h2 className="font-heading font-black text-3xl text-white mb-3">
              Get Weekly Nutrition Insights
            </h2>
            <p className="text-white/80 mb-8 max-w-md mx-auto">
              Join 50,000+ subscribers getting evidence-based nutrition tips, recipes, and health research every week.
            </p>
            <div className="bg-white rounded-2xl p-6 max-w-md mx-auto">
              <NewsletterSignupForm />
            </div>
          </div>
        </div>
      </section>

      <ArticleDetailModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
    </div>
  );
}
