import { motion, useScroll, useSpring } from 'motion/react';
import { BackgroundEffects } from './components/BackgroundEffects';
import { Hero } from './components/Hero';
import { Timeline } from './components/Timeline';
import { MessageSection } from './components/MessageSection';
import { Celebration } from './components/Celebration';
import { Music, Music2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
    }
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
      } else {
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  return (
    <main className="relative min-h-screen bg-navy-900 selection:bg-gold/30 selection:text-gold-light">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gold z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Audio Element (Soft Piano) */}
      <audio 
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
        loop 
      />

      {/* Music Toggle */}
      <button
        onClick={toggleMusic}
        className="fixed bottom-8 right-8 z-50 p-4 rounded-full glass-gold text-gold hover:scale-110 transition-transform shadow-2xl"
        title={isMuted ? "Play Music" : "Mute Music"}
      >
        {isMuted ? <Music2 className="w-6 h-6" /> : <Music className="w-6 h-6 animate-pulse" />}
      </button>

      {/* Background Layer */}
      <BackgroundEffects />

      {/* Content Sections */}
      <div className="relative z-10">
        <Hero />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ margin: "-100px" }}
        >
          <Timeline />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ margin: "-100px" }}
        >
          <MessageSection />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ margin: "-100px" }}
        >
          <Celebration />
        </motion.div>

        {/* Footer */}
        <footer className="py-12 text-center border-t border-white/5 bg-navy-900/50 backdrop-blur-sm">
          <p className="font-serif text-gold/50 text-sm tracking-widest uppercase">
            Made with love for the best Dad in the world
          </p>
          <p className="text-slate-600 text-xs mt-2">
            © 2026 • A Personal Tribute
          </p>
        </footer>
      </div>
    </main>
  );
}
