import { Plan, Directory } from './types';

export const APP_NAME = "ListingBott";

export const PLANS: Plan[] = [
  {
    id: 'STARTER_50',
    name: 'Starter',
    price: 49,
    credits: 50,
    features: ['50 Directory Submissions', 'Basic Reporting', '7 Day Turnaround']
  },
  {
    id: 'GROWTH_100',
    name: 'Growth',
    price: 99,
    credits: 100,
    features: ['100 Directory Submissions', 'Priority Queue', 'Advanced Reporting', 'Dedicated Support']
  },
  {
    id: 'AGENCY_500',
    name: 'Agency',
    price: 399,
    credits: 500,
    features: ['500 Directory Submissions', 'White Label Reports', 'Account Manager', 'API Access']
  }
];

export const MOCK_DIRECTORIES: Directory[] = [
  { id: 'dir_1', name: 'Yelp', url: 'https://yelp.com', category: 'General', domainRating: 94, trafficEstimate: 100000000, isActive: true, isPremium: false },
  { id: 'dir_2', name: 'YellowPages', url: 'https://yellowpages.com', category: 'General', domainRating: 88, trafficEstimate: 5000000, isActive: true, isPremium: false },
  { id: 'dir_3', name: 'Crunchbase', url: 'https://crunchbase.com', category: 'Startup', domainRating: 91, trafficEstimate: 8000000, isActive: true, isPremium: true },
  { id: 'dir_4', name: 'ProductHunt', url: 'https://producthunt.com', category: 'Tech', domainRating: 86, trafficEstimate: 4000000, isActive: true, isPremium: false },
  { id: 'dir_5', name: 'Clutch', url: 'https://clutch.co', category: 'B2B', domainRating: 82, trafficEstimate: 1500000, isActive: true, isPremium: false },
  { id: 'dir_6', name: 'G2', url: 'https://g2.com', category: 'Software', domainRating: 85, trafficEstimate: 3000000, isActive: true, isPremium: false },
  { id: 'dir_7', name: 'Capterra', url: 'https://capterra.com', category: 'Software', domainRating: 84, trafficEstimate: 2500000, isActive: true, isPremium: false },
  { id: 'dir_8', name: 'Trustpilot', url: 'https://trustpilot.com', category: 'Review', domainRating: 92, trafficEstimate: 15000000, isActive: true, isPremium: false },
  { id: 'dir_9', name: 'Angellist', url: 'https://angel.co', category: 'Startup', domainRating: 89, trafficEstimate: 2000000, isActive: true, isPremium: false },
  { id: 'dir_10', name: 'Google Business', url: 'https://google.com/business', category: 'Local', domainRating: 99, trafficEstimate: 999999999, isActive: true, isPremium: false },
];

export const CATEGORIES = [
  "SaaS / Software",
  "E-commerce",
  "Local Business",
  "Agency / Services",
  "Blog / Content",
  "Fintech",
  "Health & Wellness"
];