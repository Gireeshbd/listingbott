import React, { useEffect, useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { getCampaigns, getWebsites, simulateProgress } from '../services/dataService';
import { Campaign, Website } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Globe, CheckCircle } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [websites, setWebsites] = useState<Website[]>([]);

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      simulateProgress();
      setCampaigns(getCampaigns());
      setWebsites(getWebsites());
    }, 2000);

    setCampaigns(getCampaigns());
    setWebsites(getWebsites());

    return () => clearInterval(interval);
  }, []);

  const totalSubmissions = campaigns.reduce((acc, c) => acc + c.submittedCount, 0);
  const totalVerified = campaigns.reduce((acc, c) => acc + c.verifiedCount, 0);
  const totalDirectories = campaigns.reduce((acc, c) => acc + c.totalDirectories, 0);
  
  // Data for Chart
  const chartData = campaigns.map(c => ({
    name: c.websiteUrl.replace('https://', '').split('.')[0],
    submitted: c.submittedCount,
    verified: c.verifiedCount,
    remaining: c.totalDirectories - c.submittedCount
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of your directory submission campaigns.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 rounded-lg">
              <Globe className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Active Websites</p>
              <h3 className="text-2xl font-bold text-gray-900">{websites.length}</h3>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-50 rounded-lg">
              <Activity className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Submissions</p>
              <h3 className="text-2xl font-bold text-gray-900">{totalSubmissions} <span className="text-sm font-normal text-gray-400">/ {totalDirectories}</span></h3>
            </div>
          </div>
          <div className="mt-4 w-full bg-gray-100 rounded-full h-2">
            <div 
              className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${totalDirectories > 0 ? (totalSubmissions / totalDirectories) * 100 : 0}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-50 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Verified Live Links</p>
              <h3 className="text-2xl font-bold text-gray-900">{totalVerified}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Chart & Recent Campaigns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Campaign Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                   cursor={{fill: '#f3f4f6'}}
                   contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="verified" stackId="a" fill="#16a34a" radius={[0, 0, 4, 4]} />
                <Bar dataKey="submitted" stackId="a" fill="#4f46e5" />
                <Bar dataKey="remaining" stackId="a" fill="#e5e7eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Campaigns</h3>
          <div className="space-y-4">
            {campaigns.slice(0, 4).map(campaign => (
              <Link 
                key={campaign.id} 
                to={`/app/campaigns/${campaign.id}`}
                className="block p-4 border border-gray-100 rounded-lg hover:border-indigo-200 hover:bg-indigo-50 transition-all group"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-medium text-gray-900 truncate">{campaign.name}</span>
                  <StatusBadge status={campaign.status} />
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{campaign.websiteUrl}</span>
                  <span className="group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
                <div className="mt-2 w-full bg-gray-100 rounded-full h-1.5">
                  <div 
                    className="bg-indigo-500 h-1.5 rounded-full" 
                    style={{ width: `${(campaign.submittedCount / campaign.totalDirectories) * 100}%` }}
                  ></div>
                </div>
              </Link>
            ))}
            {campaigns.length === 0 && (
              <div className="text-center py-8 text-gray-400">
                No campaigns active.
                <br />
                <Link to="/app/websites" className="text-indigo-600 hover:underline">Start one now</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};