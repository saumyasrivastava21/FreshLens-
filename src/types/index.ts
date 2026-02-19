export interface FoodItem {
  id: string;
  name: string;
  image: string;
  freshness: 'fresh' | 'expiring' | 'spoiled';
  confidence: number;
  daysLeft: number;
  category: string;
  uploadedAt: string;
}

export interface SummaryStats {
  totalItems: number;
  expiringSoon: number;
  spoiledItems: number;
  estimatedSavings: number;
}

export interface AnalyticsData {
  date: string;
  freshness: number;
  category: string;
  savings: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

