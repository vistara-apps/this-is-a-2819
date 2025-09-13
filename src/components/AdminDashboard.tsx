import React, { useState } from 'react';
import { Settings, Activity, MessageSquare, Users, BarChart3 } from 'lucide-react';
import { mockMarkets, mockTweets } from '../data/mockData';

interface AdminDashboardProps {
  className?: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ className = '' }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'config' | 'moderation' | 'analytics'>('overview');
  const [botPersonality, setBotPersonality] = useState({
    humorLevel: 7,
    responseSpeed: 'normal',
    safetyFilter: 'high'
  });

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'config', label: 'Configuration', icon: Settings },
    { id: 'moderation', label: 'Moderation', icon: MessageSquare },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-surface p-4 rounded-lg border border-gray-700">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-text-primary">Responses Today</h3>
                </div>
                <p className="text-2xl font-bold text-accent">47</p>
                <p className="text-sm text-text-secondary">+12% from yesterday</p>
              </div>
              
              <div className="bg-surface p-4 rounded-lg border border-gray-700">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-text-primary">Active Markets</h3>
                </div>
                <p className="text-2xl font-bold text-accent">{mockMarkets.length}</p>
                <p className="text-sm text-text-secondary">Currently tracking</p>
              </div>
              
              <div className="bg-surface p-4 rounded-lg border border-gray-700">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-text-primary">Engagement Rate</h3>
                </div>
                <p className="text-2xl font-bold text-accent">8.4%</p>
                <p className="text-sm text-text-secondary">Avg. reply engagement</p>
              </div>
            </div>
            
            <div className="bg-surface p-4 rounded-lg border border-gray-700">
              <h3 className="font-semibold text-text-primary mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {mockTweets.slice(0, 5).map((tweet) => (
                  <div key={tweet.tweetId} className="flex items-center gap-3 p-3 bg-bg rounded border border-gray-600">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-medium">
                      {tweet.author.avatar || tweet.author.username[0].toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-text-primary">{tweet.text}</p>
                      <p className="text-xs text-text-secondary">@{tweet.author.username} • {new Date(tweet.createdAt).toLocaleTimeString()}</p>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs ${
                      tweet.responseGenerated 
                        ? 'bg-green-900 text-green-300' 
                        : 'bg-yellow-900 text-yellow-300'
                    }`}>
                      {tweet.responseGenerated ? 'Responded' : 'Pending'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
        
      case 'config':
        return (
          <div className="space-y-6">
            <div className="bg-surface p-6 rounded-lg border border-gray-700">
              <h3 className="font-semibold text-text-primary mb-4">Bot Personality</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Humor Level: {botPersonality.humorLevel}/10
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={botPersonality.humorLevel}
                    onChange={(e) => setBotPersonality(prev => ({ ...prev, humorLevel: parseInt(e.target.value) }))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <p className="text-xs text-text-secondary mt-1">
                    {botPersonality.humorLevel <= 3 ? 'Professional & Serious' : 
                     botPersonality.humorLevel <= 7 ? 'Balanced & Witty' : 'Maximum Sass Mode'}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">Response Speed</label>
                  <select
                    value={botPersonality.responseSpeed}
                    onChange={(e) => setBotPersonality(prev => ({ ...prev, responseSpeed: e.target.value }))}
                    className="w-full bg-bg border border-gray-600 rounded-lg px-3 py-2 text-text-primary"
                  >
                    <option value="fast">Fast (1-2 minutes)</option>
                    <option value="normal">Normal (2-5 minutes)</option>
                    <option value="slow">Slow (5-10 minutes)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">Safety Filter</label>
                  <select
                    value={botPersonality.safetyFilter}
                    onChange={(e) => setBotPersonality(prev => ({ ...prev, safetyFilter: e.target.value }))}
                    className="w-full bg-bg border border-gray-600 rounded-lg px-3 py-2 text-text-primary"
                  >
                    <option value="high">High (Very Conservative)</option>
                    <option value="medium">Medium (Balanced)</option>
                    <option value="low">Low (More Permissive)</option>
                  </select>
                </div>
              </div>
              
              <button className="mt-4 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg transition-colors">
                Save Configuration
              </button>
            </div>
          </div>
        );
        
      case 'moderation':
        return (
          <div className="space-y-6">
            <div className="bg-surface p-6 rounded-lg border border-gray-700">
              <h3 className="font-semibold text-text-primary mb-4">Pending Reviews</h3>
              <div className="space-y-3">
                <div className="p-4 bg-bg rounded border border-yellow-600">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm text-yellow-400 font-medium">Flagged Response</span>
                    <span className="text-xs text-text-secondary">2 min ago</span>
                  </div>
                  <p className="text-text-primary mb-3">
                    "This market is about as predictable as my dating life - chaotic and full of surprises! 🎭"
                  </p>
                  <div className="flex gap-2">
                    <button className="bg-green-900 text-green-300 px-3 py-1 rounded text-sm hover:bg-green-800">
                      Approve
                    </button>
                    <button className="bg-red-900 text-red-300 px-3 py-1 rounded text-sm hover:bg-red-800">
                      Reject
                    </button>
                  </div>
                </div>
                
                <div className="p-4 bg-bg rounded border border-gray-600 opacity-75">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm text-green-400 font-medium">Approved</span>
                    <span className="text-xs text-text-secondary">5 min ago</span>
                  </div>
                  <p className="text-text-primary">
                    "Market analysis: This prediction has more twists than a pretzel factory! 🥨"
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'analytics':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-surface p-4 rounded-lg border border-gray-700">
                <h3 className="font-semibold text-text-primary mb-3">Response Types</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Quick Analysis</span>
                    <span className="text-text-primary">65%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Deep Dives</span>
                    <span className="text-text-primary">25%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">General Responses</span>
                    <span className="text-text-primary">10%</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-surface p-4 rounded-lg border border-gray-700">
                <h3 className="font-semibold text-text-primary mb-3">Popular Markets</h3>
                <div className="space-y-2">
                  {mockMarkets.map((market, index) => (
                    <div key={market.marketId} className="flex justify-between">
                      <span className="text-text-secondary text-sm truncate">{market.title.slice(0, 30)}...</span>
                      <span className="text-text-primary">{Math.floor(Math.random() * 20) + 5}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className={`bg-bg rounded-lg shadow-card ${className}`}>
      {/* Header */}
      <div className="border-b border-gray-700 p-4">
        <h2 className="text-xl font-bold text-text-primary">Admin Dashboard</h2>
        <p className="text-text-secondary">Manage your Polymarket Pundit bot</p>
      </div>
      
      {/* Tabs */}
      <div className="border-b border-gray-700">
        <nav className="flex space-x-1 p-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>
      
      {/* Content */}
      <div className="p-6">
        {renderTabContent()}
      </div>
    </div>
  );
};