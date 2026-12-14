import { useId } from 'react';

const ASPECT_CLASSES = {
  '4/5': 'aspect-[4/5]',
  '4/3': 'aspect-[4/3]',
  '16/10': 'aspect-[16/10]',
  '16/9': 'aspect-video',
  '1/1': 'aspect-square',
  '3/4': 'aspect-[3/4]',
};

/**
 * Reusable abstract editorial SVG placeholder matching the Warm Nusantara palette
 * (#FAF6F0 cream, #8B1E1E maroon, #C99A49 gold, #181615 espresso).
 */
export function EditorialPlaceholder({
  label = 'Rumah Santai Mama',
  category = 'Editorial Frame',
  aspectRatio = '4/3',
  className = '',
}) {
  const uid = useId().replace(/:/g, '');
  const aspectClass = ASPECT_CLASSES[aspectRatio] || 'aspect-[4/3]';
  const isDrink = /minuman|drink|beverage|tea|ice/i.test(category);
  const isInterior = /interior|space|ambience|music|architecture|hospitality/i.test(
    category
  );

  return (
    <div
      className={`relative overflow-hidden bg-[#F3ECE1] border border-espresso/10 select-none ${aspectClass} ${className}`}
      role="img"
      aria-label={`${label} — ${category}`}
    >
      <svg
        viewBox="0 0 400 320"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FAF6F0" />
            <stop offset="55%" stopColor="#F2E7D8" />
            <stop offset="100%" stopColor="#E9D8C3" />
          </linearGradient>
          <radialGradient id={`glow-${uid}`} cx="0.7" cy="0.3" r="0.6">
            <stop offset="0%" stopColor="#C99A49" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#C99A49" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="320" fill={`url(#bg-${uid})`} />
        <rect width="400" height="320" fill={`url(#glow-${uid})`} />

        {/* Architectural hairline grid */}
        <path
          d="M 36 28 H 364 V 292 H 36 Z"
          fill="none"
          stroke="#181615"
          strokeOpacity="0.1"
          strokeWidth="1"
        />
        <path
          d="M 110 292 V 135 A 90 90 0 0 1 290 135 V 292"
          fill="none"
          stroke="#C99A49"
          strokeOpacity="0.55"
          strokeWidth="1.25"
        />

        {isDrink ? (
          <g transform="translate(200, 160)">
            <circle r="64" fill="#8B1E1E" fillOpacity="0.09" />
            <path
              d="M -28 -44 H 28 L 20 52 H -20 Z"
              fill="#FAF6F0"
              stroke="#8B1E1E"
              strokeWidth="1.75"
            />
            <path
              d="M -23 0 Q 0 -10 23 0 L 18 48 H -18 Z"
              fill="#C99A49"
              fillOpacity="0.45"
            />
            <line
              x1="10"
              y1="-62"
              x2="-4"
              y2="34"
              stroke="#181615"
              strokeWidth="1.75"
            />
            <circle cx="-12" cy="-22" r="9" fill="#8B1E1E" fillOpacity="0.7" />
          </g>
        ) : isInterior ? (
          <g transform="translate(200, 165)">
            <ellipse
              cx="0"
              cy="46"
              rx="86"
              ry="14"
              fill="#181615"
              fillOpacity="0.08"
            />
            <path
              d="M -70 30 Q 0 -30 70 30"
              fill="none"
              stroke="#8B1E1E"
              strokeWidth="1.75"
            />
            <circle cx="0" cy="-42" r="22" fill="#C99A49" fillOpacity="0.35" />
            <circle
              cx="0"
              cy="-42"
              r="10"
              fill="none"
              stroke="#8B1E1E"
              strokeWidth="1.5"
            />
            <line
              x1="0"
              y1="-115"
              x2="0"
              y2="-64"
              stroke="#181615"
              strokeOpacity="0.4"
              strokeWidth="1.2"
            />
          </g>
        ) : (
          <g transform="translate(200, 162)">
            <circle
              r="68"
              fill="#FAF6F0"
              stroke="#C99A49"
              strokeWidth="1.5"
            />
            <circle
              r="52"
              fill="none"
              stroke="#8B1E1E"
              strokeOpacity="0.3"
              strokeDasharray="4 4"
              strokeWidth="1.2"
            />
            <path
              d="M -32 8 Q -8 -28 24 -12 Q 36 8 10 26 Q -18 32 -32 8 Z"
              fill="#8B1E1E"
              fillOpacity="0.82"
            />
            <circle cx="16" cy="-18" r="11" fill="#C99A49" fillOpacity="0.85" />
            <path
              d="M -26 -24 Q -6 -36 12 -24"
              fill="none"
              stroke="#181615"
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />
          </g>
        )}
      </svg>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-espresso/75 via-espresso/25 to-transparent p-4 text-cream">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
            {category}
          </p>
          <p className="font-serif text-sm font-medium leading-snug text-surface">
            {label}
          </p>
        </div>
        <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
      </div>
    </div>
  );
}
