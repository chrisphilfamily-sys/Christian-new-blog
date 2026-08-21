import React, { useState } from 'react';
import { Article } from '../types';
import { 
  X, Heart, BookMarked, Share2, Volume2, VolumeX, MessageSquare, 
  Send, Sparkles, Check, BookOpen, Clock, Calendar, User, Cross, ArrowLeft 
} from 'lucide-react';

interface ArticleDetailModalProps {
  article: Article | null;
  onClose: () => void;
  onAddAmen: (articleId: string) => void;
  onAddComment: (articleId: string, commentText: string, authorName: string) => void;
  onBookmark: (articleId: string) => void;
  isBookmarked: boolean;
}

export const ArticleDetailModal: React.FC<ArticleDetailModalProps> = ({
  article,
  onClose,
  onAddAmen,
  onAddComment,
  onBookmark,
  isBookmarked,
}) => {
  if (!article) return null;

  const [hasReacted, setHasReacted] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [commenterName, setCommenterName] = useState('Faithful Reader');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [copied, setCopied] = useState(false);

  // AI Scripture Cross References state
  const [aiScriptures, setAiScriptures] = useState<Array<{ reference: string; verse: string }>>([]);
  const [loadingAi, setLoadingAi] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);

  const handleReactAmen = () => {
    if (!hasReacted) {
      onAddAmen(article.id);
      setHasReacted(true);
    }
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    onAddComment(article.id, commentInput.trim(), commenterName.trim() || 'Faithful Reader');
    setCommentInput('');
  };

  const handleCopyShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFetchAiScriptures = async () => {
    setLoadingAi(true);
    setShowAiModal(true);
    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'scriptures',
          text: article.excerpt + ' ' + article.title,
          theme: article.category,
        }),
      });
      const data = await res.json();
      if (data.scriptures && Array.isArray(data.scriptures)) {
        setAiScriptures(data.scriptures);
      } else {
        setAiScriptures([
          { reference: 'Romans 8:28', verse: 'And we know that in all things God works for the good of those who love him.' },
          { reference: 'Hebrews 11:1', verse: 'Now faith is confidence in what we hope for and assurance about what we do not see.' },
        ]);
      }
    } catch (err) {
      console.error(err);
      setAiScriptures([
        { reference: 'Psalm 119:105', verse: 'Your word is a lamp for my feet, a light on my path.' },
      ]);
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div id="article-detail-modal" className="fixed inset-0 z-50 bg-stone-900/80 backdrop-blur-md overflow-y-auto flex justify-center p-0 md:p-6">
      <div className="bg-stone-50 w-full max-w-4xl min-h-screen md:min-h-0 md:my-auto md:rounded-2xl shadow-2xl border border-stone-200 overflow-hidden relative flex flex-col">
        
        {/* Sticky Top Header Navigation */}
        <div className="sticky top-0 z-20 bg-stone-50/90 backdrop-blur-md border-b border-stone-200 px-6 py-4 flex items-center justify-between">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-stone-600 hover:text-stone-900 text-xs font-semibold uppercase tracking-wider bg-stone-200/60 hover:bg-stone-200 px-3 py-1.5 rounded-full transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Journal</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onBookmark(article.id)}
              className={`p-2 rounded-full border transition-colors ${
                isBookmarked
                  ? 'bg-amber-100 text-amber-800 border-amber-300'
                  : 'bg-stone-100 text-stone-600 border-stone-200 hover:bg-stone-200'
              }`}
              title="Bookmark article"
            >
              <BookMarked className="w-4 h-4" />
            </button>

            <button
              onClick={handleCopyShare}
              className="p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 border border-stone-200 transition-colors"
              title="Share article link"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-stone-200/80 hover:bg-stone-300 text-stone-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Hero Cover Image */}
        <div className="relative h-64 md:h-96 w-full bg-stone-900">
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

          {/* Cover Overlay Info */}
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-amber-600 text-stone-950 font-bold px-3 py-1 rounded-full text-xs tracking-wide uppercase">
                {article.category}
              </span>
              <span className="text-xs text-stone-300 flex items-center gap-1 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                {article.readTime}
              </span>
            </div>
            <h1 className="font-serif text-2xl md:text-4xl font-bold leading-tight text-amber-50">
              {article.title}
            </h1>
          </div>
        </div>

        {/* Article Metadata & Audio Player Strip */}
        <div className="bg-stone-100 border-b border-stone-200 px-6 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          
          {/* Author Card */}
          <div className="flex items-center gap-3">
            <img
              src={article.authorAvatar}
              alt={article.authorName}
              className="w-12 h-12 rounded-full object-cover border-2 border-amber-600/60 shadow-sm"
            />
            <div>
              <h4 className="font-bold text-stone-900 text-sm">{article.authorName}</h4>
              <p className="text-xs text-stone-500">{article.authorRole}</p>
            </div>
          </div>

          {/* Audio Devotional Listening Controller */}
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-stone-200 shadow-sm w-full md:w-auto justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                className={`p-2 rounded-full transition-colors ${
                  isPlayingAudio ? 'bg-amber-600 text-white animate-pulse' : 'bg-stone-900 text-amber-300'
                }`}
              >
                {isPlayingAudio ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <div>
                <span className="text-xs font-semibold text-stone-800 block">
                  {isPlayingAudio ? 'Playing Voiceover...' : 'Audio Devotional'}
                </span>
                <span className="text-[10px] text-stone-400">Listen while you read</span>
              </div>
            </div>

            {/* AI Scripture Finder Trigger */}
            <button
              onClick={handleFetchAiScriptures}
              className="flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              <span>AI Cross-Ref</span>
            </button>
          </div>
        </div>

        {/* Main Body Content */}
        <div className="p-6 md:p-10 max-w-3xl mx-auto w-full space-y-8 flex-grow">
          
          {/* Excerpt callout */}
          <div className="p-4 md:p-5 bg-amber-50/80 border-l-4 border-amber-700 rounded-r-xl text-stone-800 font-serif italic text-lg leading-relaxed shadow-xs">
            "{article.excerpt}"
          </div>

          {/* Scripture references banner if present */}
          {article.scriptureRefs.length > 0 && (
            <div className="bg-stone-900 text-stone-100 p-5 rounded-2xl border border-amber-900/60 shadow-md space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest">
                <Cross className="w-4 h-4" />
                Scripture Key Focus
              </div>
              <div className="space-y-2">
                {article.scriptureRefs.map((s, idx) => (
                  <div key={idx} className="bg-stone-800/80 p-3 rounded-xl border border-stone-700 text-sm">
                    <span className="font-bold text-amber-300 block mb-1">{s.reference}</span>
                    <span className="italic text-stone-300">"{s.verse}"</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* HTML Rendered Body */}
          <div 
            className="prose prose-stone prose-lg max-w-none font-sans text-stone-800 leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Reaction Bar */}
          <div className="border-t border-b border-stone-200 py-6 my-8 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <button
                id="article-amen-btn"
                onClick={handleReactAmen}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all shadow-sm ${
                  hasReacted
                    ? 'bg-amber-600 text-white scale-105'
                    : 'bg-stone-900 hover:bg-stone-800 text-amber-300'
                }`}
              >
                <Heart className={`w-4 h-4 ${hasReacted ? 'fill-current text-white' : 'text-amber-400'}`} />
                <span>Amen &amp; Praise God ({article.amens + (hasReacted ? 1 : 0)})</span>
              </button>

              <span className="text-xs text-stone-500 font-medium">
                {article.views + 1} Reads
              </span>
            </div>

            <button
              onClick={handleFetchAiScriptures}
              className="flex items-center gap-2 text-xs font-semibold text-amber-900 bg-amber-100/80 hover:bg-amber-200/80 px-4 py-2 rounded-full border border-amber-300"
            >
              <BookOpen className="w-4 h-4 text-amber-800" />
              <span>Explore Related Scriptures</span>
            </button>
          </div>

          {/* Comments Section */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-amber-700" />
              Reader Reflections &amp; Comments ({article.comments.length})
            </h3>

            {/* Post Comment Form */}
            <form onSubmit={handlePostComment} className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm space-y-3">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-stone-400" />
                <input
                  type="text"
                  value={commenterName}
                  onChange={(e) => setCommenterName(e.target.value)}
                  placeholder="Your Name"
                  className="text-xs font-semibold text-stone-800 bg-stone-50 border border-stone-200 px-3 py-1.5 rounded-lg outline-none focus:border-amber-600"
                />
              </div>

              <textarea
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                rows={3}
                placeholder="Share how this article blessed you or add your reflection..."
                className="w-full text-sm p-3 bg-stone-50 border border-stone-200 rounded-lg outline-none focus:border-amber-600 text-stone-900 placeholder:text-stone-400"
              />

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!commentInput.trim()}
                  className="flex items-center gap-1.5 bg-stone-900 hover:bg-stone-800 disabled:opacity-50 text-amber-300 px-4 py-2 rounded-lg text-xs font-semibold shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Post Reflection</span>
                </button>
              </div>
            </form>

            {/* Comment List */}
            <div className="space-y-3">
              {article.comments.length === 0 ? (
                <p className="text-xs text-stone-500 italic py-2">
                  Be the first to leave an encouraging comment on this post!
                </p>
              ) : (
                article.comments.map((comment) => (
                  <div key={comment.id} className="bg-white p-4 rounded-xl border border-stone-200 space-y-2 shadow-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img
                          src={comment.avatar}
                          alt={comment.author}
                          className="w-7 h-7 rounded-full object-cover"
                        />
                        <span className="font-bold text-xs text-stone-900">{comment.author}</span>
                      </div>
                      <span className="text-[10px] text-stone-400">
                        {new Date(comment.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs text-stone-700 leading-relaxed pl-9">
                      {comment.text}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* AI Cross Reference Modal */}
        {showAiModal && (
          <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-stone-900 text-stone-100 max-w-lg w-full rounded-2xl p-6 border border-amber-900/60 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
                  <Sparkles className="w-4 h-4" />
                  AI Scripture Cross-References
                </div>
                <button onClick={() => setShowAiModal(false)} className="text-stone-400 hover:text-stone-200">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {loadingAi ? (
                <div className="py-8 text-center space-y-2">
                  <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className="text-xs text-stone-400 font-mono">Searching Biblical texts for connected verses...</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {aiScriptures.map((s, i) => (
                    <div key={i} className="bg-stone-800/90 p-3.5 rounded-xl border border-amber-900/40 space-y-1">
                      <span className="font-bold text-amber-300 text-xs block">{s.reference}</span>
                      <p className="text-xs text-stone-200 italic">"{s.verse}"</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-2 text-right">
                <button
                  onClick={() => setShowAiModal(false)}
                  className="bg-amber-700 hover:bg-amber-600 text-stone-950 font-bold px-4 py-1.5 rounded-lg text-xs"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
