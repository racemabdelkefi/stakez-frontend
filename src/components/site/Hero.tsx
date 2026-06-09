import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ChevronDown, Star, Flame } from 'lucide-react';
import { Button } from '../ui/Button';
import { FloatingGarnish } from '../motion/FloatingGarnish';
import { ASSET, CUTOUT } from '../../lib/constants';
import { useAuth } from '../../context/AuthContext';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  const { user } = useAuth();
  const orderTo = user ? '/portal' : '/register';
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '90%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen min-h-[680px] w-full overflow-hidden">
      {/* Parallax background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10 scale-110">
        <img src={ASSET.hero} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-char-950/92 via-char-950/55 to-char-950/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-char-950 via-transparent to-char-950/50" />
      </motion.div>

      {/* Floating garnish (parallax + idle float) */}
      <FloatingGarnish src={CUTOUT.rosemary} className="left-[6%] top-[24%]" size={120} rotate={-18} drift={220} />
      <FloatingGarnish src={CUTOUT.peppercorns} className="right-[14%] top-[16%]" size={84} drift={300} opacity={0.8} />
      <FloatingGarnish src={CUTOUT.salt} className="bottom-[22%] right-[22%]" size={150} drift={170} opacity={0.65} blur />
      <FloatingGarnish src={CUTOUT.chili} className="bottom-[14%] left-[15%]" size={76} rotate={12} drift={250} />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-5"
      >
        <div className="max-w-2xl">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-char-950/40 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-300 backdrop-blur"
          >
            <Star size={12} className="fill-gold-400 text-gold-400" /> Britain's #1 Steakhouse · Est. 2014
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="font-display text-[3.25rem] font-bold leading-[0.95] text-cream-50 sm:text-7xl"
          >
            Flame-grilled
            <br />
            <span className="text-gradient-gold italic">to perfection.</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-lg text-lg leading-relaxed text-cream-100/85"
          >
            28-day dry-aged cuts, seared over open fire and served with soul. From Manchester to
            Leeds — taste the char, feel the craft.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button to={orderTo} variant="primary" size="lg">
              <Flame size={18} /> {user ? 'Order Now' : 'Order Online'}
            </Button>
            <Button href="#menu" variant="outline" size="lg" className="text-cream-50">
              Explore the Menu
            </Button>
          </motion.div>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-10 flex items-center gap-6 text-cream-100/80"
          >
            <div className="flex items-center gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={15} className="fill-gold-400 text-gold-400" />
              ))}
            </div>
            <p className="text-sm">
              <span className="font-bold text-cream-50">4.9/5</span> from 12,000+ guests
            </p>
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 text-cream-100/60">
        <ChevronDown className="animate-bounce" />
      </div>
    </section>
  );
}
