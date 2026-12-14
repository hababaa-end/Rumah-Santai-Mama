import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function FooterContact({ compact = false }) {
  const directWhatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    'Halo Rumah Santai Mama, saya ingin bertanya seputar menu atau reservasi.'
  )}`;

  if (compact) {
    return (
      <footer className="border-t border-espresso/10 bg-espresso text-cream">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-3.5">
            <img
              src={siteConfig.logo}
              alt="Rumah Santai Mama Logo"
              className="h-11 w-11 rounded-full border border-gold/50 object-cover"
            />
            <div>
              <p className="font-serif text-lg font-semibold text-surface">
                {siteConfig.name}
              </p>
              <p className="text-xs text-cream/70">{siteConfig.contact.address}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-cream/80">
            <span>
              Weekday: <strong className="text-surface">{siteConfig.hours.weekday.time}</strong>
            </span>
            <span className="text-gold" aria-hidden="true">
              •
            </span>
            <span>
              Weekend: <strong className="text-surface">{siteConfig.hours.weekend.time}</strong>
            </span>
            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-4 py-2 font-semibold text-surface transition-colors hover:bg-maroon-dark"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Chat WhatsApp
            </a>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer
      id="contact"
      className="scroll-mt-24 bg-espresso text-cream border-t border-gold/20"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* Top Editorial Header */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end border-b border-cream/12 pb-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">
              Visit Our Table
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-surface sm:text-5xl">
              Warm plates & unhurried evenings in{' '}
              <span className="italic text-gold">Baron, Nganjuk.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3.5 text-sm font-semibold text-surface transition-colors hover:bg-maroon-dark"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat via WhatsApp
            </a>
            <Link
              to="/reservation"
              className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-6 py-3.5 text-sm font-semibold text-surface transition-colors hover:border-gold hover:text-gold"
            >
              Reserve a Table
            </Link>
          </div>
        </div>

        {/* Architectural Bento Details + Stylized Map */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Address & Hours */}
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-3xl border border-cream/10 bg-white/[0.03] p-6">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-maroon/25 text-gold">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    Location
                  </p>
                  <p className="mt-1.5 font-serif text-lg text-surface">
                    {siteConfig.contact.address}
                  </p>
                  <a
                    href={siteConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold transition-colors hover:text-surface"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-cream/10 bg-white/[0.03] p-6">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-maroon/25 text-gold">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="w-full">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    Opening Hours
                  </p>
                  <div className="mt-3 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between border-b border-cream/10 pb-2">
                      <span className="text-cream/75">
                        {siteConfig.hours.weekday.label} ({siteConfig.hours.weekday.days})
                      </span>
                      <span className="font-semibold tabular-nums text-surface">
                        {siteConfig.hours.weekday.time}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-cream/75">
                        {siteConfig.hours.weekend.label} ({siteConfig.hours.weekend.days})
                      </span>
                      <span className="font-semibold tabular-nums text-surface">
                        {siteConfig.hours.weekend.time}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-cream/10 bg-white/[0.03] px-6 py-4 text-sm">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-2 text-cream/85 transition-colors hover:text-gold"
              >
                <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
              <div className="flex items-center gap-2">
                {siteConfig.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-cream/15 px-3 py-1 text-xs font-medium text-cream/80 transition-colors hover:border-gold hover:text-gold"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Stylized Architectural Map Card */}
          <div className="lg:col-span-7">
            <div className="relative flex h-full min-h-80 flex-col justify-between overflow-hidden rounded-3xl border border-cream/12 bg-[#1F1C1A] p-6">
              {/* Custom Editorial SVG Street Map of Baron, Nganjuk */}
              <svg
                viewBox="0 0 640 360"
                className="absolute inset-0 h-full w-full object-cover opacity-85"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="rsm-pin-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#C99A49" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#C99A49" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="640" height="360" fill="#1C1917" />
                {/* Subtle street grid */}
                <g stroke="#FAF6F0" strokeOpacity="0.08" strokeWidth="1.2" fill="none">
                  <path d="M 0 70 L 640 95" />
                  <path d="M 0 155 L 640 130" />
                  <path d="M 0 245 L 640 265" />
                  <path d="M 110 0 L 90 360" />
                  <path d="M 245 0 L 265 360" />
                  <path d="M 415 0 L 395 360" />
                  <path d="M 540 0 L 560 360" />
                </g>
                {/* Main Jl. Lengkong arterial */}
                <path
                  d="M 20 210 Q 210 190 330 165 T 620 115"
                  fill="none"
                  stroke="#C99A49"
                  strokeOpacity="0.55"
                  strokeWidth="3"
                />
                <path
                  d="M 310 20 Q 325 140 345 345"
                  fill="none"
                  stroke="#8B1E1E"
                  strokeOpacity="0.7"
                  strokeWidth="2.5"
                />
                {/* RSM Pin */}
                <circle cx="326" cy="166" r="56" fill="url(#rsm-pin-glow)" />
                <circle
                  cx="326"
                  cy="166"
                  r="18"
                  fill="#8B1E1E"
                  stroke="#FAF6F0"
                  strokeWidth="2.5"
                />
                <circle cx="326" cy="166" r="5" fill="#C99A49" />
              </svg>

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full border border-gold/40 bg-espresso/85 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur-xs">
                  Baron · Nganjuk
                </span>
                <span className="rounded-full border border-cream/15 bg-espresso/85 px-3 py-1 text-xs text-cream/80 backdrop-blur-xs">
                  East Java
                </span>
              </div>

              <div className="relative z-10 mt-auto flex flex-col gap-3 rounded-2xl border border-cream/12 bg-espresso/88 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-serif text-base font-semibold text-surface">
                    Rumah Santai Mama Bistro
                  </p>
                  <p className="text-xs text-cream/70">
                    {siteConfig.contact.shortAddress} — Dine-in, Takeaway & Delivery
                  </p>
                </div>
                <a
                  href={siteConfig.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-espresso transition-colors hover:bg-surface"
                >
                  Get Directions
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/55 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <img
              src={siteConfig.logo}
              alt="RSM Emblem"
              className="h-6 w-6 rounded-full object-cover opacity-90"
            />
            <span>
              © {new Date().getFullYear()} Rumah Santai Mama. All rights reserved.
            </span>
          </div>
          <span>Contemporary Warm Nusantara Bistro</span>
        </div>
      </div>
    </footer>
  );
}
