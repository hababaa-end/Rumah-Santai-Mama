import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Flame,
  MessageCircle,
  Music,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { marqueeDishes, menuItems } from '../data/menuData';
import { formatIDR } from '../utils/formatters';
import { EditorialMedia } from '../components/EditorialMedia';
import { FooterContact } from '../components/FooterContact';

const FEATURED_DISHES = menuItems.filter((item) => item.featured).slice(0, 4);

const HOSPITALITY_HIGHLIGHTS = [
  {
    icon: Flame,
    title: 'Slow-Simmered Heritage',
    description:
      'Whole spices roasted daily in-house for deep, comforting East Javanese broths and sambals.',
  },
  {
    icon: Music,
    title: 'Live Acoustic Evenings',
    description:
      'Intimate acoustic sets in our open pavilion turn everyday dinners into unhurried gatherings.',
  },
  {
    icon: MessageCircle,
    title: 'Instant WhatsApp Service',
    description:
      'Skip accounts and waiting lines—customize your order or reserve a table directly in one tap.',
  },
];

const GALLERY_GRID_CLASSES = [
  'md:col-span-7',
  'md:col-span-5',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-12 lg:col-span-12',
];

export function HomePage() {
  const location = useLocation();
  const heroVisualRef = useRef(null);
  const skipReveal = location.hash === '#contact';

  const { scrollYProgress } = useScroll({
    target: heroVisualRef,
    offset: ['start start', 'end start'],
  });

  const primaryY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const insetY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  useEffect(() => {
    if (location.hash === '#contact') {
      const timer = window.setTimeout(() => {
        const el = document.getElementById('contact');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [location.hash]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* SECTION 1 — ASYMMETRIC EDITORIAL HERO */}
      <section className="relative overflow-hidden border-b border-espresso/8">
        {/* Subtle decorative corner SVG arch */}
        <svg
          viewBox="0 0 600 600"
          className="pointer-events-none absolute -top-28 -right-24 h-[520px] w-[520px] text-gold/15"
          aria-hidden="true"
        >
          <circle cx="300" cy="300" r="240" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle
            cx="300"
            cy="300"
            r="190"
            fill="none"
            stroke="currentColor"
            strokeDasharray="6 6"
            strokeWidth="1"
          />
        </svg>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
          {/* Left Editorial Narrative */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-espresso/12 bg-surface px-3.5 py-1.5 text-xs font-medium text-espresso shadow-2xs"
            >
              <span className="h-2 w-2 rounded-full bg-maroon" aria-hidden="true" />
              <span>Open Daily · Baron, Nganjuk</span>
              <span className="text-gold" aria-hidden="true">
                |
              </span>
              <span className="text-muted">Since 2018</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-espresso sm:text-5xl lg:text-6xl"
            >
              Warm Nusantara flavors, crafted for{' '}
              <span className="italic text-maroon">unhurried</span> tables.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              Welcome to Rumah Santai Mama—a contemporary family bistro in Baron serving
              heirloom East Javanese recipes, sizzling hotplates, and refreshing island drinks
              from morning coffee through late acoustic nights.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/order"
                className="inline-flex items-center gap-2 rounded-full bg-maroon px-7 py-3.5 text-sm font-semibold text-surface shadow-sm transition-all hover:bg-maroon-dark hover:shadow-md"
              >
                <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
                Order Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/reservation"
                className="inline-flex items-center gap-2 rounded-full border border-espresso/18 bg-surface px-7 py-3.5 text-sm font-semibold text-espresso transition-colors hover:border-maroon hover:text-maroon"
              >
                <CalendarDays className="h-4 w-4 text-gold" aria-hidden="true" />
                Reserve a Table
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-espresso/10 pt-6 text-xs text-muted"
            >
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                Use code <strong className="text-espresso">SANTAI10</strong> for 10% off
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                Weekdays {siteConfig.hours.weekday.time} · Weekends{' '}
                {siteConfig.hours.weekend.time}
              </span>
            </motion.div>
          </div>

          {/* Right Layered Visual Frame with Scroll Parallax */}
          <div ref={heroVisualRef} className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Architectural Gold SVG Frame Accent */}
              <div
                className="pointer-events-none absolute -top-4 -right-4 bottom-8 left-6 rounded-[2rem] border border-gold/50"
                aria-hidden="true"
              />

              <motion.div
                style={{ y: primaryY }}
                className="relative overflow-hidden rounded-[2rem] border border-espresso/10 bg-surface shadow-xl"
              >
                <EditorialMedia
                  src={siteConfig.media.hero.src}
                  alt="Rumah Santai Mama Nusantara dining spread"
                  label={siteConfig.media.hero.label}
                  category={siteConfig.media.hero.category}
                  aspectRatio="4/5"
                  priority
                  imgClassName="transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent p-6 text-cream">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Signature Table
                  </p>
                  <p className="mt-1 font-serif text-xl text-surface">
                    Homestyle Nusantara Heritage
                  </p>
                </div>
              </motion.div>

              {/* Floating Inset Card */}
              <motion.div
                style={{ y: insetY }}
                className="mt-4 w-64 overflow-hidden rounded-2xl border border-espresso/12 bg-surface p-2 shadow-xl sm:absolute sm:-bottom-6 sm:-left-8 sm:mt-0"
              >
                <EditorialMedia
                  src={siteConfig.media.heroInset.src}
                  alt="Guests dining inside Rumah Santai Mama"
                  label={siteConfig.media.heroInset.label}
                  category={siteConfig.media.heroInset.category}
                  aspectRatio="4/3"
                  className="rounded-xl"
                />
                <div className="px-2 pt-2.5 pb-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Baron Pavilion
                  </p>
                  <p className="font-serif text-sm font-semibold text-espresso">
                    Warm Gatherings & Live Music
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — KINETIC MARQUEE STRIP */}
      <section
        aria-label="Signature dishes ticker"
        className="overflow-hidden border-b border-gold/25 bg-espresso py-4 text-cream"
      >
        <div className="rsm-marquee-track">
          {[0, 1].map((dupIndex) => (
            <div key={dupIndex} className="flex shrink-0 items-center">
              {marqueeDishes.map((dish) => (
                <div key={`${dupIndex}-${dish}`} className="flex items-center">
                  <span className="px-6 font-serif text-lg tracking-wide text-surface sm:text-xl">
                    {dish}
                  </span>
                  <span
                    className="h-2 w-2 rotate-45 bg-gold"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3 — BENTO GRID: OUR STORY & SPACE OBSERVATION */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              Our Story & Space Observation
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
              Where family recipes meet{' '}
              <span className="italic text-maroon">modern ease.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Designed around open sightlines, sunlit timber tables, and a kitchen that cooks
            to order—every corner invites you to linger longer.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Card 1: Heritage Story (7 cols) */}
          <motion.article
            initial={skipReveal ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-3xl border border-espresso/10 bg-surface p-7 shadow-2xs lg:col-span-7 sm:p-9"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-maroon/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-maroon">
                  Heritage Kitchen
                </span>
                <span className="font-serif text-sm italic text-muted">
                  Baron, East Java
                </span>
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold leading-snug text-espresso sm:text-3xl">
                Because we cook every plate the way Mama taught us—patiently and from scratch.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Born in Kemaduh, Baron, Rumah Santai Mama started with one simple belief: good
                food should feel like coming home. From slow-braised kluwek Rawon Sapi to
                crispy hand-battered Cumi Crispy and chilled Es Dawet, every dish balances
                comforting nostalgia with contemporary presentation.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-espresso/10 pt-5">
              <Link
                to="/order"
                className="inline-flex items-center gap-2 text-sm font-semibold text-maroon transition-colors hover:text-maroon-dark"
              >
                Explore the full menu
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <span className="text-xs text-muted">
                14 curated dishes & beverages
              </span>
            </div>
          </motion.article>

          {/* Card 2: Dark Opening Hours Card (5 cols) */}
          <motion.article
            initial={skipReveal ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between rounded-3xl bg-espresso p-7 text-cream shadow-lg lg:col-span-5 sm:p-9"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                Call For Reservation
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-surface">
                Opening Hours
              </h3>
              <p className="mt-2 text-sm text-cream/70">
                Walk-ins are always welcome, or lock in your table ahead of weekend acoustic nights.
              </p>

              <div className="mt-7 space-y-4">
                <div className="flex items-center justify-between rounded-2xl border border-cream/12 bg-white/[0.04] px-4 py-3.5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-gold">
                      {siteConfig.hours.weekday.label}
                    </p>
                    <p className="text-xs text-cream/65">{siteConfig.hours.weekday.days}</p>
                  </div>
                  <p className="font-serif text-xl font-semibold tabular-nums text-surface">
                    {siteConfig.hours.weekday.time}
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-cream/12 bg-white/[0.04] px-4 py-3.5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-gold">
                      {siteConfig.hours.weekend.label}
                    </p>
                    <p className="text-xs text-cream/65">{siteConfig.hours.weekend.days}</p>
                  </div>
                  <p className="font-serif text-xl font-semibold tabular-nums text-surface">
                    {siteConfig.hours.weekend.time}
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/reservation"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-espresso transition-colors hover:bg-surface"
            >
              Book a Table via WhatsApp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.article>

          {/* Card 3: Space Observation — Main Dining Hall (5 cols) */}
          <motion.article
            initial={skipReveal ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="group relative overflow-hidden rounded-3xl border border-espresso/10 bg-surface lg:col-span-5"
          >
            <EditorialMedia
              src={siteConfig.media.storyDining.src}
              alt="Open-air dining hall at Rumah Santai Mama"
              label={siteConfig.media.storyDining.label}
              category={siteConfig.media.storyDining.category}
              aspectRatio="4/3"
              className="h-full min-h-64 w-full"
              imgClassName="transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Space Observation · 01
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-surface">
                Breezy Pavilion Seating
              </h3>
              <p className="mt-1 text-xs text-cream/80">
                High-vaulted ceilings and spaced tables built for family lunches & team meetups.
              </p>
            </div>
          </motion.article>

          {/* Card 4: Hospitality Highlights (4 cols) */}
          <motion.article
            initial={skipReveal ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="flex flex-col justify-between rounded-3xl border border-espresso/10 bg-[#F4EDE2] p-6 lg:col-span-4"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-maroon">
                Hospitality Pillars
              </p>
              <div className="mt-5 space-y-5">
                {HOSPITALITY_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface text-maroon shadow-2xs border border-espresso/8">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h4 className="font-serif text-base font-semibold text-espresso">
                          {item.title}
                        </h4>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.article>

          {/* Card 5: Space Observation — Acoustic Stage (3 cols) */}
          <motion.article
            initial={skipReveal ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="group relative overflow-hidden rounded-3xl border border-espresso/10 bg-surface lg:col-span-3"
          >
            <EditorialMedia
              src={siteConfig.media.storyAcoustic.src}
              alt="Live acoustic performance at Rumah Santai Mama"
              label={siteConfig.media.storyAcoustic.label}
              category={siteConfig.media.storyAcoustic.category}
              aspectRatio="4/5"
              className="h-full min-h-64 w-full"
              imgClassName="transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Space Observation · 02
              </p>
              <h3 className="mt-1 font-serif text-lg font-semibold text-surface">
                Live Acoustic Stage
              </h3>
            </div>
          </motion.article>
        </div>
      </section>

      {/* SECTION 4 — SIGNATURE DISHES SPOTLIGHT */}
      <section className="border-y border-espresso/8 bg-[#F4EDE2]/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                Signature Dishes Spotlight
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
                Four plates everyone orders first.
              </h2>
            </div>
            <Link
              to="/order"
              className="inline-flex items-center gap-2 self-start rounded-full border border-espresso/15 bg-surface px-5 py-2.5 text-sm font-semibold text-espresso transition-colors hover:border-maroon hover:text-maroon sm:self-auto"
            >
              View All 14 Items
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_DISHES.map((dish, idx) => (
              <motion.div
                key={dish.id}
                initial={skipReveal ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
              >
                <Link
                  to="/order"
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-espresso/10 bg-surface shadow-2xs transition-shadow hover:shadow-xl"
                >
                  <div className="relative">
                    <EditorialMedia
                      src={dish.image}
                      alt={dish.name}
                      label={dish.name}
                      category={dish.category}
                      aspectRatio="4/3"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                    />
                    {dish.tag && (
                      <span className="absolute top-3 left-3 rounded-full bg-espresso/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur-xs">
                        {dish.tag}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-serif text-xl font-semibold text-espresso group-hover:text-maroon transition-colors">
                          {dish.name}
                        </h3>
                        <span className="shrink-0 text-sm font-semibold tabular-nums text-maroon">
                          {formatIDR(dish.price)}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-muted line-clamp-3">
                        {dish.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-espresso/8 pt-3 text-xs font-semibold text-espresso">
                      <span>Order this dish</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-maroon transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — ASYMMETRIC MASONRY AMBIENCE GALLERY */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              Ambience Gallery
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
              Scenes from our dining room & pass.
            </h2>
          </div>
          <p className="text-sm text-muted">
            Candid moments from morning service through warm Baron evenings.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-12">
          {siteConfig.media.gallery.map((item, index) => (
            <motion.figure
              key={item.id}
              initial={skipReveal ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className={`group relative overflow-hidden rounded-3xl border border-espresso/10 bg-surface ${
                GALLERY_GRID_CLASSES[index] || 'md:col-span-4'
              }`}
            >
              <EditorialMedia
                src={item.src}
                alt={item.label}
                label={item.label}
                category={item.category}
                aspectRatio={index === 5 ? '16/9' : item.aspectRatio}
                className="h-full max-h-80 w-full"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-espresso/92 via-espresso/55 to-transparent p-5 pt-14 text-cream">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                    {item.category}
                  </p>
                  <p className="mt-0.5 font-serif text-lg font-medium text-surface">
                    {item.label}
                  </p>
                  <p className="mt-0.5 hidden text-xs text-cream/75 sm:block">
                    {item.caption}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* SECTION 6 — CONTACT & LOCATION */}
      <FooterContact />
    </motion.div>
  );
}
