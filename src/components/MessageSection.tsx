import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Mail, Heart } from 'lucide-react';

export const MessageSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-24 px-4 flex flex-col items-center justify-center bg-forest/20">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center mb-12"
      >
        <h2 className="font-serif text-4xl text-gold mb-4">A Heartfelt Message</h2>
        <p className="text-slate-400">Click the envelope to read a special message from my heart.</p>
      </motion.div>

      <div className="relative w-full max-w-md aspect-video flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="envelope"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.2, opacity: 0, rotateY: 90 }}
              whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
              onClick={() => setIsOpen(true)}
              className="glass-gold w-64 h-48 rounded-lg cursor-pointer flex items-center justify-center shadow-2xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-linear-to-br from-gold/10 to-transparent" />
              <Mail className="w-16 h-16 text-gold" />
              <div className="absolute bottom-4 right-4">
                <Heart className="w-6 h-6 text-gold fill-gold animate-pulse" />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="message"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="glass p-8 md:p-12 rounded-2xl max-w-2xl w-full shadow-2xl border-gold/30"
            >
              <div className="font-script text-3xl md:text-4xl text-gold-light mb-6 text-center">
                Dear Dad,
              </div>
              <div className="font-sans text-lg text-slate-300 leading-relaxed space-y-4 italic">
                <p>
                  On this special day, I want to take a moment to thank you for everything. 
                  You've been my rock, my guide, and my biggest inspiration.
                </p>
                <p>
                  Your resilience in the face of hardship and your unwavering kindness 
                  have taught me more than any book ever could. You are the definition of a true gentleman.
                </p>
                <p>
                  I hope your day is as wonderful as the life you've provided for us. 
                  May this year bring you as much joy as you bring to everyone around you.
                </p>
              </div>
              <div className="mt-8 text-right font-script text-2xl text-gold">
                With all my love and respect,<br />
                Your Child
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="mt-8 text-xs uppercase tracking-widest text-gold/50 hover:text-gold transition-colors block mx-auto"
              >
                Close Message
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
