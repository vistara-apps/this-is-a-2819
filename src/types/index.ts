export interface Market {
  marketId: string;
  title: string;
  description: string;
  outcome: string;
  probability: number;
  volume: number;
  liquidity: number;
  lastPrice: number;
  createdAt: string;
  lastUpdatedAt: string;
}

export interface Tweet {
  tweetId: string;
  authorId: string;
  text: string;
  createdAt: string;
  processedAt?: string;
  responseGenerated: boolean;
  author: {
    username: string;
    displayName: string;
    avatar?: string;
  };
}

export interface Analysis {
  analysisId: string;
  marketId: string;
  type: 'quick' | 'deep' | 'trend';
  content: string;
  humorScore: number;
  createdAt: string;
  tweetThreadId?: string;
}

export interface AdminUser {
  userId: string;
  username: string;
  role: 'admin' | 'moderator';
  createdAt: string;
}

export interface BotMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: string;
  analysis?: Analysis;
  market?: Market;
}