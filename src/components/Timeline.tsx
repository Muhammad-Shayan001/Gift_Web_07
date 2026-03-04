import { motion } from 'motion/react';
import { Heart, Star, Shield, BookOpen } from 'lucide-react';

const memories = [
  {
    icon: <Shield className="w-8 h-8 text-gold" />,
    title: "My Protector",
    description: "Thank you for always being the shield that protects our family. Your strength gives us courage.",
    image: "https://picsum.photos/seed/protection/400/300"
  },
  {
    icon: <BookOpen className="w-8 h-8 text-gold" />,
    title: "The Wise Teacher",
    description: "Every lesson you taught me, from riding a bike to navigating life's challenges, is a treasure.",
    image: "https://picsum.photos/seed/wisdom/400/300"
  },
  {
    icon: <Heart className="w-8 h-8 text-gold" />,
    title: "Pure Love",
    description: "Your quiet acts of love and sacrifice have shaped the person I am today. I am so proud to be your child.",
    image: "https://picsum.photos/seed/love/400/300"
  },
  {
    icon: <Star className="w-8 h-8 text-gold" />,
    title: "My Hero",
    description: "To the world, you are a man. To me, you are the world. Happy Birthday to my forever hero.",
    image: "https://picsum.photos/seed/hero/400/300"
  }
];

export const Timeline = () => {
  return (
    <section className="py-24 px-4 max-w-6xl mx-auto">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="font-serif text-4xl md:text-5xl text-center text-gold mb-16"
      >
        A Lifetime of Memories
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {memories.map((memory, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="glass p-6 rounded-2xl group cursor-default"
          >
            <div className="relative h-48 mb-6 overflow-hidden rounded-xl">
              <img
                src={memory.image}
                alt={memory.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-navy-900/20 group-hover:bg-transparent transition-colors" />
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-gold/10 rounded-lg">
                {memory.icon}
              </div>
              <h3 className="font-serif text-2xl text-gold-light">{memory.title}</h3>
            </div>
            <p className="text-slate-400 leading-relaxed">
              {memory.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
