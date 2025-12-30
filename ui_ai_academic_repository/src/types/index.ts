// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'Student' | 'Faculty' | 'Admin';
  isVerified: boolean;
}

// Project Types
export interface Project {
  id: string;
  title: string;
  abstract: string;
  author: string;
  department: string;
  year: number;
  fileUrl: string;
  status: 'uploaded' | 'processing' | 'processed' | 'under_review' | 'published' | 'rejected';
  version: number;
  createdAt: string;
  updatedAt: string;
}

// Review Types
export interface Review {
  id: string;
  projectId: string;
  reviewerId: string;
  reviewerName: string;
  score: number;
  comments: string;
  createdAt: string;
}

// Comment Types
export interface Comment {
  id: string;
  projectId: string;
  userId: string;
  userName: string;
  content: string;
  parentCommentId?: string;
  createdAt: string;
}

// Search Types
export interface SearchResult {
  project: Project;
  relevanceScore: number;
  snippet: string;
}

// Plagiarism Types
export interface PlagiarismReport {
  id: string;
  projectId: string;
  similarityScore: number;
  flaggedSources: Array<{
    projectId: string;
    title: string;
    similarity: number;
  }>;
  createdAt: string;
}

// Chat Types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: string[];
  timestamp: string;
}

// Auth Types
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}
