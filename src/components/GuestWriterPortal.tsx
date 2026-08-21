import React, { useState } from 'react';
import { Article, ArticleCategory, ArticleStatus } from '../types';
import { 
  PenTool, Plus, CheckCircle2, Clock, AlertCircle, FileText, 
  Sparkles, Send, ArrowLeft, Image, BookOpen, User, Cross, HelpCircle, Eye 
} from 'lucide-react';

interface GuestWriterPortalProps {
  articles: Article[];
  onSubmitArticle: (article: Partial<Article>, isEdit: boolean) => void;
  onSelectArticlePreview: (article: Article) => void;
}

const PRESET_IMAGES = [
  { label: 'Serene Nature & Quiet Waters', url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200' },
  { label: 'Open Scripture & Coffee', url: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=1200' },
  { label: 'Sunrise Worship', url: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=1200' },
  { label: 'Family Prayer & Warm Light', url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=1200' },
  { label: 'Candlelight Reflection', url: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&q=80&w=1200' },
  { label: 'Historic Church Architecture', url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=1200' },
];

export const GuestWriterPortal: React.FC<GuestWriterPortalProps> = ({
  articles,
  onSubmitArticle,
  onSelectArticlePreview,
}) => {
  // Auth simulation state
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [currentAuthor, setCurrentAuthor] = useState({
    id: 'writer-sarah',
    name: 'Sarah Jenkins',
    role: 'Guest Writer & Children’s Director',
    email: 'sarah.jenkins@faithcommunity.org',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    church: 'Grace Community Church'
  });

  const [registerMode, setRegisterMode] = useState(false);
  const [regForm, setRegForm] = useState({ name: '', email: '', church: '', bio: '' });

  // Mode: 'dashboard' | 'editor'
  const [viewMode, setViewMode] = useState<'dashboard' | 'editor'>('dashboard');

  // Form State
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ArticleCategory>('Devotionals');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState(PRESET_IMAGES[0].url);
  const [scriptureRef, setScriptureRef] = useState('');
  const [scriptureVerseText, setScriptureVerseText] = useState('');

  // AI Assistant States
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiScriptures, setAiScriptures] = useState<Array<{ reference: string; verse: string }>>([]);
  const [aiPolishResult, setAiPolishResult] = useState<string | null>(null);

  // Author's articles
  const authorArticles = articles.filter(a => a.authorId === currentAuthor.id || a.authorName === currentAuthor.name);

  // Author stats
  const pendingCount = authorArticles.filter(a => a.status === 'PENDING_REVIEW').length;
  const revisionCount = authorArticles.filter(a => a.status === 'REVISION_REQUESTED').length;
  const publishedCount = authorArticles.filter(a => a.status === 'PUBLISHED').length;

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regForm.name) return;
    setCurrentAuthor({
      id: `writer-${Date.now()}`,
      name: regForm.name,
      role: 'Guest Writer',
      email: regForm.email || 'writer@graceandtruth.org',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      church: regForm.church || 'Local Fellowship'
    });
    setIsLoggedIn(true);
    setRegisterMode(false);
  };

  const handleStartNewArticle = () => {
    setEditingArticleId(null);
    setTitle('');
    setCategory('Devotionals');
    setExcerpt('');
    setContent('<p>Write your article here...</p>');
    setCoverImage(PRESET_IMAGES[0].url);
    setScriptureRef('Philippians 4:13');
    setScriptureVerseText('I can do all things through Christ who strengthens me.');
    setAiPolishResult(null);
    setAiScriptures([]);
    setViewMode('editor');
  };

  const handleEditArticle = (art: Article) => {
    setEditingArticleId(art.id);
    setTitle(art.title);
    setCategory(art.category);
    setExcerpt(art.excerpt);
    setContent(art.content);
    setCoverImage(art.coverImage);
    if (art.scriptureRefs.length > 0) {
      setScriptureRef(art.scriptureRefs[0].reference);
      setScriptureVerseText(art.scriptureRefs[0].verse);
    } else {
      setScriptureRef('');
      setScriptureVerseText('');
    }
    setAiPolishResult(null);
    setAiScriptures([]);
    setViewMode('editor');
  };

  const handleSubmitArticleForReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !excerpt.trim()) return;

    const payload: Partial<Article> = {
      id: editingArticleId || undefined,
      title: title.trim(),
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category,
      excerpt: excerpt.trim(),
      content: content.trim() || `<p>${excerpt}</p>`,
      coverImage,
      authorName: currentAuthor.name,
      authorRole: currentAuthor.role,
      authorAvatar: currentAuthor.avatar,
      authorId: currentAuthor.id,
      scriptureRefs: scriptureRef ? [{ reference: scriptureRef, verse: scriptureVerseText }] : [],
      status: 'PENDING_REVIEW',
      submittedAt: new Date().toISOString(),
      readTime: `${Math.max(2, Math.ceil(content.split(' ').length / 150))} min read`
    };

    onSubmitArticle(payload, !!editingArticleId);
    setViewMode('dashboard');
  };

  // AI Assistant Calls
  const handleAiFindScriptures = async () => {
    setLoadingAi(true);
    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'scriptures',
          text: title + ' ' + excerpt,
          theme: category
        })
      });
      const data = await res.json();
      if (data.scriptures) {
        setAiScriptures(data.scriptures);
        if (data.scriptures.length > 0 && !scriptureRef) {
          setScriptureRef(data.scriptures[0].reference);
          setScriptureVerseText(data.scriptures[0].verse);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAi(false);
    }
  };

  const handleAiPolishTone = async () => {
    setLoadingAi(true);
    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'polish',
          text: excerpt || title,
        })
      });
      const data = await res.json();
      if (data.enhancedText) {
        setAiPolishResult(data.enhancedText);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAi(false);
    }
  };

  // Auth screen if logged out
  if (!isLoggedIn) {
    return (
      <div id="writer-auth-screen" className="max-w-xl mx-auto py-12 px-4">
        <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-xl space-y-6 text-stone-800">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center mx-auto">
              <PenTool className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              {registerMode ? 'Register as Guest Writer' : 'Guest Writer Portal'}
            </h2>
            <p className="text-xs text-stone-500">
              Share gospel-centered devotionals, teachings, and reflections with Grace &amp; Truth readers.
            </p>
          </div>

          {registerMode ? (
            <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs font-medium">
              <div>
                <label className="block text-stone-700 mb-1 font-semibold">Full Name *</label>
                <input
                  type="text"
                  required
                  value={regForm.name}
                  onChange={e => setRegForm({ ...regForm, name: e.target.value })}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-lg text-stone-900 text-sm outline-none focus:border-amber-600"
                />
              </div>

              <div>
                <label className="block text-stone-700 mb-1 font-semibold">Email Address *</label>
                <input
                  type="email"
                  required
                  value={regForm.email}
                  onChange={e => setRegForm({ ...regForm, email: e.target.value })}
                  placeholder="sarah@church.org"
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-lg text-stone-900 text-sm outline-none focus:border-amber-600"
                />
              </div>

              <div>
                <label className="block text-stone-700 mb-1 font-semibold">Church or Ministry Affiliation</label>
                <input
                  type="text"
                  value={regForm.church}
                  onChange={e => setRegForm({ ...regForm, church: e.target.value })}
                  placeholder="e.g. Grace Community Church"
                  className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-lg text-stone-900 text-sm outline-none focus:border-amber-600"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold py-3 rounded-xl shadow-md text-sm transition-colors"
              >
                Register &amp; Open Writer Workspace
              </button>

              <button
                type="button"
                onClick={() => setRegisterMode(false)}
                className="w-full text-center text-xs text-stone-500 hover:underline pt-2 block"
              >
                Already registered? Switch to Login
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <p className="text-xs text-stone-600 font-medium">Select a sample guest author persona to log in instantly:</p>
              
              <div className="space-y-2">
                <button
                  onClick={() => {
                    setCurrentAuthor({
                      id: 'writer-sarah',
                      name: 'Sarah Jenkins',
                      role: 'Guest Writer & Children’s Director',
                      email: 'sarah.jenkins@faithcommunity.org',
                      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
                      church: 'Grace Community Church'
                    });
                    setIsLoggedIn(true);
                  }}
                  className="w-full flex items-center justify-between p-3.5 bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 rounded-xl transition-all text-left group"
                >
                  <div className="flex items-center gap-3">
                    <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200" alt="Sarah" className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <span className="font-bold text-stone-900 text-sm block">Sarah Jenkins</span>
                      <span className="text-xs text-stone-500">1 Pending Review Article</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-800 group-hover:underline">Log In &rarr;</span>
                </button>

                <button
                  onClick={() => {
                    setCurrentAuthor({
                      id: 'writer-nathaniel',
                      name: 'Nathaniel Cole',
                      role: 'Guest Author & Pastoral Intern',
                      email: 'nathaniel.cole@seminary.edu',
                      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200',
                      church: 'Hope Bible Fellowship'
                    });
                    setIsLoggedIn(true);
                  }}
                  className="w-full flex items-center justify-between p-3.5 bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 rounded-xl transition-all text-left group"
                >
                  <div className="flex items-center gap-3">
                    <img src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200" alt="Nathaniel" className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <span className="font-bold text-stone-900 text-sm block">Nathaniel Cole</span>
                      <span className="text-xs text-indigo-600 font-semibold">1 Revision Requested Article</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-800 group-hover:underline">Log In &rarr;</span>
                </button>
              </div>

              <div className="pt-4 border-t border-stone-200">
                <button
                  onClick={() => setRegisterMode(true)}
                  className="w-full bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold py-2.5 rounded-xl text-xs transition-colors"
                >
                  Create New Author Profile
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div id="guest-writer-portal-container" className="space-y-8 pb-16">
      
      {/* Author Header Profile Bar */}
      <div className="bg-stone-900 text-stone-100 rounded-2xl p-6 md:p-8 border border-amber-900/40 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={currentAuthor.avatar}
            alt={currentAuthor.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-amber-500 shadow-sm"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-950 text-amber-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-800/80 uppercase tracking-wide">
                Guest Author Workspace
              </span>
              <span className="text-xs text-stone-400">• {currentAuthor.church}</span>
            </div>
            <h1 className="font-serif text-2xl font-bold text-amber-50">{currentAuthor.name}</h1>
            <p className="text-xs text-stone-300">{currentAuthor.role} ({currentAuthor.email})</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {viewMode === 'dashboard' ? (
            <button
              onClick={handleStartNewArticle}
              className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-md transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Write New Article</span>
            </button>
          ) : (
            <button
              onClick={() => setViewMode('dashboard')}
              className="flex items-center gap-2 bg-stone-800 hover:bg-stone-700 text-stone-200 px-4 py-2 rounded-xl text-xs font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </button>
          )}

          <button
            onClick={() => setIsLoggedIn(false)}
            className="text-xs text-stone-400 hover:text-stone-200 underline"
          >
            Switch Profile
          </button>
        </div>
      </div>

      {/* DASHBOARD VIEW */}
      {viewMode === 'dashboard' && (
        <div className="space-y-8">
          
          {/* Submission Status Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-xs text-stone-500 font-medium block">Pending Review</span>
                <span className="font-serif text-2xl font-bold text-amber-600">{pendingCount}</span>
              </div>
              <div className="p-3 bg-amber-100 text-amber-800 rounded-xl">
                <Clock className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-xs text-stone-500 font-medium block">Revision Requested</span>
                <span className="font-serif text-2xl font-bold text-indigo-600">{revisionCount}</span>
              </div>
              <div className="p-3 bg-indigo-100 text-indigo-800 rounded-xl">
                <AlertCircle className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-xs text-stone-500 font-medium block">Published Articles</span>
                <span className="font-serif text-2xl font-bold text-emerald-600">{publishedCount}</span>
              </div>
              <div className="p-3 bg-emerald-100 text-emerald-800 rounded-xl">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Submissions List Table */}
          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
            <div className="p-5 border-b border-stone-200 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg font-bold text-stone-900">My Article Submissions</h3>
                <p className="text-xs text-stone-500">Track status changes from submission through pastoral editorial review</p>
              </div>
              <button
                onClick={handleStartNewArticle}
                className="flex items-center gap-1.5 bg-stone-900 text-amber-300 hover:bg-stone-800 px-3.5 py-1.5 rounded-lg text-xs font-semibold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Article</span>
              </button>
            </div>

            {authorArticles.length === 0 ? (
              <div className="p-10 text-center space-y-3">
                <FileText className="w-10 h-10 text-stone-300 mx-auto" />
                <p className="text-stone-600 text-sm font-medium">No articles submitted yet under this author account.</p>
                <button
                  onClick={handleStartNewArticle}
                  className="bg-amber-600 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs"
                >
                  Submit Your First Devotional
                </button>
              </div>
            ) : (
              <div className="divide-y divide-stone-100">
                {authorArticles.map((article) => {
                  let badge = { text: 'Draft', color: 'bg-stone-100 text-stone-700' };
                  if (article.status === 'PENDING_REVIEW') {
                    badge = { text: 'Pending Editorial Review', color: 'bg-amber-100 text-amber-900 font-semibold border border-amber-300' };
                  } else if (article.status === 'REVISION_REQUESTED') {
                    badge = { text: 'Revision Requested by Admin', color: 'bg-indigo-100 text-indigo-900 font-bold border border-indigo-300' };
                  } else if (article.status === 'PUBLISHED') {
                    badge = { text: 'Published Live', color: 'bg-emerald-100 text-emerald-900 font-bold border border-emerald-300' };
                  } else if (article.status === 'REJECTED') {
                    badge = { text: 'Declined', color: 'bg-rose-100 text-rose-800' };
                  }

                  return (
                    <div key={article.id} className="p-5 hover:bg-stone-50 transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                      <div className="space-y-1 max-w-2xl">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] px-2.5 py-0.5 rounded-full ${badge.color}`}>
                            {badge.text}
                          </span>
                          <span className="text-xs text-stone-400">• {article.category}</span>
                          <span className="text-xs text-stone-400">
                            • Submitted {new Date(article.submittedAt).toLocaleDateString()}
                          </span>
                        </div>

                        <h4 className="font-serif font-bold text-stone-900 text-base">
                          {article.title}
                        </h4>

                        <p className="text-xs text-stone-600 line-clamp-1">
                          {article.excerpt}
                        </p>

                        {/* Display Editorial feedback notice if revision requested */}
                        {article.status === 'REVISION_REQUESTED' && article.editorialHistory.length > 0 && (
                          <div className="mt-2 p-3 bg-indigo-50 border border-indigo-200 rounded-xl text-xs text-indigo-950 space-y-1">
                            <span className="font-bold flex items-center gap-1.5 text-indigo-900">
                              <AlertCircle className="w-3.5 h-3.5 text-indigo-700" />
                              Editor's Revision Notes ({article.editorialHistory[0].adminName}):
                            </span>
                            <p className="italic">"{article.editorialHistory[0].feedbackText}"</p>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                        {article.status === 'REVISION_REQUESTED' && (
                          <button
                            onClick={() => handleEditArticle(article)}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors shadow-xs"
                          >
                            Revise &amp; Re-submit
                          </button>
                        )}

                        {article.status === 'PUBLISHED' && (
                          <button
                            onClick={() => onSelectArticlePreview(article)}
                            className="flex items-center gap-1 bg-stone-100 hover:bg-stone-200 text-stone-800 px-3.5 py-2 rounded-xl text-xs font-semibold"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Live</span>
                          </button>
                        )}

                        {article.status === 'PENDING_REVIEW' && (
                          <button
                            onClick={() => handleEditArticle(article)}
                            className="bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium px-3.5 py-2 rounded-xl text-xs"
                          >
                            View Draft
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* WRITE / EDIT ARTICLE WORKSPACE */}
      {viewMode === 'editor' && (
        <form onSubmit={handleSubmitArticleForReview} className="bg-white rounded-2xl border border-stone-200 shadow-md overflow-hidden p-6 md:p-8 space-y-8">
          
          <div className="flex items-center justify-between border-b border-stone-200 pb-4">
            <div>
              <h2 className="font-serif text-2xl font-bold text-stone-900">
                {editingArticleId ? 'Edit Article & Re-submit' : 'Submit New Article for Editorial Review'}
              </h2>
              <p className="text-xs text-stone-500">
                All guest submissions are reviewed by pastoral editors before publication to ensure biblical integrity and grace.
              </p>
            </div>

            <button
              type="submit"
              className="flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-md transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Submit for Review</span>
            </button>
          </div>

          {/* Form Inputs Grid */}
          <div className="space-y-6">
            
            {/* Title & Category */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700">
                  Article Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Abiding in Quiet Waters: Finding Peace in an Anxious World"
                  className="w-full text-lg p-3 bg-stone-50 border border-stone-200 rounded-xl font-serif text-stone-900 outline-none focus:border-amber-600"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700">
                  Primary Category *
                </label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as ArticleCategory)}
                  className="w-full text-sm p-3 bg-stone-50 border border-stone-200 rounded-xl font-semibold text-stone-800 outline-none focus:border-amber-600"
                >
                  <option value="Devotionals">Devotionals</option>
                  <option value="Theology">Theology</option>
                  <option value="Christian Living">Christian Living</option>
                  <option value="Prayer & Faith">Prayer &amp; Faith</option>
                  <option value="Apologetics">Apologetics</option>
                  <option value="Worship & Arts">Worship &amp; Arts</option>
                  <option value="Family & Youth">Family &amp; Youth</option>
                </select>
              </div>
            </div>

            {/* Excerpt */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700">
                  Short Excerpt / Summary *
                </label>
                <button
                  type="button"
                  onClick={handleAiPolishTone}
                  disabled={loadingAi || !excerpt}
                  className="flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-md"
                >
                  <Sparkles className="w-3 h-3 text-amber-700" />
                  <span>AI Polish Devotional Tone</span>
                </button>
              </div>

              <textarea
                required
                rows={2}
                value={excerpt}
                onChange={e => setExcerpt(e.target.value)}
                placeholder="A 2-3 sentence summary highlighting the main biblical theme and takeaway..."
                className="w-full text-sm p-3 bg-stone-50 border border-stone-200 rounded-xl text-stone-900 outline-none focus:border-amber-600"
              />

              {aiPolishResult && (
                <div className="p-3 bg-amber-50 border border-amber-300 rounded-xl text-xs text-amber-950 space-y-1">
                  <span className="font-bold block text-amber-900">AI Suggested Tone Polish:</span>
                  <p className="italic font-serif text-sm">"{aiPolishResult}"</p>
                  <button
                    type="button"
                    onClick={() => setExcerpt(aiPolishResult)}
                    className="text-[11px] font-bold text-amber-800 underline pt-1 block"
                  >
                    Apply AI Polish to Excerpt
                  </button>
                </div>
              )}
            </div>

            {/* Cover Image Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                <Image className="w-4 h-4 text-amber-700" />
                Select Cover Header Photography
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {PRESET_IMAGES.map((img, i) => (
                  <div
                    key={i}
                    onClick={() => setCoverImage(img.url)}
                    className={`relative h-20 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                      coverImage === img.url ? 'border-amber-600 ring-2 ring-amber-400/50 scale-102' : 'border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    <img src={img.url} alt={img.label} className="w-full h-full object-cover" />
                    <span className="absolute bottom-1 left-1 right-1 text-[9px] bg-black/70 text-white px-1 py-0.5 rounded text-center truncate">
                      {img.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Scripture Anchor Section with AI Helper */}
            <div className="p-4 bg-stone-900 text-stone-100 rounded-2xl border border-amber-900/50 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-amber-300 text-xs uppercase tracking-wider">
                  <Cross className="w-4 h-4" />
                  Scripture Anchor Callout
                </div>

                <button
                  type="button"
                  onClick={handleAiFindScriptures}
                  disabled={loadingAi}
                  className="flex items-center gap-1.5 bg-amber-600 hover:bg-amber-500 text-stone-950 px-3 py-1 rounded-lg text-xs font-bold transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{loadingAi ? 'Searching Scriptures...' : 'AI Suggest Verses'}</span>
                </button>
              </div>

              {aiScriptures.length > 0 && (
                <div className="p-3 bg-stone-800 rounded-xl space-y-2 border border-amber-800/40">
                  <span className="text-[11px] text-amber-400 font-bold block">AI Suggested Verses for this Topic:</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                    {aiScriptures.map((s, idx) => (
                      <div
                        key={idx}
                        onClick={() => {
                          setScriptureRef(s.reference);
                          setScriptureVerseText(s.verse);
                        }}
                        className="p-2 bg-stone-900 rounded-lg hover:border-amber-500 border border-stone-700 cursor-pointer"
                      >
                        <span className="font-bold text-amber-300 block">{s.reference}</span>
                        <span className="text-stone-300 text-[11px] italic">"{s.verse}"</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={scriptureRef}
                  onChange={e => setScriptureRef(e.target.value)}
                  placeholder="Reference (e.g. Psalm 23:1-3)"
                  className="text-xs p-2.5 bg-stone-800 border border-stone-700 text-amber-200 rounded-lg font-semibold"
                />
                <input
                  type="text"
                  value={scriptureVerseText}
                  onChange={e => setScriptureVerseText(e.target.value)}
                  placeholder="Verse Text..."
                  className="md:col-span-2 text-xs p-2.5 bg-stone-800 border border-stone-700 text-stone-200 rounded-lg"
                />
              </div>
            </div>

            {/* Article Content Editor Box */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700">
                Main Article Body Content *
              </label>

              <textarea
                required
                rows={12}
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="Write your main article text here. You can use standard HTML formatting like <p>, <h2>, <blockquote>..."
                className="w-full text-sm p-4 bg-stone-50 border border-stone-200 rounded-xl font-sans text-stone-900 outline-none focus:border-amber-600 leading-relaxed"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-stone-200">
            <button
              type="button"
              onClick={() => setViewMode('dashboard')}
              className="text-xs font-semibold text-stone-600 hover:text-stone-900"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold px-8 py-3 rounded-xl text-xs uppercase tracking-wider shadow-md transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Submit Article to Pastoral Editor</span>
            </button>
          </div>

        </form>
      )}

    </div>
  );
};
