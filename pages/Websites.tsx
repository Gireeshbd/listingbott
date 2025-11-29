import React, { useState } from 'react';
import { getWebsites, addWebsite, createCampaign } from '../services/dataService';
import { Website, CampaignStatus } from '../types';
import { Button } from '../components/Button';
import { Plus, Globe, ExternalLink, Zap } from 'lucide-react';
import { PLANS, CATEGORIES } from '../constants';
import { useNavigate } from 'react-router-dom';

export const Websites: React.FC = () => {
  const [websites, setWebsites] = useState<Website[]>(getWebsites());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCampaignModalOpen, setIsCampaignModalOpen] = useState(false);
  const [selectedWebsiteId, setSelectedWebsiteId] = useState<string | null>(null);
  
  // Form State
  const [newUrl, setNewUrl] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState(CATEGORIES[0]);

  const navigate = useNavigate();

  const handleAddWebsite = (e: React.FormEvent) => {
    e.preventDefault();
    const w = addWebsite({
      userId: 'current',
      url: newUrl,
      title: newTitle,
      category: newCategory,
      targetCountry: 'USA'
    });
    setWebsites(getWebsites());
    setIsModalOpen(false);
    // Reset
    setNewUrl('');
    setNewTitle('');
  };

  const handleStartCampaign = (planId: string) => {
    if (!selectedWebsiteId) return;
    const campaign = createCampaign(selectedWebsiteId, planId);
    navigate(`/app/campaigns/${campaign.id}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Websites</h1>
          <p className="text-gray-500 mt-1">Manage your digital assets and submit them to directories.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" /> Add Website
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {websites.map((site) => (
          <div key={site.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
            <div className="p-6 flex-1">
              <div className="flex items-start justify-between mb-4">
                <div className="p-2 bg-indigo-50 rounded-lg">
                  <Globe className="w-6 h-6 text-indigo-600" />
                </div>
                <a href={site.url} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-indigo-600">
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-1">{site.title}</h3>
              <p className="text-sm text-gray-500 mb-4">{site.url}</p>
              <div className="flex gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  {site.category}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  USA
                </span>
              </div>
            </div>
            <div className="bg-gray-50 p-4 border-t border-gray-100">
              <Button 
                variant="primary" 
                className="w-full justify-center"
                onClick={() => {
                  setSelectedWebsiteId(site.id);
                  setIsCampaignModalOpen(true);
                }}
              >
                <Zap className="w-4 h-4 mr-2" /> Start Campaign
              </Button>
            </div>
          </div>
        ))}

        {websites.length === 0 && (
          <div className="col-span-full text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
            <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Globe className="text-gray-400 w-6 h-6" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">No websites added yet</h3>
            <p className="text-gray-500 mb-6">Add your first website to start building backlinks.</p>
            <Button onClick={() => setIsModalOpen(true)}>Add Your First Website</Button>
          </div>
        )}
      </div>

      {/* Add Website Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
            <h2 className="text-xl font-bold mb-4">Add New Website</h2>
            <form onSubmit={handleAddWebsite} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Website URL</label>
                <input 
                  type="url" 
                  required
                  placeholder="https://example.com"
                  className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Website Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="My Awesome Startup"
                  className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select 
                  className="w-full rounded-lg border-gray-300 border p-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                >
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                <Button type="submit">Add Website</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Buy Campaign Modal */}
      {isCampaignModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full p-6 max-h-[90vh] overflow-auto">
             <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold">Select a Campaign Plan</h2>
                  <p className="text-gray-500">Choose the number of directories to submit to.</p>
                </div>
                <Button variant="ghost" onClick={() => setIsCampaignModalOpen(false)}>Close</Button>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {PLANS.map(plan => (
                  <div key={plan.id} className="border rounded-xl p-6 hover:border-indigo-500 transition-colors relative">
                    <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
                    <div className="mt-2 mb-4">
                      <span className="text-3xl font-bold">${plan.price}</span>
                      <span className="text-gray-500">/one-time</span>
                    </div>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((f, i) => (
                        <li key={i} className="flex items-start text-sm text-gray-600">
                           <CheckCircle className="w-4 h-4 text-green-500 mr-2 shrink-0 mt-0.5" />
                           {f}
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className="w-full"
                      onClick={() => handleStartCampaign(plan.id)}
                    >
                      Choose {plan.name}
                    </Button>
                  </div>
                ))}
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Simple check circle component for the modal
const CheckCircle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);