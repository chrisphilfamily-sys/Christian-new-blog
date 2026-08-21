import React, { useState } from 'react';
import { Article, ArticleCategory } from '../types';
import { VerseOfTheDay } from './VerseOfTheDay';
import { CATEGORIES } from '../data/initialArticles';
import { 
  BookOpen, Clock, Heart, BookMarked, User, Tag, Sparkles, 
  ArrowRight, Search, Filter, Cross, Check 
} from 'lucide-react';
import { motion } from 'motion/react';

interface ReaderViewProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  onOpenSearch: () => void;
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
  onOpenWriterPortal: () => void;
}

export const ReaderView: React.FC<ReaderViewProps> = ({
  articles,
  onSelectArticle,
  onOpenSearch,
  selectedCategory,
  onSelectCategory,
  onOpenWriterPortal,
}) => {
  const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'amens'>('recent');

  // Filter only published articles for Reader view
  const publishedArticles = articles.filter(a => a.status === 'PUBLISHED');

  const filtered = publishedArticles.filter(art => {
    if (!selectedCategory) return true;
    return art.category === selectedCategory;
  });

  const sortedArticles = [...filtered].sort((a, b) => {
    if (sortBy === 'popular') return b.views - a.views;
    if (sortBy === 'amens') return b.amens - a.amens;
    return new Date(b.publishedAt || b.submittedAt).getTime() - new Date(a.publishedAt || a.submittedAt).getTime();
  });

  const featuredArticle = publishedArticles[0];

  return (
    <div id="reader-view-container" className="space-y-10 pb-16">
      
      {/* Hero Welcome Banner */}
      <section className="relative rounded-3xl bg-stone-900 text-stone-100 p-8 md:p-12 overflow-hidden border border-amber-900/30 shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-950/80 border border-amber-700/60 text-amber-300 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Cross className="w-3.5 h-3.5 text-amber-400" />
            Grace &amp; Truth Journal
          </div>

          <h1 className="font-serif text-3xl md:text-5xl font-bold leading-tight text-amber-50">
            Biblical Reflection for the Daily Walk
          </h1>

          <p className="text-stone-300 text-base md:text-lg leading-relaxed font-sans">
            Discover devotionals, deep theological essays, and practical Christian wisdom written by pastors, scholars, and guest writers across the global Church.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-md transition-all"
            >
              <Search className="w-4 h-4" />
              <span>Explore Journal Articles</span>
            </button>

            <button
              onClick={onOpenWriterPortal}
              className="flex items-center gap-2 bg-stone-800 hover:bg-stone-700 text-amber-200 border border-stone-700 px-5 py-2.5 rounded-xl text-xs font-semibold transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Become a Guest Writer</span>
            </button>
          </div>
        </div>
      </section>

      {/* Daily Verse Component */}
      <VerseOfTheDay />

      {/* Featured Main Article Showcase */}
      {featuredArticle && !selectedCategory && (
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-stone-200 pb-2">
            <h2 className="font-serif text-2xl font-bold text-stone-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-700" />
              Featured Editorial Highlight
            </h2>
            <span className="text-xs text-stone-500 font-semibold uppercase tracking-wider">Editor's Choice</span>
          </div>

          <div 
            onClick={() => onSelectArticle(featuredArticle)}
            className="group bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-7 relative h-64 lg:h-auto min-h-[280px]">
              <img
                src={featuredArticle.coverImage}
                alt={featuredArticle.title}
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-amber-600 text-stone-950 font-bold px-3 py-1 rounded-full text-xs shadow-sm uppercase tracking-wider">
                {featuredArticle.category}
              </div>
            </div>

            <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between space-y-4 bg-gradient-to-b from-stone-50 to-white">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-stone-500">
                  <span className="flex items-center gap-1 font-medium text-stone-700">
                    <User className="w-3.5 h-3.5 text-amber-700" />
                    {featuredArticle.authorName}
                  </span>
                  <span>•</span>
                  <span>{featuredArticle.readTime}</span>
                </div>

                <h3 className="font-serif text-2xl md:text-3xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors leading-snug">
                  {featuredArticle.title}
                </h3>

                <p className="text-stone-600 text-sm leading-relaxed line-clamp-3 font-sans">
                  {featuredArticle.excerpt}
                </p>
              </div>

              {featuredArticle.scriptureRefs.length > 0 && (
                <div className="bg-amber-50/80 p-3 rounded-xl border border-amber-200/80 text-xs text-amber-900 font-medium">
                  <span className="font-bold text-amber-950 block">Scripture Anchor:</span>
                  "{featuredArticle.scriptureRefs[0].verse}" ({featuredArticle.scriptureRefs[0].reference})
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-xs text-stone-500">
                <span className="flex items-center gap-1 text-amber-800 font-bold">
                  <Heart className="w-4 h-4 fill-amber-600 text-amber-600" />
                  {featuredArticle.amens} Amens
                </span>
                <span className="flex items-center gap-1 text-stone-700 font-bold group-hover:translate-x-1 transition-transform">
                  Read Article <ArrowRight className="w-4 h-4 text-amber-700" />
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category Pills Header & Sort Controls */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              {selectedCategory ? `${selectedCategory} Articles` : 'Browse Journal Collection'}
            </h2>
            <p className="text-xs text-stone-500">
              {selectedCategory ? `Filter applied for category: ${selectedCategory}` : 'Select a topic to narrow your reading'}
            </p>
          </div>

          {/* Sort selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-stone-500 font-medium">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="text-xs font-semibold bg-white border border-stone-200 rounded-lg px-3 py-1.5 text-stone-800 outline-none focus:border-amber-600"
            >
              <option value="recent">Most Recent</option>
              <option value="popular">Most Read</option>
              <option value="amens">Most Amens</option>
            </select>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => onSelectCategory(null)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap shadow-xs ${
              selectedCategory === null
                ? 'bg-stone-900 text-amber-300 shadow-sm'
                : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-200'
            }`}
          >
            All Categories ({publishedArticles.length})
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => onSelectCategory(cat.name)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap shadow-xs ${
                selectedCategory === cat.name
                  ? 'bg-amber-700 text-amber-50 shadow-sm font-bold'
                  : 'bg-white hover:bg-amber-50/80 text-stone-700 hover:text-amber-900 border border-stone-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {sortedArticles.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-stone-300 p-8 space-y-3">
            <BookOpen className="w-10 h-10 text-amber-700/60 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-stone-800">No articles found in this category yet</h3>
            <p className="text-xs text-stone-500 max-w-md mx-auto">
              Check back soon as guest writers and editors submit new articles daily.
            </p>
            <button
              onClick={() => onSelectCategory(null)}
              className="text-xs font-bold text-amber-800 underline pt-2"
            >
              View All Articles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedArticles.map((article) => (
              <motion.div
                key={article.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                onClick={() => onSelectArticle(article)}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  {/* Thumbnail Image */}
                  <div className="relative h-48 w-full bg-stone-900 overflow-hidden">
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-xs text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-md border border-amber-800/40 uppercase">
                      {article.category}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span className="font-semibold text-stone-800 flex items-center gap-1">
                        <User className="w-3 h-3 text-amber-700" />
                        {article.authorName}
                      </span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-amber-900 transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-stone-600 text-xs leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                {/* Footer Metadata */}
                <div className="px-5 pb-5 pt-2 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500 mt-auto">
                  <span className="flex items-center gap-1 font-semibold text-amber-800">
                    <Heart className="w-3.5 h-3.5 fill-amber-600 text-amber-600" />
                    {article.amens} Amens
                  </span>
                  <span className="text-stone-400 font-medium">
                    {new Date(article.publishedAt || article.submittedAt).toLocaleDateString()}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
};
