/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';
import Layout from './components/Layout';
import Welcome from './components/Welcome';
import Dashboard from './components/Dashboard';
import FamilySetup from './components/FamilySetup';
import TaskDetail from './components/TaskDetail';
import Chat from './components/Chat';
import ConflictAlert from './components/ConflictAlert';

type AppView = 'welcome' | 'home' | 'chat' | 'family' | 'profile' | 'task-detail' | 'conflict';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('welcome');
  
  const handleGetStarted = () => {
    setCurrentView('home');
  };

  const renderView = () => {
    switch (currentView) {
      case 'welcome':
        return <Welcome onGetStarted={handleGetStarted} />;
      case 'home':
        return <Dashboard />;
      case 'chat':
        return <Chat />;
      case 'family':
        return <FamilySetup />;
      case 'task-detail':
        return <TaskDetail onBack={() => setCurrentView('home')} />;
      case 'conflict':
        return <ConflictAlert />;
      case 'profile':
        return (
          <div className="py-24 text-center items-center justify-center flex flex-col gap-12 h-full">
            <div className="relative">
              <div className="w-32 h-32 rounded-[2rem] overflow-hidden border border-white/10 mx-auto bg-surface-container rotate-3 group-hover:rotate-0 transition-transform">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop" 
                  alt="Profile" 
                  className="w-full h-full object-cover grayscale opacity-80"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg ring-8 ring-background">
                <Sparkles size={20} className="text-black" fill="currentColor" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex flex-col items-center">
                <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-2">Authenticated Archive</span>
                <h2 className="text-4xl font-serif italic text-on-surface font-light">Welcome back, Sir.</h2>
              </div>
              <p className="text-on-surface-variant max-w-xs mx-auto italic font-serif">Aethelgard v1.0 • Security Protocols Active</p>
            </div>
            <div className="grid grid-cols-1 gap-4 w-full max-w-xs">
              <ProfileButton 
                onClick={() => setCurrentView('conflict')}
                label="Simulate Conflict Protocol"
              />
              <ProfileButton 
                onClick={() => setCurrentView('task-detail')}
                label="Access Archive Detail"
              />
              <button 
                onClick={() => setCurrentView('welcome')}
                className="w-full py-5 border border-white/5 bg-white/5 rounded-full flex items-center justify-center gap-2 hover:bg-white/10 transition-colors font-bold uppercase tracking-[0.3em] text-[10px] text-white/40 hover:text-white"
              >
                Deactivate System
              </button>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  const showNav = currentView !== 'welcome';
  const activeTabMapping: Record<string, string> = {
    'home': 'home',
    'chat': 'chat',
    'family': 'family',
    'profile': 'profile',
    'task-detail': 'home',
    'conflict': 'home'
  };

  return (
    <Layout 
      children={<AnimatePresence mode="wait">{renderView()}</AnimatePresence>}
      activeTab={activeTabMapping[currentView] || 'home'}
      onTabChange={(tab) => setCurrentView(tab as AppView)}
      showNav={showNav}
    />
  );
}

function ProfileButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button 
      onClick={onClick}
      className="w-full py-5 bg-white text-black rounded-full flex items-center justify-center gap-2 hover:bg-primary transition-all duration-300 font-bold uppercase tracking-[0.3em] text-[10px] shadow-2xl active:scale-[0.98]"
    >
      {label}
    </button>
  );
}
