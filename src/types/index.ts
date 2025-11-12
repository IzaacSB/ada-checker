// Database Types
export interface Database {
  public: {
    Tables: {
      websites: Website;
      scans: Scan;
      scan_results: ScanResult;
      subscriptions: Subscription;
    };
  };
}

// Website Types
export interface Website {
  id: string;
  user_id: string;
  url: string;
  name: string | null;
  created_at: string;
  last_scanned: string | null;
}

export interface WebsiteInsert extends Omit<Website, 'id' | 'created_at'> {}

// Scan Types
export type ScanStatus = 'pending' | 'scanning' | 'complete' | 'failed';

export interface Scan {
  id: string;
  website_id: string;
  user_id: string;
  status: ScanStatus;
  pages_scanned: number;
  violations_count: number | null;
  passes_count: number | null;
  score: number | null;
  created_at: string;
  completed_at: string | null;
}

export interface ScanInsert extends Omit<Scan, 'id' | 'created_at'> {}

// Accessibility Issue Types
export type IssueSeverity = 'critical' | 'serious' | 'moderate' | 'minor';

export interface AccessibilityIssue {
  id: string;
  description: string;
  impact: IssueSeverity;
  help: string;
  helpUrl: string;
  tags: string[];
  nodes: IssueNode[];
}

export interface IssueNode {
  html: string;
  target: string[];
  failureSummary: string;
  element?: HTMLElement;
}

export interface ScanResult {
  id: string;
  scan_id: string;
  page_url: string;
  violations: AccessibilityIssue[];
  passes: any[];
  incomplete: AccessibilityIssue[];
}

export interface ScanResultInsert extends Omit<ScanResult, 'id'> {}

// Subscription Types
export type PlanType = 'free' | 'starter' | 'professional' | 'agency';
export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'trialing';

export interface Subscription {
  id: string;
  user_id: string;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  plan_type: PlanType;
  status: SubscriptionStatus;
  current_period_end: string | null;
  scans_used: number;
  scans_limit: number;
}

export interface SubscriptionInsert extends Omit<Subscription, 'id'> {}

// Plan Configuration
export interface PlanConfig {
  name: string;
  price: number;
  scansPerMonth: number;
  pagesPerScan: number;
  reportExports: boolean;
  emailAlerts: boolean;
  apiAccess?: boolean;
  whiteLabel?: boolean;
  features: string[];
}

export const PLANS: Record<PlanType, PlanConfig> = {
  free: {
    name: 'Free',
    price: 0,
    scansPerMonth: 5,
    pagesPerScan: 1,
    reportExports: false,
    emailAlerts: false,
    features: [
      '5 scans per month',
      'Single page scanning',
      'Basic WCAG 2.1 Level AA checks',
      'Online results viewing',
    ],
  },
  starter: {
    name: 'Starter',
    price: 39,
    scansPerMonth: 50,
    pagesPerScan: 10,
    reportExports: true,
    emailAlerts: true,
    features: [
      '50 scans per month',
      'Up to 10 pages per scan',
      'Full WCAG 2.1 Level AA compliance',
      'PDF & CSV export',
      'Email alerts',
      'Priority support',
    ],
  },
  professional: {
    name: 'Professional',
    price: 99,
    scansPerMonth: 200,
    pagesPerScan: 50,
    reportExports: true,
    emailAlerts: true,
    apiAccess: true,
    whiteLabel: true,
    features: [
      '200 scans per month',
      'Up to 50 pages per scan',
      'Full WCAG 2.1 Level AA & AAA',
      'API access',
      'White-label reports',
      'Scheduled scans',
      'Team collaboration',
      'Dedicated support',
    ],
  },
  agency: {
    name: 'Agency',
    price: 299,
    scansPerMonth: 1000,
    pagesPerScan: 100,
    reportExports: true,
    emailAlerts: true,
    apiAccess: true,
    whiteLabel: true,
    features: [
      '1000 scans per month',
      'Up to 100 pages per scan',
      'Full WCAG compliance (all levels)',
      'API access with higher limits',
      'White-label everything',
      'Custom integrations',
      'Unlimited team members',
      'Account manager',
    ],
  },
};

// User Profile Type
export interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  created_at: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Form Types
export interface LoginFormData {
  email: string;
  password: string;
}

export interface SignupFormData {
  email: string;
  password: string;
  confirmPassword: string;
  fullName?: string;
}

export interface WebsiteFormData {
  url: string;
  name?: string;
}

export interface ScanFormData {
  url: string;
  pagesLimit?: number;
}

// Dashboard Stats
export interface DashboardStats {
  totalScans: number;
  issuesFound: number;
  averageScore: number;
  sitesMonitored: number;
  recentScans: Scan[];
  scoreHistory: ScoreHistoryPoint[];
}

export interface ScoreHistoryPoint {
  date: string;
  score: number;
  url: string;
}

// Notification Types
export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  duration?: number;
}
