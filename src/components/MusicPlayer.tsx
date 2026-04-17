import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';
import { TRACKS } from '../constants.ts';
import { motion, AnimatePresence } from 'motion/react';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log('Autoplay blocked:', e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentTrack.url;
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Autoplay blocked:', e));
      }
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(isNaN(p) ? 0 : p);
    };

    const handleEnded = () => {
      skipForward();
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex]);

  return (
    <div className="w-full max-w-md bg-zinc-900/40 backdrop-blur-xl p-6 rounded-3xl border border-white/5 shadow-2xl">
      <div className="flex items-center gap-6 mb-8">
        <motion.div 
          key={currentTrack.id}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-32 h-32 flex-shrink-0"
        >
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title}
            className="w-full h-full object-cover rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.5)] border border-white/10"
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
             <div className="absolute inset-x-0 bottom-2 flex justify-center items-end gap-[2px] h-8 px-4">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: ['20%', '100%', '30%', '80%', '20%'] }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 0.5 + Math.random(), 
                      ease: "easeInOut" 
                    }}
                    className="w-1 bg-cyan-400 rounded-full"
                  />
                ))}
             </div>
          )}
        </motion.div>

        <div className="flex-1 overflow-hidden">
          <motion.h3 
            key={currentTrack.title}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-white font-bold text-xl truncate tracking-tight"
          >
            {currentTrack.title}
          </motion.h3>
          <motion.p 
            key={currentTrack.artist}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-white/40 text-sm font-medium"
          >
            {currentTrack.artist}
          </motion.p>
          <div className="mt-4 flex items-center gap-2 text-cyan-400/60 text-xs font-mono uppercase tracking-widest">
            <Music size={12} />
            AI Mastered Audio
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="relative h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            className="absolute h-full bg-gradient-to-r from-cyan-500 to-magenta-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
             <Volume2 size={18} className="text-white/20" />
             <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="w-2/3 h-full bg-white/20" />
             </div>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={skipBackward}
              className="text-white/40 hover:text-white transition-colors p-2"
            >
              <SkipBack size={24} fill="currentColor" />
            </button>
            <button 
              onClick={togglePlay}
              className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_10px_30px_rgba(255,255,255,0.2)]"
            >
              {isPlaying ? <Pause size={28} fill="black" /> : <Play size={28} fill="black" className="ml-1" />}
            </button>
            <button 
              onClick={skipForward}
              className="text-white/40 hover:text-white transition-colors p-2"
            >
              <SkipForward size={24} fill="currentColor" />
            </button>
          </div>

          <div className="w-[100px] text-right text-[10px] font-mono text-white/20 uppercase tracking-tighter">
            Sample Rate 48kHz
          </div>
        </div>
      </div>

      <audio ref={audioRef} preload="auto" />
    </div>
  );
}
