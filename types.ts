export enum UserRole {
  VISITOR = 'VISITOR',
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export enum CampaignStatus {
  NOT_STARTED = 'NOT_STARTED',
  QUEUED = 'QUEUED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  PAUSED = 'PAUSED',
  CANCELLED = 'CANCELLED'
}

export enum SubmissionStatus {
  QUEUED = 'QUEUED',
  SUBMISSION_PENDING = 'SUBMISSION_PENDING',
  SUBMITTED = 'SUBMITTED',
  VERIFIED = 'VERIFIED',
  FAILED = 'FAILED',
  REJECTED = 'REJECTED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface Website {
  id: string;
  userId: string;
  url: string;
  title: string;
  category: string;
  targetCountry: string;
  createdAt: string;
}

export interface Directory {
  id: string;
  name: string;
  url: string;
  category: string;
  domainRating: number;
  trafficEstimate: number;
  isActive: boolean;
  isPremium: boolean;
}

export interface Submission {
  id: string;
  campaignId: string;
  directoryId: string;
  directoryName: string;
  directoryUrl: string;
  status: SubmissionStatus;
  updatedAt: string;
}

export interface Campaign {
  id: string;
  websiteId: string;
  websiteUrl: string; // denormalized for easy UI
  name: string;
  planType: 'STARTER_50' | 'GROWTH_100' | 'AGENCY_500';
  totalDirectories: number;
  submittedCount: number;
  verifiedCount: number;
  status: CampaignStatus;
  createdAt: string;
  submissions?: Submission[]; // Optional loaded data
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  credits: number;
  features: string[];
}