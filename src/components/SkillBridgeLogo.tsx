import React from 'react';

interface SkillBridgeLogoProps {
  className?: string;
  showWordmark?: boolean;
  darkText?: boolean;
}

export const SkillBridgeLogo: React.FC<SkillBridgeLogoProps> = ({
  className = 'w-11 h-11',
  showWordmark = false,
  darkText = false,
}) => {
  return (
    <div className="inline-flex items-center gap-2.5 flex-shrink-0">
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} flex-shrink-0 drop-shadow-sm`}
        aria-label="SkillBridge Network Logo"
      >
        <defs>
          <linearGradient id="sb-navy-grad-ui" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#172D55" />
            <stop offset="100%" stopColor="#0B1933" />
          </linearGradient>
          <linearGradient id="sb-gold-grad-ui" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F2D06B" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#B8891E" />
          </linearGradient>
        </defs>
        <circle
          cx="100"
          cy="100"
          r="94"
          fill="url(#sb-navy-grad-ui)"
          stroke="url(#sb-gold-grad-ui)"
          strokeWidth="6"
        />
        <circle
          cx="100"
          cy="100"
          r="78"
          stroke="url(#sb-gold-grad-ui)"
          strokeWidth="2"
          strokeOpacity="0.88"
        />
        <line
          x1="100"
          y1="64"
          x2="66"
          y2="122"
          stroke="url(#sb-gold-grad-ui)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <line
          x1="100"
          y1="64"
          x2="134"
          y2="122"
          stroke="url(#sb-gold-grad-ui)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <line
          x1="66"
          y1="122"
          x2="134"
          y2="122"
          stroke="url(#sb-gold-grad-ui)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="100" cy="64" r="11" fill="url(#sb-gold-grad-ui)" />
        <circle cx="66" cy="122" r="11" fill="url(#sb-gold-grad-ui)" />
        <circle cx="134" cy="122" r="11" fill="url(#sb-gold-grad-ui)" />
        <rect
          x="116"
          y="139"
          width="32"
          height="7"
          rx="3.5"
          transform="rotate(-12 132 142.5)"
          fill="#C83E3B"
        />
      </svg>

      {showWordmark && (
        <div className="leading-none">
          <div
            className={`text-sm font-extrabold tracking-wider uppercase ${
              darkText ? 'text-brand-navy' : 'text-white'
            }`}
          >
            SKILLBRIDGE
          </div>
          <div className="text-[9px] font-bold tracking-[0.28em] uppercase text-brand-gold mt-0.5">
            NETWORK
          </div>
        </div>
      )}
    </div>
  );
};
