import React, { useState } from 'react';
import { Article, UserRole, ArticleCategory } from './types';
import { INITIAL_ARTICLES, CATEGORIES } from './data/initialArticles';
import { RoleSwitcherBar } from './components/RoleSwitcherBar';
import { Header } from './components/Header';
import { ReaderView } from './components/ReaderView';
import { GuestWriterPortal } from './components/GuestWriterPortal';
import { AdminConsole } from './components/AdminConsole';
import { ArticleDetailModal } from './components/ArticleDetailModal';
import { SearchModal } from './components/SearchModal';
import { Footer } from './components/Footer';

export default function App() {
  // Articles state initialized with realistic seed data
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);

  // Active Role: 'READER' | 'GUEST_WRITER' | 'ADMINISTRATOR'
  const [currentRole, setCurrentRole] = useState<UserRole>('READER');

  // Navigation tab for Header
  const [activeNavTab, setActiveNavTab] = useState<string>('home');

  // Selected Category filter for Reader view
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Selected Article for Reading Modal
  const [readingArticle, setReadingArticle] = useState<Article | null>(null);

  // Search Modal open state
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  // Bookmarks state (set of article IDs)
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set(['art-1']));

  // Counters for Role Switcher Bar
  const pendingCount = articles.filter(a => a.status === 'PENDING_REVIEW').length;
  const revisionCount = articles.filter(a => a.status === 'REVISION_REQUESTED').length;

  // Article Action Handlers
  const handleAddAmen = (articleId: string) => {
    setArticles(prev =>
      prev.map(art => {
        if (art.id === articleId) {
          return { ...art, amens: art.amens + 1 };
        }
        return art;
      })
    );
    if (readingArticle && readingArticle.id === articleId) {
      setReadingArticle(prev => prev ? { ...prev, amens: prev.amens + 1 } : null);
    }
  };

  const handleAddComment = (articleId: string, commentText: string, authorName: string) => {
    const newComment = {
      id: `comm-${Date.now()}`,
      author: authorName,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      text: commentText,
      date: new Date().toISOString(),
      amens: 0,
    };

    setArticles(prev =>
      prev.map(art => {
        if (art.id === articleId) {
          return { ...art, comments: [newComment, ...art.comments] };
        }
        return art;
      })
    );

    if (readingArticle && readingArticle.id === articleId) {
      setReadingArticle(prev =>
        prev ? { ...prev, comments: [newComment, ...prev.comments] } : null
      );
    }
  };

  const handleToggleBookmark = (articleId: string) => {
    setBookmarkedIds(prev => {
      const next = new Set(prev);
      if (next.has(articleId)) {
        next.delete(articleId);
      } else {
        next.add(articleId);
      }
      return next;
    });
  };

  // Guest Writer Submission Handler
  const handleSubmitArticleFromWriter = (articlePayload: Partial<Article>, isEdit: boolean) => {
    if (isEdit && articlePayload.id) {
      setArticles(prev =>
        prev.map(art => {
          if (art.id === articlePayload.id) {
            return {
              ...art,
              ...articlePayload,
              status: 'PENDING_REVIEW',
              submittedAt: new Date().toISOString(),
            } as Article;
          }
          return art;
        })
      );
    } else {
      const newArticle: Article = {
        id: `art-${Date.now()}`,
        title: articlePayload.title || 'Untitled Devotional',
        slug: (articlePayload.title || 'untitled').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category: articlePayload.category || 'Devotionals',
        excerpt: articlePayload.excerpt || '',
        content: articlePayload.content || '',
        coverImage: articlePayload.coverImage || 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200',
        authorName: articlePayload.authorName || 'Guest Author',
        authorRole: articlePayload.authorRole || 'Guest Contributor',
        authorAvatar: articlePayload.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        authorId: articlePayload.authorId || 'writer-guest',
        scriptureRefs: articlePayload.scriptureRefs || [],
        status: 'PENDING_REVIEW',
        submittedAt: new Date().toISOString(),
        readTime: articlePayload.readTime || '4 min read',
        views: 1,
        amens: 0,
        bookmarksCount: 0,
        comments: [],
        editorialHistory: [],
      };

      setArticles(prev => [newArticle, ...prev]);
    }
  };

  // Administrator Action Handlers
  const handleApproveArticle = (articleId: string) => {
    setArticles(prev =>
      prev.map(art => {
        if (art.id === articleId) {
          const updatedHistory = [
            {
              id: `ed-${Date.now()}`,
              date: new Date().toISOString(),
              adminName: 'Pastor Elijah (Chief Editor)',
              feedbackText: 'Article approved for publication.',
              statusRequested: 'PUBLISHED' as const,
            },
            ...art.editorialHistory,
          ];
          return {
            ...art,
            status: 'PUBLISHED',
            publishedAt: new Date().toISOString(),
            editorialHistory: updatedHistory,
          };
        }
        return art;
      })
    );
  };

  const handleRequestRevision = (articleId: string, feedbackText: string, suggestedEdits: string[]) => {
    setArticles(prev =>
      prev.map(art => {
        if (art.id === articleId) {
          const newFeedback = {
            id: `ed-${Date.now()}`,
            date: new Date().toISOString(),
            adminName: 'Pastor Elijah (Chief Editor)',
            feedbackText,
            statusRequested: 'REVISION_REQUESTED' as const,
            suggestedEdits,
          };
          return {
            ...art,
            status: 'REVISION_REQUESTED',
            editorialHistory: [newFeedback, ...art.editorialHistory],
          };
        }
        return art;
      })
    );
  };

  const handleRejectArticle = (articleId: string, feedbackText: string) => {
    setArticles(prev =>
      prev.map(art => {
        if (art.id === articleId) {
          const newFeedback = {
            id: `ed-${Date.now()}`,
            date: new Date().toISOString(),
            adminName: 'Pastor Elijah (Chief Editor)',
            feedbackText,
            statusRequested: 'REJECTED' as const,
          };
          return {
            ...art,
            status: 'REJECTED',
            editorialHistory: [newFeedback, ...art.editorialHistory],
          };
        }
        return art;
      })
    );
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 flex flex-col font-sans selection:bg-amber-200 selection:text-amber-900">
      
      {/* Interactive Prototype Persona / Role Switcher Bar */}
      <RoleSwitcherBar
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        pendingCount={pendingCount}
        revisionCount={revisionCount}
      />

      {/* Main Journal Header */}
      <Header
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        onOpenSearch={() => setIsSearchOpen(true)}
        onNavigateHome={() => {
          setSelectedCategory(null);
          setCurrentRole('READER');
        }}
        onNavigateCategory={(cat) => {
          setSelectedCategory(cat);
          setCurrentRole('READER');
        }}
        activeTab={activeNavTab}
        setActiveTab={setActiveNavTab}
      />

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {currentRole === 'READER' && (
          <ReaderView
            articles={articles}
            onSelectArticle={setReadingArticle}
            onOpenSearch={() => setIsSearchOpen(true)}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onOpenWriterPortal={() => setCurrentRole('GUEST_WRITER')}
          />
        )}

        {currentRole === 'GUEST_WRITER' && (
          <GuestWriterPortal
            articles={articles}
            onSubmitArticle={handleSubmitArticleFromWriter}
            onSelectArticlePreview={setReadingArticle}
          />
        )}

        {currentRole === 'ADMINISTRATOR' && (
          <AdminConsole
            articles={articles}
            onApproveArticle={handleApproveArticle}
            onRequestRevision={handleRequestRevision}
            onRejectArticle={handleRejectArticle}
            onSelectArticlePreview={setReadingArticle}
          />
        )}
      </main>

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        articles={articles}
        onSelectArticle={(art) => {
          setReadingArticle(art);
          setIsSearchOpen(false);
        }}
        categories={CATEGORIES}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setCurrentRole('READER');
          setIsSearchOpen(false);
        }}
      />

      {/* Full Article Reader Modal */}
      <ArticleDetailModal
        article={readingArticle}
        onClose={() => setReadingArticle(null)}
        onAddAmen={handleAddAmen}
        onAddComment={handleAddComment}
        onBookmark={handleToggleBookmark}
        isBookmarked={readingArticle ? bookmarkedIds.has(readingArticle.id) : false}
      />

      {/* Global Footer */}
      <Footer
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setCurrentRole('READER');
        }}
        onOpenWriterPortal={() => setCurrentRole('GUEST_WRITER')}
      />

    </div>
  );
}
