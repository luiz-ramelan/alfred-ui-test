import { motion } from 'motion/react';
import { AlertTriangle, Lightbulb, MapPin, History, Car, ArrowLeft, MoreVertical, Edit2, Share2, ClipboardCheck, MessageCircle, Sparkles } from 'lucide-react';

export default function TaskDetail({ onBack }: { onBack: () => void }) {
  return (
    <div className="py-8 space-y-12 pb-32">
      {/* Editorial Header */}
      <section className="space-y-6">
        <button onClick={onBack} className="text-white/20 hover:text-primary transition-colors p-2 -ml-2">
          <ArrowLeft size={24} />
        </button>
        <div className="space-y-4">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-[9px] font-bold tracking-[0.3em] uppercase">
            <ClipboardCheck size={14} fill="currentColor" />
            Verification: Confirmed
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl md:text-6xl font-light tracking-tight text-on-surface font-serif italic">Dad's physiotherapy</h1>
            <p className="text-on-surface-variant font-serif italic text-xl">Cycle 08 • Mt Elizabeth Hospital Archive</p>
          </div>
        </div>
      </section>

      {/* Alfred Intelligence Insight */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#111111] rounded-3xl p-8 shadow-2xl border border-white/5 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-1 h-full bg-primary/40"></div>
        <div className="flex gap-6 items-start relative z-10">
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary shrink-0">
            <Sparkles size={20} fill="currentColor" />
          </div>
          <div>
            <span className="block text-[9px] uppercase tracking-[0.4em] font-bold text-primary mb-2">Internal Optimization</span>
            <p className="text-on-surface leading-relaxed font-serif italic text-lg text-white/70">Relocation protocol active. Unified with practitioner availability. Logistics: +25m transit window.</p>
          </div>
        </div>
      </motion.div>

      {/* Appointment Details */}
      <div className="grid grid-cols-1 gap-8">
        {/* Location Map View */}
        <div className="group relative aspect-video rounded-3xl overflow-hidden bg-surface-container shadow-2xl border border-white/5">
          <img 
            className="w-full h-full object-cover filter grayscale contrast-125 opacity-40 group-hover:scale-105 transition-transform duration-1000" 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=800&auto=format&fit=crop" 
            alt="City Map" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
          <div className="absolute bottom-8 left-8 flex items-center gap-3 text-white">
            <div className="w-10 h-10 rounded-full bg-background/40 backdrop-blur-md border border-white/10 flex items-center justify-center">
              <MapPin size={18} className="text-primary" />
            </div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-white/80">3 Mount Elizabeth, Orchard</span>
          </div>
        </div>

        {/* Involved Entities */}
        <div className="bg-[#111111] rounded-3xl p-8 border border-white/5 space-y-6">
          <h3 className="text-[9px] uppercase tracking-[0.4em] font-bold text-white/20">Registry Entities</h3>
          <div className="flex flex-col gap-6">
            <MemberItem 
              name="Dad" 
              role="Subject A" 
              image="https://images.unsplash.com/photo-1544168190-79c17527004f?q=80&w=100&auto=format&fit=crop" 
            />
            <MemberItem 
              name="Helper (Maria)" 
              role="Designated Escort" 
              image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&auto=format&fit=crop" 
            />
          </div>
        </div>

        {/* Linked Protocols */}
        <div className="bg-[#111111] rounded-3xl p-8 border border-white/5 space-y-6 shadow-2xl">
          <h3 className="text-[9px] uppercase tracking-[0.4em] font-bold text-white/20">Linked Protocols</h3>
          <div className="flex items-start gap-6 p-6 rounded-2xl bg-black/40 border border-white/5 relative group">
            <div className="p-3 bg-white/5 rounded-full border border-white/10 group-hover:text-primary transition-colors">
              <ClipboardCheck size={20} />
            </div>
            <div className="flex-1">
              <p className="text-on-surface font-serif italic text-lg leading-tight">Sync verification: Medical archives</p>
              <p className="text-[10px] text-white/20 mt-2 uppercase tracking-widest font-bold">Auto-trigger: T-120 minutes</p>
            </div>
            <button className="text-white/20 hover:text-white transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>

        {/* Tactical Insights */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 space-y-4">
            <Car size={24} className="text-primary opacity-50" />
            <div>
              <h4 className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/20 mb-1">Transit Window</h4>
              <p className="text-xl font-mono tracking-tighter text-on-surface">25.0 Mins</p>
            </div>
          </div>
          <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 space-y-4">
            <History size={24} className="text-primary opacity-50" />
            <div>
              <h4 className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/20 mb-1">Cycle Pulse</h4>
              <p className="text-xl font-serif italic text-on-surface">Weekly</p>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Actions */}
      <div className="flex gap-4 pt-6">
        <button className="flex-1 h-16 bg-white text-black rounded-full font-bold text-xs uppercase tracking-[0.3em] active:scale-95 transition-all shadow-2xl hover:bg-primary">
          Modify Archive
        </button>
        <button className="w-16 h-16 bg-[#1A1A1A] text-white border border-white/10 rounded-full active:scale-95 transition-all flex items-center justify-center shadow-2xl hover:bg-white/5">
          <Share2 size={22} />
        </button>
      </div>
    </div>
  );
}

function MemberItem({ name, role, image }: { name: string, role: string, image: string }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <img className="w-10 h-10 rounded-full object-cover border border-outline-variant/10" src={image} alt={name} />
        <div>
          <p className="text-on-surface font-semibold">{name}</p>
          <p className="text-xs text-on-surface-variant">{role}</p>
        </div>
      </div>
      <button className="text-primary p-2 hover:bg-primary/5 rounded-full transition-colors active:scale-95">
        <MessageCircle size={20} />
      </button>
    </div>
  );
}
