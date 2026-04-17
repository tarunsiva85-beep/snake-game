/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SnakeGame from './components/SnakeGame.tsx';
import MusicPlayer from './components/MusicPlayer.tsx';
import { motion } from 'motion/react';
import { Terminal, Cpu, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-500/30 font-sans overflow-hidden relative">
      {/* Immersive Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-magenta-900/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.03)_0%,transparent_70%)]" />
      </div>

      {/* Navigation / Header */}
      <header className="relative z-10 p-6 flex justify-between items-center border-b border-white/5 bg-black/20 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.5)]">
            <Zap size={24} className="text-black" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter uppercase italic">Neon <span className="text-cyan-400">Snake</span></h1>
            <p className="text-[10px] font-mono text-white/30 uppercase tracking-[0.3em] leading-none">Rhythmic Engine v1.0.4</p>
          </div>
        </div>

        <div className="hidden md:flex gap-8 text-[11px] font-mono text-white/40 uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <Cpu size={14} className="text-cyan-500" />
            Core Status: Optimal
          </div>
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-magenta-500" />
            Neural Link: Active
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto p-4 lg:p-12 min-h-[calc(100vh-80px)] flex flex-col items-center justify-center gap-12">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full flex flex-col lg:flex-row items-center justify-center gap-12"
        >
          {/* Game Window (Center) */}
          <div className="flex-1 flex justify-center order-1 lg:order-2">
            <SnakeGame />
          </div>

          {/* Player controls / Info (Left on Desktop) */}
          <div className="lg:w-96 flex flex-col gap-8 order-2 lg:order-1">
             <motion.div 
               initial={{ x: -20, opacity: 0 }}
               animate={{ x: 0, opacity: 1 }}
               transition={{ delay: 0.2 }}
               className="bg-zinc-900/30 p-8 rounded-3xl border border-white/5 space-y-4"
             >
                <h2 className="text-2xl font-bold tracking-tight text-white/90">The Concept</h2>
                <p className="text-sm text-white/40 leading-relaxed font-medium">
                  Experience the fusion of classic arcade mechanics with high-fidelity neural beats. 
                  Navigate the grid, collect data fragments, and survive the rhythmic digital void.
                </p>
                <div className="pt-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-[10px] font-bold uppercase tracking-widest border border-cyan-500/20">Synthwave</span>
                  <span className="px-3 py-1 bg-magenta-500/10 text-magenta-400 rounded-full text-[10px] font-bold uppercase tracking-widest border border-magenta-500/20">Arcade</span>
                  <span className="px-3 py-1 bg-zinc-800 text-white/50 rounded-full text-[10px] font-bold uppercase tracking-widest">Experimental</span>
                </div>
             </motion.div>
             <MusicPlayer />
          </div>

          {/* Social / High Scores (Right on Desktop - placeholder/visual flair) */}
          <div className="hidden xl:flex flex-col gap-6 lg:w-64 order-3">
             <div className="bg-zinc-900/20 rounded-2xl p-6 border border-white/5">
                <h4 className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-4">World Records</h4>
                <div className="space-y-4">
                  {[
                    { name: 'X_CYBER', score: '9840' },
                    { name: 'NEON_RUN', score: '8210' },
                    { name: 'ALGO_BEAT', score: '7500' }
                  ].map((entry, i) => (
                    <div key={i} className="flex justify-between items-center text-xs">
                      <span className="text-white/60 font-mono italic">0{i+1}. {entry.name}</span>
                      <span className="text-cyan-400 font-bold tracking-widest">{entry.score}</span>
                    </div>
                  ))}
                </div>
             </div>
             
             <div className="flex-1 rounded-2xl border border-white/5 p-6 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.02)_10px,rgba(255,255,255,0.02)_11px)]">
                <p className="text-[10px] font-mono text-white/20 uppercase tracking-[0.4em] [writing-mode:vertical-rl] h-full rotate-180 text-center">
                  Digital Artifact Interface System
                </p>
             </div>
          </div>
        </motion.div>

        {/* Footer info */}
        <div className="mt-8 text-center space-y-2">
           <p className="text-[10px] font-mono text-white/20 uppercase tracking-widest">Created by AI Oracle • Powered by Neural Logic</p>
           <div className="flex justify-center gap-4 text-white/10">
              <span className="text-[8px] border border-white/10 px-1 rounded">SSL ENCRYPTED</span>
              <span className="text-[8px] border border-white/10 px-1 rounded">LOW LATENCY</span>
           </div>
        </div>
      </main>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .bg-magenta-500 { background-color: #ff00ff; }
        .text-magenta-500 { color: #ff00ff; }
        .text-magenta-400 { color: #ff66ff; }
        .from-magenta-500 { --tw-gradient-from: #ff00ff; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to); }
        .to-magenta-500 { --tw-gradient-to: #ff00ff; }
      `}</style>
    </div>
  );
}
