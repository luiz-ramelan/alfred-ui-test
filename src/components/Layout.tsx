import { motion } from 'motion/react';
import { Home, MessageSquare, Users, User, Bell } from 'lucide-react';
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
  showNav?: boolean;
}

export default function Layout({ children, activeTab, onTabChange, showNav = true }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Top App Bar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 h-20 bg-background/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-serif italic font-bold text-on-primary ring-4 ring-primary/20">
            A
          </div>
          <div className="flex flex-col">
            <span className="font-serif italic text-on-surface text-xl leading-none">Alfred</span>
            <span className="font-sans text-[8px] uppercase tracking-[0.4em] text-on-surface-variant font-bold mt-1">Private AI Support</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
            <span className="text-[9px] text-on-surface-variant font-mono tracking-widest uppercase">Active</span>
          </div>
          <button className="text-on-surface-variant p-2 hover:text-primary transition-colors active:scale-95 duration-200">
            <Bell size={20} />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow pt-20 pb-32 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto px-6 h-full"
        >
          {children}
        </motion.div>
      </main>

      {/* Bottom Navigation Bar */}
      {showNav && (
        <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-background/90 backdrop-blur-3xl border-t border-white/5 shadow-2xl">
          <NavItem 
            icon={<Home size={22} />} 
            label="Home" 
            isActive={activeTab === 'home'} 
            onClick={() => onTabChange('home')} 
          />
          <NavItem 
            icon={<MessageSquare size={22} />} 
            label="Chat" 
            isActive={activeTab === 'chat'} 
            onClick={() => onTabChange('chat')} 
          />
          <NavItem 
            icon={<Users size={22} />} 
            label="Family" 
            isActive={activeTab === 'family'} 
            onClick={() => onTabChange('family')} 
          />
          <NavItem 
            icon={<User size={22} />} 
            label="Profile" 
            isActive={activeTab === 'profile'} 
            onClick={() => onTabChange('profile')} 
          />
        </nav>
      )}
    </div>
  );
}

function NavItem({ icon, label, isActive, onClick }: { icon: React.ReactNode; label: string; isActive: boolean; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center transition-all duration-300 ease-out active:scale-90 px-5 py-2 rounded-xl relative ${
        isActive 
          ? 'text-primary' 
          : 'text-on-surface-variant/40 hover:text-on-surface-variant'
      }`}
    >
      {isActive && (
        <motion.div 
          layoutId="nav-bg"
          className="absolute inset-0 bg-white/5 border border-white/10 rounded-xl"
        />
      )}
      <div className="relative z-10">{icon}</div>
      <span className="text-[9px] uppercase tracking-[0.25em] font-bold mt-1.5 font-sans relative z-10">{label}</span>
    </button>
  );
}
