import { useRef, useState } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';
import { Check } from 'lucide-react';

const ING = '/assets/cutouts/ing';

interface Layer {
  src: string;
  size: number; // rendered width (px)
  top: number; // resting top within the stage box (px)
  z: number;
  label: string;
}

// Bottom → top. Each whole ingredient drops into place, in order.
const LAYERS: Layer[] = [
  { src: `${ING}/bunbottom.png`, size: 254, top: 246, z: 2, label: 'Toasted brioche base' },
  { src: `${ING}/patty.png`, size: 248, top: 212, z: 3, label: 'Flame-grilled patty' },
  { src: `${ING}/cheese.png`, size: 247, top: 190, z: 4, label: 'Melted aged cheddar' },
  { src: `${ING}/onion.png`, size: 231, top: 172, z: 5, label: 'Red onion rings' },
  { src: `${ING}/tomato.png`, size: 209, top: 152, z: 6, label: 'Vine-ripened tomato' },
  { src: `${ING}/lettuce.png`, size: 300, top: 118, z: 7, label: 'Crisp lettuce' },
  { src: `${ING}/crown.png`, size: 276, top: 78, z: 8, label: 'The sesame crown' },
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (x: number) => 1 - Math.pow(1 - x, 2);

export function BurgerBuilder() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [p, setP] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setP(v));

  const revealP = clamp((p - 0.05) / 0.82);
  const landed = (i: number) => clamp((revealP - (0.03 + i * 0.13)) / 0.17);

  return (
    <section ref={ref} id="build" className="relative h-[340vh] bg-char-950">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-steak-600/20 blur-[120px]" />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 lg:grid-cols-2">
          {/* Copy + steps */}
          <div className="order-2 lg:order-1">
            <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.25em] text-steak-500">
              Crafted to order
            </span>
            <h2 className="font-display text-4xl font-bold leading-tight text-cream-50 sm:text-5xl">
              Built <span className="text-gradient-gold italic">layer by layer</span>
            </h2>
            <p className="mt-4 max-w-md text-cream-100/70">
              Every Steakz burger is stacked fresh to order — keep scrolling and watch each ingredient drop into place.
            </p>
            <div className="mt-8 hidden space-y-3 sm:block">
              {LAYERS.map((l, i) => {
                const done = landed(i) > 0.6;
                return (
                  <div
                    key={l.label}
                    className="flex items-center gap-4 transition-all duration-300"
                    style={{ opacity: done ? 1 : 0.3, transform: `translateX(${done ? 0 : -10}px)` }}
                  >
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-xs transition-colors ${
                        done ? 'border-gold-400 bg-gold-400 text-char-950' : 'border-gold-500/40 text-gold-400'
                      }`}
                    >
                      {done ? <Check size={15} /> : i + 1}
                    </span>
                    <span className="font-display text-lg text-cream-50">{l.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Assembly stage */}
          <div className="order-1 flex justify-center lg:order-2">
            <div className="relative h-[460px] w-[340px]" style={{ filter: 'drop-shadow(0 26px 30px rgba(0,0,0,0.55))' }}>
              {/* grounding glow */}
              <div
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-[50%] bg-steak-600/30 blur-2xl"
                style={{ bottom: 70, width: 230, height: 40, opacity: clamp(revealP / 0.1) }}
              />
              {LAYERS.map((l, i) => {
                const t = landed(i);
                const ty = -380 * (1 - easeOut(t));
                const op = clamp(t / 0.2);
                return (
                  <img
                    key={l.src}
                    src={l.src}
                    aria-hidden
                    draggable={false}
                    className="absolute left-1/2 select-none"
                    style={{
                      width: l.size,
                      top: l.top,
                      marginLeft: -l.size / 2,
                      zIndex: l.z,
                      transform: `translateY(${ty}px)`,
                      opacity: op,
                      willChange: 'transform, opacity',
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.2em] text-cream-100/40">
          Scroll to plate up ↓
        </div>
      </div>
    </section>
  );
}
