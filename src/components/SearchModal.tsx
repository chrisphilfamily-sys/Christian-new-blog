import React, { useState } from 'react';
import { Article, ArticleCategory } from '../types';
import { Search, X, BookOpen, Tag, ArrowRight, Cross } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  categories: { name: ArticleCategory; description: string }[];
  onSelectCategory: (category: ArticleCategory) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  articles,
  onSelectArticle,
  categories,
  onSelectCategory,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const publishedArticles = articles.filter(a => a.status === 'PUBLISHED');

  const filteredArticles = publishedArticles.filter(art => {
    const q = query.toLowerCase().trim();
    if (!q) return true;
    return (
      art.title.toLowerCase().includes(q) ||
      art.excerpt.toLowerCase().includes(q) ||
      art.category.toLowerCase().includes(q) ||
      art.authorName.toLowerCase().includes(q) ||
      art.scriptureRefs.some(s => s.reference.toLowerCase().includes(q) || s.verse.toLowerCase().includes(q))
    );
  });

  return (
    <div id="search-modal-backdrop" className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex items-start justify-center pt-16 px-4">
      <div className="bg-stone-50 w-full max-w-3xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[85vh]">
        
        {/* Search Input Field */}
        <div className="p-4 border-b border-stone-200 flex items-center gap-3 bg-white">
          <Search className="w-5 h-5 text-amber-700" />
          <input
            id="search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by topic, scripture verse (e.g. Psalm 23), author, or title..."
            className="w-full text-base bg-transparent border-none outline-none text-stone-900 placeholder:text-stone-400 font-sans"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 text-stone-400 hover:text-stone-600">
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-3 py-1.5 text-xs font-semibold text-stone-600 hover:bg-stone-100 rounded-lg"
          >
            Esc
          </button>
        </div>

        {/* Search Results / Category Shortcuts */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Quick Categories Pills */}
          {!query && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-amber-700" />
                Browse Categories
              </h4>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => {
                      onSelectCategory(cat.name);
                      onClose();
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs font-medium bg-white hover:bg-amber-50 text-stone-700 hover:text-amber-900 border border-stone-200 hover:border-amber-300 transition-all shadow-sm"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results List */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-amber-700" />
              {query ? `Articles matching "${query}" (${filteredArticles.length})` : 'Recent Published Articles'}
            </h4>

            {filteredArticles.length === 0 ? (
              <div className="text-center py-10 bg-white rounded-xl border border-dashed border-stone-300 p-6">
                <Cross className="w-8 h-8 text-stone-300 mx-auto mb-2" />
                <p className="text-stone-600 font-medium text-sm">No articles found matching your search query.</p>
                <p className="text-stone-400 text-xs mt-1">Try searching for "grace", "Psalm", "devotions", or "faith".</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredArticles.map((art) => (
                  <div
                    key={art.id}
                    onClick={() => {
                      onSelectArticle(art);
                      onClose();
                    }}
                    className="group bg-white hover:bg-amber-50/60 p-4 rounded-xl border border-stone-200 hover:border-amber-300 transition-all cursor-pointer shadow-sm flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-semibold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-full">
                          {art.category}
                        </span>
                        <span className="text-stone-400">• {art.readTime}</span>
                        <span className="text-stone-500 font-medium">By {art.authorName}</span>
                      </div>
                      <h5 className="font-serif font-bold text-stone-900 text-base group-hover:text-amber-900">
                        {art.title}
                      </h5>
                      <p className="text-stone-600 text-xs line-clamp-2">
                        {art.excerpt}
                      </p>
                      {art.scriptureRefs.length > 0 && (
                        <div className="text-[11px] text-amber-900/80 font-medium pt-1">
                          Ref: {art.scriptureRefs.map(s => s.reference).join(', ')}
                        </div>
                      )}
                    </div>
                    <ArrowRight className="w-5 h-5 text-stone-400 group-hover:text-amber-700 group-hover:translate-x-1 transition-all flex-shrink-0 mt-2" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
