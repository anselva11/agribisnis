import React, { useState } from 'react';
import { PageId, NewsArticle } from '../types';
import { NEWS_ARTICLES } from '../data/news';
import { PageHero } from '../components/common/PageHero';
import { SectionHeader } from '../components/common/SectionHeader';
import { 
  Calendar, 
  Clock, 
  ArrowRight, 
  FileText, 
  X, 
  Share2, 
  Building,
  Check
} from 'lucide-react';

interface NewsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenInquire: () => void;
}

export const NewsPage: React.FC<NewsPageProps> = ({ onNavigate, onOpenInquire }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const categories = ['All', 'Corporate', 'Industrial Operations', 'Sustainability', 'Market Brief'];

  const filteredNews = selectedCategory === 'All'
    ? NEWS_ARTICLES
    : NEWS_ARTICLES.filter(a => a.category === selectedCategory);

  const handleShare = () => {
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="w-full">
      <PageHero
        badge="Press & Disclosures"
        title="News & Corporate Updates"
        description="Official announcements, operational milestones, agro-industrial perspectives, and market reports from PT Agrinusa Industri Indonesia."
        image="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80"
        currentPage="News & Updates"
        onNavigateHome={() => onNavigate('home')}
      />

      {/* Category Filter Tabs */}
      <section className="bg-white border-b border-charcoal-border sticky top-[72px] sm:top-[80px] z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 text-xs uppercase tracking-wider font-semibold transition-colors shrink-0 ${
                selectedCategory === cat
                  ? 'bg-forest text-white'
                  : 'bg-ivory text-charcoal hover:bg-forest/10 border border-charcoal-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* News Articles Grid */}
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredNews.map((article) => (
              <div
                key={article.id}
                className="bg-white border border-charcoal-border hover:border-gold transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-corporate overflow-hidden group"
              >
                <div>
                  <div className="relative h-64 overflow-hidden bg-forest-950">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-[0.9]"
                    />
                    <div className="absolute top-4 left-4 bg-forest-950/85 text-gold text-[10px] font-mono uppercase tracking-widest px-3 py-1 border border-gold/40">
                      {article.category}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex items-center gap-4 text-xs text-charcoal-muted font-medium">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                        <span>{article.date}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-gold-dark" />
                        <span>{article.readTime}</span>
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl text-forest-950 group-hover:text-forest transition-colors leading-snug">
                      {article.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 sm:p-8 pt-0 border-t border-charcoal-border/50 flex items-center justify-between mt-4">
                  <button
                    onClick={() => setActiveArticle(article)}
                    className="text-xs uppercase tracking-wider font-semibold text-forest hover:text-gold-dark transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Read Full Statement</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <span className="text-[11px] font-mono text-charcoal-light">
                    PT Agrinusa Industri Indonesia
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Article Detail Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div 
            className="fixed inset-0 bg-forest-950/80 backdrop-blur-sm"
            onClick={() => setActiveArticle(null)}
          />

          <div className="relative bg-white border border-charcoal-border shadow-2xl max-w-3xl w-full p-6 sm:p-10 z-10 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-5 right-5 p-2 text-charcoal-light hover:text-forest transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="border-b border-charcoal-border pb-5">
                <div className="flex items-center gap-3 text-xs text-agri font-semibold uppercase tracking-widest mb-2">
                  <span>{activeArticle.category}</span>
                  <span>•</span>
                  <span>Official Release</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl text-forest-950 leading-tight">
                  {activeArticle.title}
                </h2>
                <div className="flex items-center gap-4 text-xs text-charcoal-muted mt-3">
                  <span>{activeArticle.date}</span>
                  <span>•</span>
                  <span>{activeArticle.readTime}</span>
                  <span>•</span>
                  <span className="text-forest font-medium">Jakarta, Indonesia</span>
                </div>
              </div>

              {/* Main Image in Reader */}
              <div className="h-64 sm:h-72 overflow-hidden border border-charcoal-border">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Summary Lead */}
              <p className="text-base text-forest-950 font-medium italic leading-relaxed border-l-2 border-gold pl-4 bg-ivory py-2">
                {activeArticle.summary}
              </p>

              {/* Article Paragraphs */}
              <div className="space-y-4 text-sm sm:text-base text-charcoal leading-relaxed font-normal">
                {activeArticle.content.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Corporate Footer in Reader */}
              <div className="pt-6 border-t border-charcoal-border flex items-center justify-between text-xs text-charcoal-muted">
                <div>
                  <strong className="block text-forest">PT Agrinusa Industri Indonesia</strong>
                  <span>Corporate Communications & Investor Relations Desk</span>
                </div>

                <button
                  onClick={handleShare}
                  className="px-3 py-1.5 bg-ivory hover:bg-charcoal-border text-charcoal font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 border border-charcoal-border"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-agri" /> : <Share2 className="w-3.5 h-3.5 text-gold-dark" />}
                  <span>{copiedLink ? 'Link Copied' : 'Share Article'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
