import { User, Project, Review, Comment, SearchResult, PlagiarismReport, ChatMessage } from '../types';

// Mock Users with different credentials
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'student@aau.edu.et',
    name: 'John Doe',
    role: 'Student',
    isVerified: true,
  },
  {
    id: '2',
    email: 'faculty@aau.edu.et',
    name: 'Dr. Jane Smith',
    role: 'Faculty',
    isVerified: true,
  },
  {
    id: '3',
    email: 'admin@aau.edu.et',
    name: 'Admin User',
    role: 'Admin',
    isVerified: true,
  },
];

// Role-based credentials mapping
export const roleCredentials = {
  Student: {
    email: 'student@aau.edu.et',
    password: 'student123',
    name: 'John Doe',
  },
  Faculty: {
    email: 'faculty@aau.edu.et',
    password: 'faculty123',
    name: 'Dr. Jane Smith',
  },
  Admin: {
    email: 'admin@aau.edu.et',
    password: 'admin123',
    name: 'Admin User',
  },
};

// Mock Projects
export const mockProjects: Project[] = [
  {
    id: '1',
    title: 'Machine Learning Applications in Ethiopian Agriculture',
    abstract: 'This research explores the application of machine learning algorithms to improve crop yield prediction in Ethiopian agricultural systems. We utilize deep learning models to analyze satellite imagery and weather data.',
    author: 'John Doe',
    department: 'Computer Science',
    year: 2025,
    fileUrl: '/projects/project1.pdf',
    status: 'published',
    version: 1,
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-01-20T14:30:00Z',
  },
  {
    id: '2',
    title: 'Blockchain-Based Academic Credential Verification System',
    abstract: 'A decentralized system for verifying academic credentials using blockchain technology to prevent fraud and ensure authenticity of academic documents.',
    author: 'Alice Johnson',
    department: 'Information Technology',
    year: 2025,
    fileUrl: '/projects/project2.pdf',
    status: 'under_review',
    version: 1,
    createdAt: '2025-01-18T09:00:00Z',
    updatedAt: '2025-01-22T11:00:00Z',
  },
  {
    id: '3',
    title: 'Natural Language Processing for Amharic Text Analysis',
    abstract: 'Development of NLP tools specifically designed for Amharic language processing, including sentiment analysis and text classification.',
    author: 'Michael Brown',
    department: 'Computer Science',
    year: 2024,
    fileUrl: '/projects/project3.pdf',
    status: 'published',
    version: 2,
    createdAt: '2024-12-10T08:00:00Z',
    updatedAt: '2025-01-05T16:00:00Z',
  },
];

// Mock Reviews
export const mockReviews: Review[] = [
  {
    id: '1',
    projectId: '2',
    reviewerId: '2',
    reviewerName: 'Dr. Jane Smith',
    score: 4.5,
    comments: 'Excellent research methodology and clear presentation. The blockchain implementation is well-designed.',
    createdAt: '2025-01-21T10:00:00Z',
  },
  {
    id: '2',
    projectId: '2',
    reviewerId: '2',
    reviewerName: 'Dr. Robert Wilson',
    score: 4.0,
    comments: 'Good work overall, but could benefit from more comprehensive testing scenarios.',
    createdAt: '2025-01-22T14:00:00Z',
  },
];

// Mock Comments
export const mockComments: Comment[] = [
  {
    id: '1',
    projectId: '1',
    userId: '2',
    userName: 'Dr. Jane Smith',
    content: 'This is a very interesting approach to agricultural prediction. Have you considered incorporating soil data?',
    createdAt: '2025-01-16T11:00:00Z',
  },
  {
    id: '2',
    projectId: '1',
    userId: '1',
    userName: 'John Doe',
    content: 'Thank you for the suggestion! We are planning to include soil data in our next iteration.',
    parentCommentId: '1',
    createdAt: '2025-01-16T15:00:00Z',
  },
];

// Mock Search Results
export const mockSearchResults: SearchResult[] = [
  {
    project: mockProjects[0],
    relevanceScore: 0.95,
    snippet: 'Machine learning algorithms to improve crop yield prediction...',
  },
  {
    project: mockProjects[2],
    relevanceScore: 0.87,
    snippet: 'Development of NLP tools specifically designed for Amharic language...',
  },
];

// Mock Plagiarism Reports
export const mockPlagiarismReports: PlagiarismReport[] = [
  {
    id: '1',
    projectId: '2',
    similarityScore: 0.15,
    flaggedSources: [
      {
        projectId: '1',
        title: 'Machine Learning Applications in Ethiopian Agriculture',
        similarity: 0.12,
      },
    ],
    createdAt: '2025-01-20T10:00:00Z',
  },
];

// Mock Chat Messages
export const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    role: 'user',
    content: 'What are the main applications of machine learning in agriculture?',
    timestamp: '2025-01-25T10:00:00Z',
  },
  {
    id: '2',
    role: 'assistant',
    content: 'Based on the repository, machine learning applications in agriculture include crop yield prediction using satellite imagery and weather data, pest detection, and soil analysis. One relevant project discusses deep learning models for analyzing agricultural systems.',
    citations: ['Machine Learning Applications in Ethiopian Agriculture'],
    timestamp: '2025-01-25T10:00:05Z',
  },
];

// Mock Auth Service with role-based authentication
export const mockAuthService = {
  login: async (email: string, password: string) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check role-based credentials
    const roleEntry = Object.entries(roleCredentials).find(
      ([_, creds]) => creds.email === email && creds.password === password
    );
    
    if (roleEntry) {
      const [role] = roleEntry;
      const user = mockUsers.find(u => u.role === role);
      if (user) {
        return {
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
          user,
        };
      }
    }
    
    // Fallback: allow any email with 'password' for backward compatibility
    const user = mockUsers.find(u => u.email === email);
    if (user && password === 'password') {
      return {
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
        user,
      };
    }
    
    throw new Error('Invalid credentials');
  },
  
  refreshToken: async (refreshToken: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      accessToken: 'new-mock-access-token',
      refreshToken: 'new-mock-refresh-token',
    };
  },
};

// Mock Project Service
export const mockProjectService = {
  getProjects: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockProjects;
  },
  
  getProject: async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockProjects.find(p => p.id === id);
  },
  
  uploadProject: async (file: File, metadata: Partial<Project>) => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return {
      id: String(mockProjects.length + 1),
      ...metadata,
      status: 'processing' as const,
      createdAt: new Date().toISOString(),
    };
  },
};

// Mock Search Service
export const mockSearchService = {
  search: async (query: string) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    return mockSearchResults.filter(result =>
      result.project.title.toLowerCase().includes(query.toLowerCase()) ||
      result.project.abstract.toLowerCase().includes(query.toLowerCase())
    );
  },
  
  semanticSearch: async (query: string) => {
    await new Promise(resolve => setTimeout(resolve, 1200));
    return mockSearchResults;
  },
};

// Mock Review Service
export const mockReviewService = {
  getReviews: async (projectId: string) => {
    await new Promise(resolve => setTimeout(resolve, 400));
    return mockReviews.filter(r => r.projectId === projectId);
  },
  
  submitReview: async (projectId: string, score: number, comments: string) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      id: String(mockReviews.length + 1),
      projectId,
      reviewerId: '2',
      reviewerName: 'Dr. Jane Smith',
      score,
      comments,
      createdAt: new Date().toISOString(),
    };
  },
  
  getComments: async (projectId: string) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockComments.filter(c => c.projectId === projectId);
  },
  
  submitComment: async (projectId: string, content: string, parentId?: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      id: String(mockComments.length + 1),
      projectId,
      userId: '1',
      userName: 'John Doe',
      content,
      parentCommentId: parentId,
      createdAt: new Date().toISOString(),
    };
  },
};

// Mock AI Service
export const mockAIService = {
  ragQuery: async (question: string) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return {
      answer: 'Based on the repository documents, ' + question + ' can be addressed through various approaches discussed in the academic projects.',
      citations: ['Machine Learning Applications in Ethiopian Agriculture'],
    };
  },
  
  getPlagiarismReport: async (projectId: string) => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return mockPlagiarismReports.find(r => r.projectId === projectId);
  },
};

