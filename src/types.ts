export type ScreenType = 'login' | 'dashboard' | 'detail' | 'vault' | 'search' | 'settings';

export interface User {
  isLoggedIn: boolean;
  name: string;
  email: string;
  avatarUrl?: string;
  isGuest?: boolean;
}

export interface DocumentItem {
  id: string;
  title: string;
  type: 'pdf' | 'youtube' | 'blog' | 'docx' | 'link';
  fileSize?: string;
  location?: string;
  createdAt: string;
  updatedAtRelative: string;
  tags: string[];
  status: '요약완료' | '학습중' | '정리됨';
  statusBadgeText: string;
  statusBadgeColor: 'mint' | 'yellow' | 'gray';
  isStarred?: boolean;
  folder?: string;
  previewImageUrl?: string;
  summary: string[];
  keywords: string[];
  recommendedQuestion: string;
  botComment: string;
  originalUrl?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}
