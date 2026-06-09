import { Link } from 'react-router-dom';
import { Flame, MapPin, Phone, Clock, ArrowRight, Beef, Award, Users } from 'lucide-react';
import { Navbar } from '../../components/site/Navbar';
import { Footer } from '../../components/site/Footer';
import { Hero } from '../../components/site/Hero';
import { Marquee } from '../../components/site/Marquee';
import { BurgerBuilder } from '../../components/site/BurgerBuilder';
import { Reveal } from '../../components/motion/Reveal';
import { Parallax } from '../../components/motion/Parallax';
import { TiltCard } from '../../components/motion/TiltCard';
import { FloatingGarnish } from '../../components/motion/FloatingGarnish';
import { Button } from '../../components/ui/Button';
import { SIGNATURE_DISHES } from '../../lib/menu';
import { ASSET, CUTOUT, GBP } from '../../lib/constants';
import { useAuth } from '../../context/AuthContext';

function Eyebrow({ children }: { children: string }) {
  return (
    <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.25em] text-steak-600">
      {children}
    </span>
  );
}

export default function Landing() {
  const { user } = useAuth();
  const orderTo = user ? '/portal' : '/register';
  return (
    <div className="overflow-clip">
      <Navbar />
      <Hero />
      <Marquee />
      <BurgerBuilder />

      {/* ───────────── Signature dishes ───────────── */}
      <section id="menu" className="relative bg-cream-50 py-28">
        <FloatingGarnish src={CUTOUT.garlic} className="left-[3%] top-[12%]" size={90} opacity={0.5} drift={120} />
        <FloatingGarnish src={CUTOUT.tomatoes} className="right-[4%] top-[30%]" size={84} opacity={0.55} drift={150} />
        <FloatingGarnish src={CUTOUT.lemon} className="left-[6%] bottom-[14%]" size={82} opacity={0.5} drift={180} rotate={12} />
        <FloatingGarnish src={CUTOUT.thyme} className="right-[7%] bottom-[24%]" size={96} opacity={0.45} drift={130} rotate={-10} />
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-14 text-center">
            <Reveal>
              <Eyebrow>From the grill</Eyebrow>
              <h2 className="font-display text-4xl font-bold text-char-900 sm:text-5xl">
                Signature <span className="italic text-steak-600">cuts</span> & favourites
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-char-600">
                Every plate starts with the finest British beef, aged in-house and finished over open flame.
              </p>
            </Reveal>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {SIGNATURE_DISHES.map((dish, i) => (
              <Reveal key={dish.name} delay={(i % 3) * 0.1}>
                <TiltCard className="h-full">
                  <article className="group h-full overflow-hidden rounded-3xl border border-char-900/5 bg-white shadow-sm transition-all duration-300 hover:shadow-2xl hover:shadow-char-900/15">
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-char-950/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      <span className="absolute right-4 top-4 rounded-full bg-gold-500 px-3 py-1 text-sm font-bold text-char-950 shadow-lg">
                        {GBP.format(dish.price)}
                      </span>
                      <span className="absolute left-4 top-4 rounded-full bg-char-950/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cream-100 backdrop-blur">
                        {dish.category}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-bold text-char-900">{dish.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-char-600">{dish.desc}</p>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <Button to={orderTo} variant="dark" size="lg">
              Order the full menu <ArrowRight size={18} />
            </Button>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Our craft (story) ───────────── */}
      <section id="craft" className="relative overflow-hidden bg-char-950 py-28 text-cream-100">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
          <Parallax speed={0.12} className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-2xl">
              <img src={ASSET.dryAging} alt="Dry-aging room" className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden w-56 overflow-hidden rounded-2xl border-4 border-char-950 shadow-2xl sm:block">
              <img src={ASSET.chef} alt="Chef at the grill" className="aspect-square w-full object-cover" />
            </div>
          </Parallax>

          <div>
            <Reveal>
              <Eyebrow>The Steakz craft</Eyebrow>
              <h2 className="font-display text-4xl font-bold leading-tight text-cream-50 sm:text-5xl">
                Aged in-house. <span className="text-gradient-gold italic">Grilled with fire.</span>
              </h2>
              <p className="mt-5 max-w-lg leading-relaxed text-cream-100/75">
                We dry-age every cut for a minimum of 28 days in our Himalayan-salt aging rooms, then
                sear it over a 650°C open flame. No shortcuts, no compromise — just beef the way it's
                meant to taste.
              </p>
            </Reveal>
            <div className="mt-9 grid gap-5 sm:grid-cols-3">
              {[
                { icon: Beef, label: '28-Day Aged', sub: 'Every single cut' },
                { icon: Flame, label: 'Open Flame', sub: '650°C sear' },
                { icon: Award, label: 'Award Winning', sub: 'Best of British' },
              ].map((f, i) => (
                <Reveal key={f.label} delay={i * 0.12}>
                  <div className="rounded-2xl border border-cream-100/10 bg-char-900/60 p-5">
                    <f.icon className="text-gold-400" />
                    <p className="mt-3 font-display text-lg text-cream-50">{f.label}</p>
                    <p className="text-xs text-cream-100/60">{f.sub}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Stats band (parallax photo) ───────────── */}
      <section className="relative h-[420px] overflow-hidden">
        <Parallax speed={0.3} className="absolute inset-0 -z-10 scale-125">
          <img src={ASSET.flames} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-char-950/75" />
        </Parallax>
        <div className="mx-auto flex h-full max-w-7xl items-center px-5">
          <div className="grid w-full gap-8 text-center sm:grid-cols-4">
            {[
              { n: '2', l: 'Cities' },
              { n: '28', l: 'Days Aged' },
              { n: '12K+', l: 'Happy Guests' },
              { n: '4.9', l: 'Star Rating' },
            ].map((s, i) => (
              <Reveal key={s.l} delay={i * 0.1}>
                <p className="font-display text-5xl font-bold text-gold-400 sm:text-6xl">{s.n}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.2em] text-cream-100/80">{s.l}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Locations ───────────── */}
      <section id="locations" className="relative bg-cream-50 py-28">
        <FloatingGarnish src={CUTOUT.wine} className="right-[5%] top-[10%]" size={90} opacity={0.5} drift={140} />
        <div className="mx-auto max-w-7xl px-5">
          <Reveal className="mb-14 text-center">
            <Eyebrow>Find your table</Eyebrow>
            <h2 className="font-display text-4xl font-bold text-char-900 sm:text-5xl">
              Two homes of <span className="italic text-steak-600">fire</span>
            </h2>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-2">
            {[
              {
                name: 'Manchester',
                img: ASSET.branchManchester,
                address: '12 Spinningfields, Manchester M3 3EB',
                phone: '+44 161 555 0101',
              },
              {
                name: 'Leeds',
                img: ASSET.branchLeeds,
                address: '8 Greek Street, Leeds LS1 5RW',
                phone: '+44 113 555 0202',
              },
            ].map((b, i) => (
              <Reveal key={b.name} delay={i * 0.12}>
                <article className="group overflow-hidden rounded-3xl bg-white shadow-sm transition-shadow hover:shadow-2xl">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={b.img}
                      alt={b.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-char-950/80 via-char-950/10 to-transparent" />
                    <h3 className="absolute bottom-5 left-6 font-display text-3xl font-bold text-cream-50">
                      {b.name}
                    </h3>
                  </div>
                  <div className="space-y-3 p-6">
                    <p className="flex items-center gap-2.5 text-sm text-char-700">
                      <MapPin size={16} className="text-steak-600" /> {b.address}
                    </p>
                    <p className="flex items-center gap-2.5 text-sm text-char-700">
                      <Phone size={16} className="text-steak-600" /> {b.phone}
                    </p>
                    <p className="flex items-center gap-2.5 text-sm text-char-700">
                      <Clock size={16} className="text-steak-600" /> Mon–Sun · 12pm – 11pm
                    </p>
                    <Button to={orderTo} variant="primary" size="sm" className="mt-2">
                      Order from {b.name} <ArrowRight size={15} />
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Experience gallery ───────────── */}
      <section id="experience" className="bg-char-900 py-28">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal className="mb-14 text-center">
            <Eyebrow>The experience</Eyebrow>
            <h2 className="font-display text-4xl font-bold text-cream-50 sm:text-5xl">
              More than a meal
            </h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
            <Reveal className="lg:col-span-2 lg:row-span-2">
              <GalleryTile src={ASSET.interior} title="The Dining Room" tall />
            </Reveal>
            <Reveal delay={0.1}>
              <GalleryTile src={ASSET.bar} title="The Bar" />
            </Reveal>
            <Reveal delay={0.2}>
              <GalleryTile src={ASSET.service} title="Impeccable Service" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────── CTA ───────────── */}
      <section className="relative overflow-hidden bg-steak-700 py-24 text-center text-cream-50">
        <FloatingGarnish src={CUTOUT.flame} className="left-[10%] top-[20%]" size={70} opacity={0.5} drift={90} />
        <FloatingGarnish src={CUTOUT.steak} className="bottom-[15%] right-[8%]" size={120} opacity={0.35} rotate={-15} drift={110} />
        <div className="relative z-10 mx-auto max-w-2xl px-5">
          <Reveal>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">Hungry yet?</h2>
            <p className="mx-auto mt-4 max-w-md text-cream-100/85">
              Create an account and order your flame-grilled feast in minutes — collection or delivery.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to={orderTo} variant="gold" size="lg">
                <Flame size={18} /> Start your order
              </Button>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-full border border-cream-50/40 px-8 py-4 font-semibold transition-colors hover:bg-cream-50/10"
              >
                Staff sign in
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function GalleryTile({ src, title, tall = false }: { src: string; title: string; tall?: boolean }) {
  return (
    <div className={`group relative h-full overflow-hidden rounded-3xl ${tall ? 'min-h-[300px]' : 'min-h-[200px]'}`}>
      <img
        src={src}
        alt={title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-char-950/85 via-transparent to-transparent" />
      <div className="absolute bottom-5 left-6 flex items-center gap-2">
        <Users size={16} className="text-gold-400" />
        <span className="font-display text-xl font-semibold text-cream-50">{title}</span>
      </div>
    </div>
  );
}
