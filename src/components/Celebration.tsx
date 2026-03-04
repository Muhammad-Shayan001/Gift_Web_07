import { motion } from 'motion/react';
import { useState } from 'react';
import confetti from 'canvas-confetti';

export const Celebration = () => {
  const [wished, setWished] = useState(false);

  const handleWish = () => {
    setWished(true);
    
    // Fireworks effect
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <section className="py-24 px-4 text-center relative overflow-hidden">
      <div className="max-w-4xl mx-auto z-10 relative">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          className="mb-12 inline-block"
        >
          {/* Animated Cake */}
          <div className="relative w-48 h-48 mx-auto">
            {/* Candles */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-2 h-10 bg-gold-light rounded-full relative">
                  {!wished && (
                    <motion.div
                      animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: [0.8, 1, 0.8],
                        y: [0, -2, 0]
                      }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-6 bg-orange-400 rounded-full blur-[2px]"
                    />
                  )}
                </div>
              ))}
            </div>
            {/* Cake Base */}
            <div className="w-48 h-32 bg-navy-800 border-2 border-gold/30 rounded-t-3xl mt-10 relative overflow-hidden">
              <div className="absolute top-4 left-0 w-full h-4 bg-gold/10" />
              <div className="absolute top-12 left-0 w-full h-4 bg-gold/10" />
              <div className="absolute top-20 left-0 w-full h-4 bg-gold/10" />
            </div>
          </div>
        </motion.div>

        <h2 className="font-serif text-4xl md:text-5xl text-gold mb-8">
          {wished ? "Wishes are coming true!" : "Time to Celebrate"}
        </h2>

        {!wished ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleWish}
            className="px-12 py-4 bg-gold text-navy-900 font-bold rounded-full text-xl shadow-xl hover:bg-gold-light transition-colors"
          >
            Make a Wish 🎉
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <p className="font-serif text-3xl text-gold-light italic">
              "Thank you for being my hero, Dad ❤️"
            </p>
            <div className="flex justify-center gap-4">
              <div className="w-2 h-2 bg-gold rounded-full animate-ping" />
              <div className="w-2 h-2 bg-gold rounded-full animate-ping delay-100" />
              <div className="w-2 h-2 bg-gold rounded-full animate-ping delay-200" />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
