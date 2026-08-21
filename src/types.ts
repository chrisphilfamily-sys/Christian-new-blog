export type UserRole = 'READER' | 'GUEST_WRITER' | 'ADMINISTRATOR';

export type ArticleStatus = 
  | 'DRAFT' 
  | 'PENDING_REVIEW' 
  | 'REVISION_REQUESTED' 
  | 'APPROVED' 
  | 'PUBLISHED' 
  | 'REJECTED';

export type ArticleCategory = 
  | 'Devotionals' 
  | 'Theology' 
  | 'Christian Living' 
  | 'Prayer & Faith' 
  | 'Apologetics' 
  | 'Worship & Arts' 
  | 'Family & Youth';

export interface ScriptureRef {
  reference: string;
  verse: string;
}

export interface ArticleComment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  date: string;
  amens: number;
}

export interface EditorialFeedback {
  id: string;
  date: string;
  adminName: string;
  feedbackText: string;
  statusRequested: ArticleStatus;
  suggestedEdits?: string[];
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: ArticleCategory;
  excerpt: string;
  content: string;
  coverImage: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  authorId: string;
  scriptureRefs: ScriptureRef[];
  status: ArticleStatus;
  submittedAt: string;
  publishedAt?: string;
  readTime: string;
  views: number;
  amens: number;
  bookmarksCount: number;
  comments: ArticleComment[];
  editorialHistory: EditorialFeedback[];
  aiReviewSummary?: {
    overallAssessment: string;
    theologicalCheck: string;
    keyStrengths: string[];
    suggestedEdits: string[];
  };
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  bio: string;
  churchName?: string;
}
