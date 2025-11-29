import React from 'react';
import { CampaignStatus, SubmissionStatus } from '../types';

interface StatusBadgeProps {
  status: CampaignStatus | SubmissionStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const styles: Record<string, string> = {
    [CampaignStatus.NOT_STARTED]: "bg-gray-100 text-gray-800",
    [CampaignStatus.QUEUED]: "bg-yellow-100 text-yellow-800",
    [CampaignStatus.IN_PROGRESS]: "bg-blue-100 text-blue-800",
    [CampaignStatus.COMPLETED]: "bg-green-100 text-green-800",
    [CampaignStatus.PAUSED]: "bg-orange-100 text-orange-800",
    [CampaignStatus.CANCELLED]: "bg-red-100 text-red-800",
    
    // SubmissionStatus.QUEUED is omitted because it has the same value ('QUEUED') as CampaignStatus.QUEUED
    [SubmissionStatus.SUBMISSION_PENDING]: "bg-yellow-100 text-yellow-800",
    [SubmissionStatus.SUBMITTED]: "bg-blue-100 text-blue-800",
    [SubmissionStatus.VERIFIED]: "bg-green-100 text-green-800",
    [SubmissionStatus.FAILED]: "bg-red-100 text-red-800",
    [SubmissionStatus.REJECTED]: "bg-red-200 text-red-900",
  };

  const labels: Record<string, string> = {
    [CampaignStatus.NOT_STARTED]: "Draft",
    [CampaignStatus.QUEUED]: "Queued",
    [CampaignStatus.IN_PROGRESS]: "In Progress",
    [CampaignStatus.COMPLETED]: "Completed",
    [SubmissionStatus.VERIFIED]: "Verified Live",
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status] || "bg-gray-100 text-gray-800"}`}>
      {labels[status] || status.replace('_', ' ')}
    </span>
  );
};