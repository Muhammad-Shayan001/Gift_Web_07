import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export const BackgroundEffects = () => {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; duration: number }[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 20 + 10,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-radial-[at_50%_50%] from-navy-800/50 via-navy-900 to-navy-900" />
      
      {/* Floating Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-gold/20 blur-[1px]"
          initial={{ x: `${p.x}%`, y: `${p.y}%`, opacity: 0 }}
          animate={{
            y: [`${p.y}%`, `${p.y - 20}%`, `${p.y}%`],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            width: p.size,
            height: p.size,
          }}
        />
      ))}

      {/* Glow Streaks */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-linear-to-b from-transparent via-gold/10 to-transparent blur-sm" />
      <div className="absolute top-0 right-1/3 w-px h-full bg-linear-to-b from-transparent via-gold/5 to-transparent blur-sm" />
    </div>
  );
};
