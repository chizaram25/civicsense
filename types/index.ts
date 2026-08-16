// ---- CivicSense Shared Types ----

export type ReportCategory =
  | 'pothole'
  | 'streetlight'
  | 'garbage'
  | 'drainage'
  | 'water'
  | 'electricity'
  | 'road'
  | 'vandalism'
  | 'flooding'
  | 'noise'
  | 'other';

export type ReportStatus =
  | 'submitted'
  | 'acknowledged'
  | 'in_progress'
  | 'resolved'
  | 'verified';

export type Severity = 'low' | 'medium' | 'high' | 'critical';

export interface Location {
  type: 'Point';
  coordinates: [number, number]; // [lng, lat]
  address: string;
}

export interface AIAnalysis {
  category: ReportCategory;
  severity: Severity;
  impactScore: number; // 0-100
  suggestedDepartment: string;
  rawResponse: string;
}

export interface TimelineEntry {
  status: ReportStatus;
  timestamp: string;
  note: string;
}

export interface VerificationEntry {
  userId: string;
  timestamp: string;
}

export interface IReport {
  _id: string;
  title: string;
  description: string;
  category: ReportCategory;
  severity: Severity;
  impactScore: number;
  status: ReportStatus;
  photos: { url: string; cloudinaryId: string }[];
  location: Location;
  userId: string;
  userName: string;
  wardId: string;
  wardName: string;
  upvotes: string[];
  upvoteCount: number;
  verifiedBy: VerificationEntry[];
  aiAnalysis: AIAnalysis;
  resolutionNotes: string;
  resolutionPhotos: { url: string }[];
  timeline: TimelineEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
  whatsappEnabled: boolean;
  password: string;
  wardId: string;
  notificationPreferences: {
    statusChange: boolean;
    verificationRequest: boolean;
    weeklyDigest: boolean;
  };
  createdAt: string;
}

export interface WardStats {
  totalReports: number;
  resolvedReports: number;
  avgResponseHours: number;
  avgResolutionHours: number;
  citizenSatisfaction: number;
}

export interface IWard {
  _id: string;
  name: string;
  code: string;
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
  stats: WardStats;
  officialIds: string[];
}

export type NotificationType =
  | 'status_change'
  | 'verification_request'
  | 'upvote_milestone'
  | 'weekly_digest';

export type NotificationChannel = 'sms' | 'whatsapp' | 'email' | 'push';

export interface INotification {
  _id: string;
  userId: string;
  reportId: string;
  type: NotificationType;
  channel: NotificationChannel;
  message: string;
  sent: boolean;
  sentAt: string;
  createdAt: string;
}

// API response wrappers
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  pages: number;
}

export interface TrendDataPoint {
  date: string;
  count: number;
  category: ReportCategory;
  wardId: string;
}

export interface HeatmapPoint {
  lat: number;
  lng: number;
  intensity: number;
  category: ReportCategory;
}

export interface PredictiveInsight {
  id: string;
  wardName: string;
  category: ReportCategory;
  trend: 'rising' | 'falling' | 'stable';
  percentageChange: number;
  prediction: string;
  confidence: number;
}

export interface WardScorecardData {
  ward: IWard;
  reportsByCategory: Record<ReportCategory, number>;
  reportsByStatus: Record<ReportStatus, number>;
  recentTrend: TrendDataPoint[];
  insights: PredictiveInsight[];
}
