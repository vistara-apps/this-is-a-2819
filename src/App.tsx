import React, { useState } from 'react';
import { Bot, BarChart3, MessageSquare, Settings } from 'lucide-react';
import { ChatInterface } from './components/ChatInterface';
import { AdminDashboard } from './components/AdminDashboard';
import { MarketGrid } from './components/MarketGrid';

function App() {
  const [activeView, setActiveView] = useState<'chat' | 'markets' | 'admin'>('chat');

  const navigation = [
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'markets', label: 'Markets', icon: BarChart3 },
    { id: 'admin', label: 'Admin', icon: Settings }
  ];

  const renderContent = () => {
    switch (activeView) {
      case 'chat':
        return (
          <div className="h-full">
            <ChatInterface className="h-full" />
          </div>
        );
      case 'markets':
        return (
          <div className="h-full overflow-y-auto p-6">
            <MarketGrid />
          </div>
        );
      case 'admin':
        return (
          <div className="h-full overflow-y-auto p-6">
            <AdminDashboard />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      {/* Header */}
      <header className="bg-surface border-b border-gray-700 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text-primary">Polymarket Pundit</h1>
              <p className="text-sm text-text-secondary">Witty market insights & analysis</p>
            </div>
          </div>
          
          <nav className="flex space-x-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeView === item.id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="h-[calc(100vh-80px)] max-w-7xl mx-auto">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;