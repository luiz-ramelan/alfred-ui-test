import { motion } from 'motion/react';
import { AlertTriangle, Lightbulb, Car, History, Clock } from 'lucide-react';

export default function ConflictAlert() {
  return (
    <div className="py-8 space-y-12 pb-32">
      <section className="mb-4">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-2">Priority Conflict • Protocol 99</span>
          <h1 className="text-4xl md:text-6xl font-serif italic font-light tracking-tight text-on-surface">Scheduling friction detected.</h1>
        </div>
      </section>

      <div className="space-y-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#111111] rounded-[2.5rem] p-10 relative overflow-hidden border border-white/5 shadow-2xl"
        >
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px]"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-6 mb-10">
              <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center">
                <AlertTriangle className="text-primary" size={28} />
              </div>
              <div>
                <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary mb-1">Archival Overlap</h2>
                <p className="text-2xl font-serif italic text-white/90">Temporal Conflict Detected</p>
              </div>
            </div>

            <p className="text-xl leading-relaxed text-on-surface font-serif italic text-white/70 mb-10">
              Your <span className="font-bold text-primary">board meeting</span> at 11:00 clashes with <span className="font-bold text-primary">Grandma's clinic appointment</span>. Rescheduling protocol suggested.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="bg-black/40 backdrop-blur-md p-6 rounded-3xl border border-white/5">
                <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-white/20">Slot A • 11:00 — 12:30</span>
                <h3 className="text-xl font-serif italic font-light text-on-surface mt-2">Board Meeting</h3>
                <p className="text-[10px] uppercase tracking-widest text-white/20 mt-1">Executive Archive A</p>
              </div>
              <div className="bg-black/40 backdrop-blur-md p-6 rounded-3xl border border-white/5 ring-1 ring-primary/20">
                <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-primary">Slot B • 11:15 — 12:15</span>
                <h3 className="text-xl font-serif italic font-light text-on-surface mt-2">Clinic Appointment</h3>
                <p className="text-[10px] uppercase tracking-widest text-white/20 mt-1">St. Jude Medical</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-white text-black font-bold py-5 rounded-full text-xs uppercase tracking-[0.3em] shadow-2xl hover:bg-primary transition-all active:scale-[0.98]">
                Resolve Protocol
              </button>
              <button className="flex-1 border border-white/10 text-white/40 font-bold py-5 rounded-full text-xs uppercase tracking-[0.3em] hover:bg-white/5 transition-all active:scale-[0.98]">
                Defer Decision
              </button>
            </div>
          </div>
        </motion.div>

        {/* Suggestion Card */}
        <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 flex flex-col md:flex-row items-start md:items-center gap-6 shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl"></div>
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary shrink-0 group-hover:scale-110 transition-transform">
            <Lightbulb size={24} fill="currentColor" />
          </div>
          <div>
            <h4 className="text-[9px] uppercase tracking-[0.3em] font-bold text-primary mb-2">Archival Recommendation</h4>
            <p className="text-sm text-on-surface-variant leading-relaxed font-serif italic text-white/60">
              Dr. Aris's availability archive shows an opening at 14:30 tomorrow. This aligns with your transit protocol after the board session.
            </p>
          </div>
        </div>

        {/* Secondary Insights */}
        <div className="grid grid-cols-2 gap-8">
          <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 space-y-4">
            <Car size={24} className="text-primary opacity-50" />
            <div>
              <h4 className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/20 mb-1">Transit Pulse</h4>
              <p className="text-xl font-mono tracking-tighter text-on-surface">22.0 Min</p>
            </div>
          </div>
          <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 space-y-4">
            <History size={24} className="text-primary opacity-50" />
            <div>
              <h4 className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/20 mb-1">Cycle Pulse</h4>
              <p className="text-xl font-serif italic text-on-surface">Monthly</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
