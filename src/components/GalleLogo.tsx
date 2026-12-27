interface GalleLogoProps {
  className?: string;
}

export function GalleLogo({ className = 'w-7 h-7' }: GalleLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Compass Ring Arcs */}
      <path
        d="M21 22.5A13 13 0 0 0 21 41.5"
        stroke="var(--gc-accent)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M43 22.5A13 13 0 0 1 43 41.5"
        stroke="var(--gc-accent)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* Horizontal Compass Needles */}
      <polygon points="10,32 23,29 23,35" fill="var(--gc-primary)" />
      <polygon points="54,32 41,29 41,35" fill="var(--gc-primary)" />

      {/* Lighthouse Lantern & Dome */}
      <path
        d="M32 7V10M27.5 14C27.5 11.5 29.5 10 32 10C34.5 10 36.5 11.5 36.5 14H27.5Z"
        stroke="var(--gc-primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="28.5"
        y="14"
        width="7"
        height="4.5"
        stroke="var(--gc-primary)"
        strokeWidth="2.4"
      />
      {/* Gallery Deck */}
      <path
        d="M26 19.5H38"
        stroke="var(--gc-primary)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* Lighthouse Tower */}
      <path
        d="M27.5 19.5L24.5 47.5M36.5 19.5L39 42.5"
        stroke="var(--gc-primary)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Arched Window */}
      <path
        d="M30 33C30 31.6 30.9 30.5 32 30.5C33.1 30.5 34 31.6 34 33V36.5H30V33Z"
        fill="var(--gc-primary)"
      />

      {/* Coastal Wave */}
      <path
        d="M11 49.5C18.5 53 27 52 33 46.5C37.5 42.4 43 42.2 45.2 45.5C43 44.5 40 46 39.5 49C39 52.5 42.2 55 46.5 54.5C50 54 52.5 51.5 54 49"
        stroke="var(--gc-accent)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
