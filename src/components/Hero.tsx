import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export const Hero = () => {
  const [text, setText] = useState('');
  const fullText = "To the strongest, wisest, and most loving man in my life...";
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="z-10"
      >
        <h1 className="font-serif text-6xl md:text-8xl font-bold text-gold mb-6 tracking-tight text-glow">
          Happy Birthday, Dad ❤️
        </h1>
        <p className="font-sans text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto h-8">
          {text}
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="inline-block w-1 h-6 bg-gold ml-1 align-middle"
          />
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-widest text-gold/50">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-px h-12 bg-linear-to-b from-gold/50 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
};
