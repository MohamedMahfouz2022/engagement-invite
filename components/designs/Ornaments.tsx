const GOLD_ID = "floral-gold";

function GoldDefs() {
  return (
    <defs>
      <linearGradient id={GOLD_ID} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#9C7A2C" />
        <stop offset="0.22" stopColor="#C09A3C" />
        <stop offset="0.46" stopColor="#E8D08E" />
        <stop offset="0.62" stopColor="#C6A64C" />
        <stop offset="1" stopColor="#9C7A2C" />
      </linearGradient>
    </defs>
  );
}

/** The hairline fleuron used above and below the names on the letterpress card. */
export function Fleuron({ width }: { width: number }) {
  const g = `url(#${GOLD_ID})`;
  return (
    <svg
      viewBox="0 0 200 30"
      width={width}
      height={(width * 30) / 200}
      style={{ width: `${width}cqw`, height: "auto", display: "block" }}
      aria-hidden="true"
      focusable="false"
    >
      <GoldDefs />
      <path d="M 0 15 H 52" stroke={g} strokeWidth="0.9" fill="none" />
      <path d="M 148 15 H 200" stroke={g} strokeWidth="0.9" fill="none" />
      <rect x="94.5" y="9.5" width="11" height="11" transform="rotate(45 100 15)" fill={g} />
      <rect x="67.4" y="12.4" width="5.2" height="5.2" transform="rotate(45 70 15)" fill={g} />
      <rect x="127.4" y="12.4" width="5.2" height="5.2" transform="rotate(45 130 15)" fill={g} />
      <circle cx="40" cy="15" r="2.1" fill={g} />
      <circle cx="160" cy="15" r="2.1" fill={g} />
    </svg>
  );
}

/** The mark that sits between the two names when they share a line. */
export function NameOrnament({ width }: { width: number }) {
  const g = `url(#${GOLD_ID})`;
  return (
    <svg
      viewBox="0 0 120 44"
      width={width}
      height={(width * 44) / 120}
      style={{ width: `${width}cqw`, height: "auto", display: "block" }}
      aria-hidden="true"
      focusable="false"
    >
      <GoldDefs />
      <path d="M 60 9 V 35" stroke={g} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M 60 22 C 46 22, 34 16, 26 11 C 38 9, 52 14, 60 22 Z" fill="none" stroke={g} strokeWidth="1.5" />
      <path d="M 60 22 C 74 22, 86 16, 94 11 C 82 9, 68 14, 60 22 Z" fill="none" stroke={g} strokeWidth="1.5" />
      <path d="M 60 30 C 50 30, 41 34, 36 38 C 45 40, 55 37, 60 30 Z" fill="none" stroke={g} strokeWidth="1.2" />
      <path d="M 60 30 C 70 30, 79 34, 84 38 C 75 40, 65 37, 60 30 Z" fill="none" stroke={g} strokeWidth="1.2" />
      <rect x="56.5" y="5.5" width="7" height="7" transform="rotate(45 60 9)" fill={g} />
      <circle cx="16" cy="18" r="2.2" fill={g} />
      <circle cx="104" cy="18" r="2.2" fill={g} />
    </svg>
  );
}

export function MapPin({ width }: { width: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={width}
      height={width}
      style={{ width: `${width}cqw`, height: `${width}cqw` }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
