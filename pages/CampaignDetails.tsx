import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCampaignById, getSubmissionsByCampaign, simulateProgress } from '../services/dataService';
import { Campaign, Submission } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import { ArrowLeft, RefreshCw, ExternalLink } from 'lucide-react';
import { Button } from '../components/Button';

export const CampaignDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [campaign, setCampaign] = useState<Campaign | undefined>(undefined);
  const [submissions, setSubmissions] = useState<Submission[]>([]);

  useEffect(() => {
    if (id) {
      loadData(id);
      
      // Live updates
      const interval = setInterval(() => {
        simulateProgress();
        loadData(id);
      }, 2000);
      
      return () => clearInterval(interval);
    }
  }, [id]);

  const loadData = (campaignId: string) => {
    const c = getCampaignById(campaignId);
    setCampaign(c);
    if (c) {
      setSubmissions(getSubmissionsByCampaign(c.id));
    }
  };

  if (!campaign) {
    return <div className="p-12 text-center text-gray-500">Loading campaign...</div>;
  }

  const progress = (campaign.submittedCount / campaign.totalDirectories) * 100;

  return (
    <div className="space-y-6">
      <Link to="/app/dashboard" className="text-sm text-gray-500 hover:text-indigo-600 flex items-center gap-1">
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Link>

      {/* Header */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">{campaign.name}</h1>
              <StatusBadge status={campaign.status} />
            </div>
            <p className="text-gray-500">{campaign.websiteUrl}</p>
          </div>
          <div className="text-right">
             <div className="text-sm text-gray-500">Plan</div>
             <div className="font-semibold text-gray-900">{campaign.planType}</div>
          </div>
        </div>

        <div className="mt-8">
          <div className="flex justify-between text-sm mb-2">
             <span className="font-medium text-gray-700">Progress</span>
             <span className="text-gray-500">{campaign.submittedCount} / {campaign.totalDirectories} Submitted</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3">
             <div 
               className="bg-indigo-600 h-3 rounded-full transition-all duration-500 ease-out" 
               style={{ width: `${progress}%` }}
             ></div>
          </div>
          <div className="flex gap-6 mt-4 text-sm">
             <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-600"></div>
                <span>Submitted: <strong>{campaign.submittedCount}</strong></span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span>Verified: <strong>{campaign.verifiedCount}</strong></span>
             </div>
          </div>
        </div>
      </div>

      {/* Submissions Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h3 className="font-bold text-lg text-gray-900">Submission Log</h3>
          <Button variant="outline" size="sm" onClick={() => loadData(campaign.id)}>
             <RefreshCw className="w-4 h-4 mr-2" /> Refresh
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 font-medium">
              <tr>
                <th className="px-6 py-4">Directory</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Last Updated</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {submissions.map((sub) => (
                <tr key={sub.id} className="hover:bg-gray-50/50">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{sub.directoryName}</div>
                    <div className="text-xs text-gray-400">{sub.directoryUrl}</div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={sub.status} />
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {new Date(sub.updatedAt).toLocaleTimeString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <a 
                      href={sub.directoryUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-indigo-600 hover:text-indigo-800 inline-flex items-center"
                    >
                      View <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  </td>
                </tr>
              ))}
              {submissions.length === 0 && (
                <tr>
                   <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                     Initializing submissions list...
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};