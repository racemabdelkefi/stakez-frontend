import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

const WORDS = ['Dry-Aged', 'Flame-Grilled', 'Locally Sourced', 'Hand-Cut', 'Open Fire', "Butcher's Cut"];

export function Marquee() {
  const items = [...WORDS, ...WORDS];
  return (
    <div className="overflow-hidden border-y border-gold-600/25 bg-char-900 py-5">
      <motion.div
        className="flex shrink-0 items-center gap-10 whitespace-nowrap pr-10"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 24, ease: 'linear', repeat: Infinity }}
      >
        {items.map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl italic text-cream-100/85">
            {w}
            <Flame size={18} className="text-steak-500" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
