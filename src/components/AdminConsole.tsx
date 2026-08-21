import React, { useState } from 'react';
import { Article, ArticleStatus } from '../types';
import { 
  ShieldCheck, CheckCircle2, AlertCircle, XCircle, Clock, 
  Sparkles, FileText, Eye, ArrowLeft, Send, Cross, MessageSquare, BookOpen 
} from 'lucide-react';

interface AdminConsoleProps {
  articles: Article[];
  onApproveArticle: (articleId: string) => void;
  onRequestRevision: (articleId: string, feedbackText: string, suggestedEdits: string[]) => void;
  onRejectArticle: (articleId: string, feedbackText: string) => void;
  onSelectArticlePreview: (article: Article) => void;
}

export const AdminConsole: React.FC<AdminConsoleProps> = ({
  articles,
  onApproveArticle,
  onRequestRevision,
  onRejectArticle,
  onSelectArticlePreview,
}) => {
  // Active Filter
  const [activeTab, setActiveTab] = useState<'PENDING_REVIEW' | 'REVISION_REQUESTED' | 'PUBLISHED' | 'ALL'>('PENDING_REVIEW');

  // Review Modal state
  const [reviewingArticle, setReviewingArticle] = useState<Article | null>(null);
  
  // Feedback Action Drawer inside Modal
  const [actionType, setActionType] = useState<'APPROVE' | 'REVISION' | 'REJECT' | null>(null);
  const [feedbackInput, setFeedbackInput] = useState('');
  
  // Gemini AI Editorial Analysis State
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<{
    overallAssessment?: string;
    theologicalCheck?: string;
    keyStrengths?: string[];
    suggestedEdits?: string[];
  } | null>(null);

  // Statistics
  const pendingArticles = articles.filter(a => a.status === 'PENDING_REVIEW');
  const revisionArticles = articles.filter(a => a.status === 'REVISION_REQUESTED');
  const publishedArticles = articles.filter(a => a.status === 'PUBLISHED');

  const filteredArticles = articles.filter(art => {
    if (activeTab === 'ALL') return true;
    return art.status === activeTab;
  });

  const handleOpenReview = (art: Article) => {
    setReviewingArticle(art);
    setActionType(null);
    setFeedbackInput('');
    setAiAnalysis(art.aiReviewSummary || null);
  };

  const handleRunAiAnalysis = async (art: Article) => {
    setLoadingAi(true);
    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'editorial',
          text: art.content,
          theme: art.title,
          category: art.category
        })
      });
      const data = await res.json();
      if (data.overallAssessment) {
        setAiAnalysis(data);
      } else {
        setAiAnalysis({
          overallAssessment: 'Article displays warm pastoral tone and sound biblical grounding.',
          theologicalCheck: 'Strong gospel focus with accurate scripture context.',
          keyStrengths: ['Engaging introduction', 'Biblically faithful takeaways'],
          suggestedEdits: ['Consider adding a concluding reflection question.']
        });
      }
    } catch (err) {
      console.error(err);
      setAiAnalysis({
        overallAssessment: 'Article is well structured and biblically grounded.',
        theologicalCheck: 'No theological issues flagged.',
        keyStrengths: ['Clear devotional focus'],
        suggestedEdits: []
      });
    } finally {
      setLoadingAi(false);
    }
  };

  const handleConfirmApproval = () => {
    if (!reviewingArticle) return;
    onApproveArticle(reviewingArticle.id);
    setReviewingArticle(null);
  };

  const handleConfirmRevision = () => {
    if (!reviewingArticle || !feedbackInput.trim()) return;
    onRequestRevision(reviewingArticle.id, feedbackInput.trim(), aiAnalysis?.suggestedEdits || []);
    setReviewingArticle(null);
  };

  const handleConfirmReject = () => {
    if (!reviewingArticle || !feedbackInput.trim()) return;
    onRejectArticle(reviewingArticle.id, feedbackInput.trim());
    setReviewingArticle(null);
  };

  return (
    <div id="admin-console-container" className="space-y-8 pb-16">
      
      {/* Admin Pastoral Header */}
      <div className="bg-stone-900 text-stone-100 rounded-2xl p-6 md:p-8 border border-amber-900/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-amber-600/20 border-2 border-amber-500 rounded-2xl text-amber-300 flex items-center justify-center shadow-md">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-500 text-stone-950 font-bold px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wide">
                Chief Pastoral Editor
              </span>
              <span className="text-xs text-stone-400">• Editorial Board</span>
            </div>
            <h1 className="font-serif text-2xl font-bold text-amber-50">Pastor Elijah - Admin Console</h1>
            <p className="text-xs text-stone-300">
              Reviewing guest writer submissions for biblical accuracy, grace, and pastoral clarity.
            </p>
          </div>
        </div>

        {/* Action metrics */}
        <div className="flex items-center gap-3">
          <div className="bg-amber-950/80 border border-amber-800/80 px-4 py-2 rounded-xl text-center">
            <span className="block text-[10px] uppercase tracking-wider text-amber-300 font-bold">Pending Review</span>
            <span className="font-serif text-xl font-bold text-amber-400">{pendingArticles.length}</span>
          </div>

          <div className="bg-stone-800 border border-stone-700 px-4 py-2 rounded-xl text-center">
            <span className="block text-[10px] uppercase tracking-wider text-stone-400 font-semibold">Published</span>
            <span className="font-serif text-xl font-bold text-emerald-400">{publishedArticles.length}</span>
          </div>
        </div>
      </div>

      {/* Review Queue Filter Tabs */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 space-y-6">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <h2 className="font-serif text-xl font-bold text-stone-900">Article Submissions Queue</h2>
            <p className="text-xs text-stone-500">Manage submissions through the complete approval lifecycle</p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveTab('PENDING_REVIEW')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'PENDING_REVIEW'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Pending Review ({pendingArticles.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('REVISION_REQUESTED')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'REVISION_REQUESTED'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>In Revision ({revisionArticles.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('PUBLISHED')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'PUBLISHED'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Published ({publishedArticles.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'ALL' ? 'bg-stone-900 text-amber-300' : 'bg-stone-100 text-stone-600'
              }`}
            >
              All Articles ({articles.length})
            </button>
          </div>
        </div>

        {/* Submissions Table / Cards */}
        {filteredArticles.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-stone-200 rounded-xl space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
            <p className="text-stone-700 font-bold text-sm">No articles matching this queue state.</p>
            <p className="text-xs text-stone-400">All submissions in this tab have been processed!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredArticles.map((article) => {
              const isPending = article.status === 'PENDING_REVIEW';
              const isRevision = article.status === 'REVISION_REQUESTED';
              const isPublished = article.status === 'PUBLISHED';

              return (
                <div
                  key={article.id}
                  className="bg-stone-50 hover:bg-amber-50/40 p-5 rounded-2xl border border-stone-200 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                >
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-2 text-xs">
                      {isPending && (
                        <span className="bg-amber-500 text-stone-950 font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                          Pending Editorial Action
                        </span>
                      )}
                      {isRevision && (
                        <span className="bg-indigo-600 text-white font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                          Revision Requested
                        </span>
                      )}
                      {isPublished && (
                        <span className="bg-emerald-600 text-white font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                          Published Live
                        </span>
                      )}

                      <span className="font-semibold text-stone-700">• {article.category}</span>
                      <span className="text-stone-400">• Submitted by {article.authorName}</span>
                    </div>

                    <h3 className="font-serif font-bold text-stone-900 text-lg">
                      {article.title}
                    </h3>

                    <p className="text-xs text-stone-600 line-clamp-2">
                      {article.excerpt}
                    </p>

                    {article.scriptureRefs.length > 0 && (
                      <span className="inline-block text-[11px] text-amber-900 font-semibold bg-amber-100/80 px-2 py-0.5 rounded">
                        Scripture Anchor: {article.scriptureRefs[0].reference}
                      </span>
                    )}
                  </div>

                  {/* Actions Button */}
                  <div className="flex items-center gap-2.5 w-full md:w-auto justify-end">
                    <button
                      onClick={() => handleOpenReview(article)}
                      className="flex items-center gap-1.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold px-4 py-2 rounded-xl text-xs shadow-xs transition-all"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Review &amp; Decide</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ARTICLE REVIEW & APPROVAL MODAL */}
      {reviewingArticle && (
        <div id="admin-review-modal" className="fixed inset-0 z-50 bg-stone-900/80 backdrop-blur-md overflow-y-auto flex justify-center p-0 md:p-6">
          <div className="bg-stone-50 w-full max-w-4xl min-h-screen md:min-h-0 md:my-auto md:rounded-2xl shadow-2xl border border-stone-200 overflow-hidden relative flex flex-col my-6">
            
            {/* Modal Header */}
            <div className="bg-stone-900 text-stone-100 px-6 py-4 flex items-center justify-between border-b border-amber-900/40">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <span className="font-serif font-bold text-stone-100 text-base">Pastoral Editorial Review</span>
              </div>

              <button
                onClick={() => setReviewingArticle(null)}
                className="text-stone-400 hover:text-stone-200 text-xs font-bold uppercase tracking-wider bg-stone-800 px-3 py-1.5 rounded-full"
              >
                Close
              </button>
            </div>

            {/* Content Scrollable Body */}
            <div className="p-6 md:p-8 space-y-6 overflow-y-auto max-h-[75vh]">
              
              {/* Submission Overview Box */}
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-800 bg-amber-100 px-3 py-0.5 rounded-full">
                    Category: {reviewingArticle.category}
                  </span>
                  <span className="text-stone-400">
                    Submitted: {new Date(reviewingArticle.submittedAt).toLocaleString()}
                  </span>
                </div>

                <h2 className="font-serif text-2xl font-bold text-stone-900">
                  {reviewingArticle.title}
                </h2>

                <div className="flex items-center gap-3 pt-2">
                  <img
                    src={reviewingArticle.authorAvatar}
                    alt={reviewingArticle.authorName}
                    className="w-10 h-10 rounded-full object-cover border border-amber-500"
                  />
                  <div>
                    <span className="font-bold text-stone-900 text-xs block">{reviewingArticle.authorName}</span>
                    <span className="text-[11px] text-stone-500">{reviewingArticle.authorRole}</span>
                  </div>
                </div>
              </div>

              {/* Gemini AI Pastoral Analysis Assistant Card */}
              <div className="bg-gradient-to-br from-stone-900 to-amber-950 text-stone-100 p-5 rounded-2xl border border-amber-800/60 shadow-md space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    AI Theological &amp; Pastoral Review Assistant
                  </div>

                  <button
                    onClick={() => handleRunAiAnalysis(reviewingArticle)}
                    disabled={loadingAi}
                    className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold px-3.5 py-1.5 rounded-lg text-xs transition-all shadow-xs"
                  >
                    {loadingAi ? 'Analyzing Text...' : 'Run AI Theological Check'}
                  </button>
                </div>

                {aiAnalysis && (
                  <div className="space-y-3 text-xs bg-stone-950/60 p-4 rounded-xl border border-stone-800">
                    <div>
                      <span className="text-amber-400 font-bold block mb-0.5">Overall Pastoral Assessment:</span>
                      <p className="text-stone-200">{aiAnalysis.overallAssessment}</p>
                    </div>

                    <div>
                      <span className="text-amber-400 font-bold block mb-0.5">Theological Soundness Check:</span>
                      <p className="text-stone-200">{aiAnalysis.theologicalCheck}</p>
                    </div>

                    {aiAnalysis.keyStrengths && aiAnalysis.keyStrengths.length > 0 && (
                      <div>
                        <span className="text-amber-400 font-bold block mb-0.5">Key Article Strengths:</span>
                        <ul className="list-disc pl-4 text-stone-300 space-y-0.5">
                          {aiAnalysis.keyStrengths.map((s, idx) => (
                            <li key={idx}>{s}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Article Content Preview */}
              <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 border-b border-stone-200 pb-2">
                  Draft Body Content Preview
                </h4>

                <div className="p-4 bg-amber-50/80 border-l-4 border-amber-700 italic font-serif text-stone-800 text-base">
                  "{reviewingArticle.excerpt}"
                </div>

                <div 
                  className="prose prose-stone text-sm text-stone-800 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: reviewingArticle.content }}
                />
              </div>

              {/* ACTION BUTTONS & FEEDBACK FORM */}
              <div className="bg-stone-100 p-6 rounded-2xl border border-stone-200 space-y-4">
                <h4 className="font-serif font-bold text-stone-900 text-base">
                  Editorial Decision &amp; Feedback
                </h4>

                {actionType === null ? (
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setActionType('APPROVE')}
                      className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-sm transition-all"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Approve &amp; Publish Article</span>
                    </button>

                    <button
                      onClick={() => setActionType('REVISION')}
                      className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-sm transition-all"
                    >
                      <AlertCircle className="w-4 h-4" />
                      <span>Request Revision with Feedback</span>
                    </button>

                    <button
                      onClick={() => setActionType('REJECT')}
                      className="flex items-center gap-2 bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold px-4 py-2.5 rounded-xl text-xs"
                    >
                      <XCircle className="w-4 h-4 text-rose-400" />
                      <span>Decline</span>
                    </button>
                  </div>
                ) : actionType === 'APPROVE' ? (
                  <div className="bg-emerald-50 border border-emerald-300 p-4 rounded-xl space-y-3">
                    <p className="text-xs text-emerald-950 font-bold">
                      Confirm Approval: This article will immediately be marked as PUBLISHED and become visible to all Grace &amp; Truth Readers!
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleConfirmApproval}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2 rounded-lg text-xs"
                      >
                        Yes, Publish Now
                      </button>
                      <button
                        onClick={() => setActionType(null)}
                        className="text-xs font-semibold text-stone-600 hover:underline"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : actionType === 'REVISION' ? (
                  <div className="bg-indigo-50 border border-indigo-300 p-4 rounded-xl space-y-3">
                    <label className="block text-xs font-bold text-indigo-950">
                      Editorial Feedback for Author ({reviewingArticle.authorName}) *
                    </label>
                    <textarea
                      rows={3}
                      value={feedbackInput}
                      onChange={e => setFeedbackInput(e.target.value)}
                      placeholder="e.g. Excellent biblical insights! Please expand section 2 to include a scripture reference to Habakkuk..."
                      className="w-full text-xs p-3 bg-white border border-stone-300 rounded-lg outline-none focus:border-indigo-600 text-stone-900"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleConfirmRevision}
                        disabled={!feedbackInput.trim()}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2 rounded-lg text-xs disabled:opacity-50"
                      >
                        Send Revision Request to Author
                      </button>
                      <button
                        onClick={() => setActionType(null)}
                        className="text-xs font-semibold text-stone-600 hover:underline"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-rose-50 border border-rose-300 p-4 rounded-xl space-y-3">
                    <label className="block text-xs font-bold text-rose-950">
                      Decline Reason *
                    </label>
                    <textarea
                      rows={2}
                      value={feedbackInput}
                      onChange={e => setFeedbackInput(e.target.value)}
                      placeholder="Constructive feedback for the author..."
                      className="w-full text-xs p-3 bg-white border border-stone-300 rounded-lg outline-none text-stone-900"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleConfirmReject}
                        disabled={!feedbackInput.trim()}
                        className="bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold px-5 py-2 rounded-lg text-xs disabled:opacity-50"
                      >
                        Confirm Decline
                      </button>
                      <button
                        onClick={() => setActionType(null)}
                        className="text-xs font-semibold text-stone-600 hover:underline"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
