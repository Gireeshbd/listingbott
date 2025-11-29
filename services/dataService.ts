import { User, Website, Campaign, Submission, Directory, CampaignStatus, SubmissionStatus, UserRole } from '../types';
import { MOCK_DIRECTORIES, PLANS } from '../constants';

// Keys for localStorage
const KEY_USERS = 'lb_users';
const KEY_WEBSITES = 'lb_websites';
const KEY_CAMPAIGNS = 'lb_campaigns';
const KEY_SUBMISSIONS = 'lb_submissions';
const KEY_CURRENT_USER = 'lb_current_user';

// --- Auth Mock ---

export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem(KEY_CURRENT_USER);
  return stored ? JSON.parse(stored) : null;
};

export const loginMock = (email: string, role: UserRole = UserRole.USER): User => {
  const user: User = {
    id: 'u_' + Math.random().toString(36).substr(2, 9),
    email,
    name: email.split('@')[0],
    role,
    avatarUrl: `https://ui-avatars.com/api/?name=${email}&background=0ea5e9&color=fff`
  };
  localStorage.setItem(KEY_CURRENT_USER, JSON.stringify(user));
  return user;
};

export const logoutMock = () => {
  localStorage.removeItem(KEY_CURRENT_USER);
};

// --- Website Mock ---

export const getWebsites = (): Website[] => {
  const stored = localStorage.getItem(KEY_WEBSITES);
  return stored ? JSON.parse(stored) : [];
};

export const addWebsite = (website: Omit<Website, 'id' | 'createdAt'>): Website => {
  const websites = getWebsites();
  const newWebsite: Website = {
    ...website,
    id: 'web_' + Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString()
  };
  localStorage.setItem(KEY_WEBSITES, JSON.stringify([...websites, newWebsite]));
  return newWebsite;
};

// --- Campaign Mock ---

export const getCampaigns = (): Campaign[] => {
  const stored = localStorage.getItem(KEY_CAMPAIGNS);
  return stored ? JSON.parse(stored) : [];
};

export const getCampaignById = (id: string): Campaign | undefined => {
  const campaigns = getCampaigns();
  return campaigns.find(c => c.id === id);
};

export const createCampaign = (websiteId: string, planId: string): Campaign => {
  const websites = getWebsites();
  const website = websites.find(w => w.id === websiteId);
  const plan = PLANS.find(p => p.id === planId);
  
  if (!website || !plan) throw new Error("Invalid website or plan");

  const newCampaign: Campaign = {
    id: 'camp_' + Math.random().toString(36).substr(2, 9),
    websiteId,
    websiteUrl: website.url,
    name: `${plan.name} Campaign - ${new Date().toLocaleDateString()}`,
    planType: planId as any,
    totalDirectories: plan.credits,
    submittedCount: 0,
    verifiedCount: 0,
    status: CampaignStatus.QUEUED,
    createdAt: new Date().toISOString()
  };

  const campaigns = getCampaigns();
  localStorage.setItem(KEY_CAMPAIGNS, JSON.stringify([...campaigns, newCampaign]));

  // Generate mock submissions
  generateMockSubmissions(newCampaign.id, plan.credits);

  return newCampaign;
};

const generateMockSubmissions = (campaignId: string, count: number) => {
  const submissions: Submission[] = [];
  const allSubmissions = getSubmissions();

  for (let i = 0; i < count; i++) {
    // Pick a random directory or cycle through mock ones
    const dir = MOCK_DIRECTORIES[i % MOCK_DIRECTORIES.length];
    
    submissions.push({
      id: 'sub_' + Math.random().toString(36).substr(2, 9),
      campaignId,
      directoryId: dir.id,
      directoryName: dir.name,
      directoryUrl: dir.url,
      status: SubmissionStatus.QUEUED,
      updatedAt: new Date().toISOString()
    });
  }

  localStorage.setItem(KEY_SUBMISSIONS, JSON.stringify([...allSubmissions, ...submissions]));
};

export const getSubmissionsByCampaign = (campaignId: string): Submission[] => {
  const all = getSubmissions();
  return all.filter(s => s.campaignId === campaignId);
};

const getSubmissions = (): Submission[] => {
  const stored = localStorage.getItem(KEY_SUBMISSIONS);
  return stored ? JSON.parse(stored) : [];
};

// --- Simulation Logic (Updates statuses to make the app feel alive) ---

export const simulateProgress = () => {
  const submissions = getSubmissions();
  let changed = false;

  const updatedSubmissions = submissions.map(sub => {
    // 10% chance to advance status if not verified/failed
    if (Math.random() > 0.1) return sub; 

    if (sub.status === SubmissionStatus.QUEUED) {
      changed = true;
      return { ...sub, status: SubmissionStatus.SUBMISSION_PENDING, updatedAt: new Date().toISOString() };
    }
    if (sub.status === SubmissionStatus.SUBMISSION_PENDING) {
      changed = true;
      return { ...sub, status: SubmissionStatus.SUBMITTED, updatedAt: new Date().toISOString() };
    }
    if (sub.status === SubmissionStatus.SUBMITTED) {
      changed = true;
      // 80% success rate
      const success = Math.random() > 0.2;
      return { 
        ...sub, 
        status: success ? SubmissionStatus.VERIFIED : SubmissionStatus.FAILED, 
        updatedAt: new Date().toISOString() 
      };
    }
    return sub;
  });

  if (changed) {
    localStorage.setItem(KEY_SUBMISSIONS, JSON.stringify(updatedSubmissions));
    updateCampaignCounts();
  }
};

const updateCampaignCounts = () => {
  const campaigns = getCampaigns();
  const submissions = getSubmissions();

  const updatedCampaigns = campaigns.map(camp => {
    const campSubs = submissions.filter(s => s.campaignId === camp.id);
    const submitted = campSubs.filter(s => 
      [SubmissionStatus.SUBMITTED, SubmissionStatus.VERIFIED].includes(s.status)
    ).length;
    const verified = campSubs.filter(s => s.status === SubmissionStatus.VERIFIED).length;

    let newStatus = camp.status;
    if (verified === camp.totalDirectories) newStatus = CampaignStatus.COMPLETED;
    else if (submitted > 0) newStatus = CampaignStatus.IN_PROGRESS;

    return {
      ...camp,
      submittedCount: submitted,
      verifiedCount: verified,
      status: newStatus
    };
  });

  localStorage.setItem(KEY_CAMPAIGNS, JSON.stringify(updatedCampaigns));
};