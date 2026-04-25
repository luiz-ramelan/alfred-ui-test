import { motion } from 'motion/react';
import { MoreHorizontal, Heart, ShoppingBag, Sparkles, ChevronUp, Plus } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-12 py-8">
      {/* Hero Greeting Section */}
      <section className="space-y-4">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-2">Systems Active • Protocol 08</span>
          <h1 className="text-4xl md:text-6xl font-serif italic font-light tracking-tight text-on-surface">Good morning.</h1>
        </div>
        <p className="text-on-surface-variant text-lg max-w-sm italic font-serif">Awaiting your directives for the cycle ahead.</p>
      </section>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[15px]">
        {/* Work Section */}
        <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 shadow-2xl space-y-8">
          <div className="flex justify-between items-center">
            <h3 className="font-serif italic text-2xl font-light">Intelligence Feed</h3>
            <MoreHorizontal size={18} className="text-white/20" />
          </div>
          <div className="space-y-6">
            <EventItem title="Board Meeting" time="11:00 am • Conference Room A" isActive />
            <EventItem title="Project Review" time="3:30 pm • Virtual Session" />
          </div>
        </div>

        {/* Care Section */}
        <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 shadow-2xl space-y-8">
          <div className="flex justify-between items-center">
            <h3 className="font-serif italic text-2xl font-light">Wellbeing Protocol</h3>
            <Heart size={18} className="text-white/20" />
          </div>
          <div className="space-y-6">
            <EventItem title="Grandma's clinic" time="9:00 am • General Wellness" isSecondary />
            <EventItem title="Refill Prescription" time="Due by evening" isSecondaryDimmed />
          </div>
        </div>

        {/* Home Section */}
        <div className="md:col-span-2 bg-[#111111] p-8 rounded-3xl border border-white/5 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-6 flex-1">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary">
                <ShoppingBag size={22} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-xl font-serif italic font-light">Logistical Fulfillment</h3>
                <p className="text-sm text-on-surface-variant italic font-serif">Inventory delivery: 17:00 — 19:00</p>
              </div>
            </div>
          </div>
          <button className="bg-white text-black px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-primary transition-all">
            Access manifest
          </button>
        </div>

        {/* Proactive AI Insight */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-2 bg-primary/5 border border-primary/20 p-8 rounded-3xl flex items-center gap-6 relative overflow-hidden"
        >
          <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
          <Sparkles className="text-primary shrink-0" size={24} fill="currentColor" />
          <p className="text-sm text-on-surface tracking-wide leading-relaxed relative z-10">
            <span className="text-primary font-bold uppercase text-[9px] tracking-[0.2em] block mb-1">Recommendation active</span>
            Logistical friction detected on primary route. Protocol suggests departing 15 minutes earlier than scheduled.
          </p>
        </motion.div>
      </div>

      {/* Floating Input Simulation */}
      <div className="fixed bottom-32 left-0 w-full px-6 flex justify-center z-40">
        <div className="w-full max-w-xl bg-[#1A1A1A]/90 backdrop-blur-2xl p-2 rounded-full shadow-2xl flex items-center gap-3 border border-white/10 ring-4 ring-black/40">
          <button className="ml-2 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white transition-colors">
            <Plus size={20} />
          </button>
          <div className="flex-1 px-2">
            <input 
              type="text" 
              className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-white/20 py-2 font-serif italic text-lg" 
              placeholder="Query the Archive..." 
            />
          </div>
          <button className="w-10 h-10 rounded-full bg-primary text-black flex items-center justify-center active:scale-90 duration-200">
            <ChevronUp size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

function EventItem({ title, time, isActive = false, isSecondary = false, isSecondaryDimmed = false }: { title: string, time: string, isActive?: boolean, isSecondary?: boolean, isSecondaryDimmed?: boolean }) {
  let dotColor = "bg-white/10";
  let textColor = "text-white/80";
  let bgColor = "hover:bg-white/5";

  if (isActive) {
    dotColor = "bg-primary shadow-[0_0_8px_rgba(197,162,103,0.6)]";
    textColor = "text-on-surface";
    bgColor = "bg-primary/5 border border-primary/10";
  }
  
  if (isSecondary) {
    dotColor = "bg-[#C5A267]/40";
  }

  return (
    <div className={`group flex items-center gap-6 p-5 rounded-2xl transition-all duration-300 ${bgColor}`}>
      <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColor}`}></div>
      <div className="flex-1">
        <h3 className={`text-lg font-serif italic font-light ${textColor}`}>{title}</h3>
        <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold mt-1">{time}</p>
      </div>
      <ChevronUp size={16} className="text-white/10 group-hover:text-primary transition-colors rotate-90" />
    </div>
  );
}
