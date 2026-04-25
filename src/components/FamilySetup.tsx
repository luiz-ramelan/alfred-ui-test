import React from 'react';
import { motion } from 'motion/react';
import { Camera, UserPlus, Star, Trash2, X, Plus, Car, Dumbbell, Sparkles, ArrowRight, Heart } from 'lucide-react';

export default function FamilySetup() {
  return (
    <div className="py-8 pb-32 space-y-12">
      {/* Editorial Header */}
      <section className="space-y-4">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-2">Registry Management</span>
          <h1 className="font-serif text-5xl md:text-7xl text-on-surface tracking-tight leading-none italic font-light">
            Introduce me to the <span className="italic">household</span>.
          </h1>
        </div>
        <p className="text-on-surface-variant text-lg leading-relaxed max-w-sm italic font-serif">
          Alfred learns best when he knows who he's looking after. Document your family rhythms.
        </p>
      </section>

      {/* Family Members List */}
      <div className="space-y-8">
        {/* Person Card 1 */}
        <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 shadow-2xl flex flex-col gap-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="text-white/20 hover:text-red-500 transition-colors">
              <Trash2 size={18} />
            </button>
          </div>
          <div className="flex items-start gap-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-surface-container flex items-center justify-center overflow-hidden border border-white/5">
                <img 
                  alt="Marcus" 
                  className="w-full h-full object-cover filter grayscale opacity-80" 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop" 
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-lg ring-4 ring-[#111111]">
                <Star size={18} className="text-black fill-current" />
              </div>
            </div>
            <div className="flex-1 space-y-2">
              <h3 className="font-serif italic text-3xl font-light text-on-surface">Marcus</h3>
              <div className="flex items-center gap-2">
                <span className="text-[9px] px-3 py-1 bg-white/5 border border-white/10 rounded text-on-surface-variant tracking-[0.2em] uppercase font-bold">Principal Spouse</span>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="bg-black/40 rounded-2xl p-6 border border-white/5">
              <span className="text-[9px] text-primary uppercase tracking-[0.3em] font-bold mb-4 block">Fulfillment needs</span>
              <div className="flex flex-wrap gap-3">
                <Badge icon={<Car size={14} />} text="Logistical commute support" />
                <Badge icon={<Dumbbell size={14} />} text="Wellness reminders" />
              </div>
            </div>
          </div>
        </div>

        {/* Person Card 2 (Active Entry State) */}
        <div className="bg-[#181818] p-10 rounded-3xl border border-primary/20 relative space-y-10 shadow-[0_0_40px_rgba(197,162,103,0.05)]">
          <div className="flex items-center gap-8">
            <div className="w-24 h-24 rounded-3xl bg-white/5 border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-white/10 transition-colors group/photo">
              <Camera size={24} className="text-white/20 group-hover/photo:text-primary transition-colors" />
              <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-white/20 group-hover/photo:text-primary transition-colors">Capture</span>
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <label className="text-[9px] text-primary uppercase tracking-[0.4em] block mb-3 font-bold">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-black border-b border-white/10 rounded-none px-0 py-3 focus:border-primary focus:ring-0 text-on-surface text-xl font-serif italic placeholder:text-white/10 transition-all" 
                  placeholder="e.g. Sophia Aethelgard" 
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <RoleButton icon={<Sparkles size={20} />} label="Child" />
            <RoleButton icon={<UserPlus size={20} />} label="Parent" isActive />
            <RoleButton icon={<Heart size={20} />} label="Spouse" />
            <RoleButton icon={<Plus size={20} />} label="Helper" />
          </div>

          <div className="space-y-6">
            <label className="text-[9px] text-primary uppercase tracking-[0.4em] block font-bold">Rhythms & Routines</label>
            <div className="flex flex-wrap gap-3 mb-4">
              <Chip text="Archive medication" />
              <Chip text="Soccer logisticals" />
            </div>
            <div className="flex gap-4">
              <input 
                type="text" 
                className="flex-1 bg-black border border-white/5 rounded-full px-6 py-4 focus:border-primary/50 focus:ring-0 text-on-surface text-sm italic font-serif placeholder:text-white/10" 
                placeholder="Log a specific pulse..." 
              />
              <button className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center hover:bg-primary active:scale-95 transition-all shadow-xl">
                <Plus size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Add Member Button */}
        <button className="w-full py-12 border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center gap-3 text-white/20 hover:text-primary hover:border-primary/40 hover:bg-white/5 transition-all group">
          <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
            <UserPlus size={24} />
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.4em]">Register New Entity</span>
        </button>
      </div>

      {/* Proactive Suggestion Card */}
      <div className="mt-16 bg-[#111111] p-8 rounded-3xl border border-white/5 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors"></div>
        <div className="flex gap-6 relative z-10">
          <Sparkles className="text-primary shrink-0" size={24} fill="currentColor" />
          <div>
            <h4 className="font-bold text-white/80 text-xs uppercase tracking-[0.2em] mb-2">Archival insight active</h4>
            <p className="text-sm text-on-surface-variant leading-relaxed font-serif italic mb-6">
              I've detected 'soccer' in the registry pulse. Protocol suggests automated synchronization with the family schedule archive.
            </p>
            <button className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary flex items-center gap-3 hover:gap-5 transition-all">
              Initialize Sync
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Action */}
      <div className="mt-12 flex justify-end">
        <button className="px-12 py-5 bg-white text-black rounded-full font-bold text-xs uppercase tracking-[0.3em] shadow-2xl hover:bg-primary transition-all active:scale-95">
          Proceed to Home Setup
        </button>
      </div>
    </div>
  );
}

function Badge({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-lowest rounded-full text-sm text-on-surface-variant border border-outline-variant/10">
      {icon}
      {text}
    </span>
  );
}

function RoleButton({ icon, label, isActive = false }: { icon: React.ReactNode, label: string, isActive?: boolean }) {
  return (
    <button className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-colors ${
      isActive 
        ? 'bg-secondary-fixed/30 border border-secondary/20 shadow-sm' 
        : 'bg-surface-container-lowest hover:bg-secondary-fixed/20'
    }`}>
      <span className={isActive ? 'text-on-secondary-fixed font-bold' : 'text-secondary'}>{icon}</span>
      <span className={`text-[10px] font-bold uppercase tracking-tight ${isActive ? 'text-on-secondary-fixed' : 'text-on-surface-variant/60'}`}>{label}</span>
    </button>
  );
}

function Chip({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary-fixed text-on-secondary-fixed rounded-full text-xs font-bold uppercase tracking-tight">
      {text}
      <button><X size={14} /></button>
    </span>
  );
}
