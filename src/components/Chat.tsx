import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Plus, Mic, Calendar, UserCheck, MessageSquare } from 'lucide-react';

export default function Chat() {
  return (
    <div className="h-full flex flex-col pt-12 pb-48">
      {/* Date Stamp */}
      <div className="flex justify-center mb-10">
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/20">Protocol cycle • 08.24.26</span>
      </div>

      {/* Chat History */}
      <div className="flex-grow space-y-10 overflow-y-auto no-scrollbar pb-8 px-2">
        {/* User Message */}
        <div className="flex justify-end">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-[85%] bg-white text-black px-8 py-5 rounded-t-[2rem] rounded-bl-[2rem] shadow-2xl"
          >
            <p className="text-[16px] leading-relaxed font-serif italic">Reschedule my 2pm physical therapy to tomorrow morning.</p>
          </motion.div>
        </div>

        {/* Alfred Response */}
        <div className="flex justify-start">
          <div className="max-w-[95%] space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#111111] border border-white/5 px-8 py-5 rounded-t-[2rem] rounded-br-[2rem] shadow-xl"
            >
              <p className="text-[16px] leading-relaxed text-on-surface font-serif italic text-white/80">
                Rescheduling protocol successful. Physiotherapy at Mt Elizabeth is now slated for Friday at 09:00. Maria has been notified of the escorts.
              </p>
            </motion.div>

            {/* Confirmation Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#181818] p-10 rounded-[2.5rem] shadow-2xl border border-primary/20 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
              
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-primary block mb-2">Registry update confirmed</span>
                  <h3 className="font-serif text-3xl font-light italic text-on-surface">Physiotherapy Archive</h3>
                </div>
                <div className="bg-primary/10 border border-primary/20 text-primary p-3 rounded-2xl">
                  <Calendar size={24} />
                </div>
              </div>

              <div className="space-y-6 relative z-10">
                <DetailRow icon={<Calendar size={20} />} label="Timestamp" value="Friday, Oct 27 • 09:00 AM" />
                <DetailRow icon={<MessageSquare size={20} />} label="Facility" value="Mount Elizabeth Hospital" />
                <DetailRow icon={<UserCheck size={20} />} label="Assigned Escort" value="Maria (Primary Archive Support)" />
              </div>

              <div className="mt-10 pt-8 border-t border-white/5 flex gap-4 relative z-10">
                <button className="flex-1 bg-white text-black py-4 rounded-full font-bold text-[11px] uppercase tracking-[0.2em] active:scale-95 transition-all shadow-xl hover:bg-primary">
                  Commit to Archive
                </button>
                <button className="px-6 border border-white/10 text-white/40 rounded-full active:scale-95 transition-all flex items-center justify-center hover:text-white hover:bg-white/5">
                  <Plus size={20} />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Command Center */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full max-w-xl px-6 z-40">
        <div className="bg-[#1A1A1A]/90 backdrop-blur-3xl rounded-full p-2 flex items-center gap-2 shadow-2xl border border-white/10 ring-4 ring-black/40">
          <button className="w-12 h-12 flex items-center justify-center text-white/20 hover:text-primary transition-colors">
            <Plus size={24} />
          </button>
          <input 
            className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-white/10 px-2 font-serif italic text-xl" 
            placeholder="Document a request..." 
            type="text"
          />
          <button className="w-12 h-12 flex items-center justify-center bg-primary text-black rounded-full shadow-2xl active:scale-90 transition-transform">
            <Mic size={24} fill="currentColor" />
          </button>
        </div>

        {/* Proactive Chips */}
        <div className="flex justify-center gap-3 mt-6 overflow-x-auto no-scrollbar pb-2">
          <Chip text="Confirm manifest" primary />
          <Chip text="Examine queue" />
          <Chip text="Notify support" />
        </div>
      </div>
    </div>
  );
}

function DetailRow({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="flex items-center gap-6">
      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-[10px] uppercase font-bold text-white/20 tracking-[0.2em] mb-1">{label}</p>
        <p className="font-serif italic text-on-surface text-lg">{value}</p>
      </div>
    </div>
  );
}

function Chip({ text, primary = false }: { text: string, primary?: boolean }) {
  return (
    <button className={`whitespace-nowrap px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] shadow-2xl transition-all active:scale-95 ${
      primary 
        ? 'bg-primary text-black hover:opacity-90' 
        : 'bg-white/5 border border-white/10 text-white/40 hover:text-white'
    }`}>
      {text}
    </button>
  );
}
