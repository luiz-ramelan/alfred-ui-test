import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Welcome({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <div className="h-full flex flex-col justify-between pt-12 pb-8">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-surface-container rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[30rem] h-[30rem] bg-primary/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center flex-grow text-center gap-12 pt-12">
        <div className="space-y-6">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-surface-container-high border border-white/10 shadow-2xl"
          >
            <div className="text-primary font-serif italic text-3xl font-bold">A</div>
          </motion.div>
          
          <div className="space-y-4">
            <h1 className="font-serif text-5xl md:text-7xl text-on-surface tracking-tight leading-tight italic">
              Alfred, at <br /> your service.
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-md mx-auto leading-relaxed opacity-60 italic font-serif">
              An archival approach to smart living. Curated, automated, and private.
            </p>
          </div>
        </div>

        <div className="w-full max-w-sm relative group">
          <div className="aspect-[4/5] rounded-x-3xl rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-surface-container">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent z-10"></div>
            <img 
              alt="Elegant lifestyle illustration" 
              className="w-full h-full object-cover filter grayscale opacity-70 group-hover:scale-105 transition-transform duration-1000" 
              src="https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=600&auto=format&fit=crop" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
          </div>
          <motion.div 
            animate={{ rotate: 6 }}
            className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary rounded-2xl flex items-center justify-center shadow-2xl ring-8 ring-background"
          >
            <Sparkles className="text-black" size={40} fill="currentColor" />
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-md mx-auto pt-16">
        <button 
          onClick={onGetStarted}
          className="group w-full bg-white text-black py-5 rounded-full font-bold text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-4 shadow-2xl hover:bg-primary transition-all duration-500 hover:scale-[1.02] transform"
        >
          <span>Initiate Protocol</span>
          <ArrowRight className="group-hover:translate-x-2 transition-transform" size={16} />
        </button>
        <div className="mt-8 flex justify-center items-center gap-4">
          <div className="h-px w-12 bg-white/10"></div>
          <span className="text-[10px] uppercase tracking-[0.4em] text-white/20 font-bold">Archives v1.0</span>
          <div className="h-px w-12 bg-white/10"></div>
        </div>
      </div>
    </div>
  );
}
