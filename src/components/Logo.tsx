import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark' | 'icon-only' | 'full';
  className?: string;
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  className = '',
  showTagline = true
}) => {
  // Colors
  const isDarkBg = variant === 'light'; // Light text for dark bg
  const goldColor = '#C8A96A';
  const forestColor = isDarkBg ? '#F8F5EF' : '#1E4D3A';
  const subtextColor = isDarkBg ? 'rgba(248, 245, 239, 0.7)' : '#7B8B69';

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      {/* Luxury Geometric Emblem SVG */}
      <div className="relative flex items-center justify-center w-10 h-10 md:w-11 md:h-11 shrink-0">
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm transition-transform duration-300 hover:scale-105"
        >
          {/* Outer Octagonal Frame / Plot Boundary */}
          <rect
            x="8"
            y="8"
            width="84"
            height="84"
            rx="12"
            stroke={goldColor}
            strokeWidth="3"
            strokeDasharray="160"
            className="opacity-90"
          />
          <rect
            x="16"
            y="16"
            width="68"
            height="68"
            rx="6"
            stroke={isDarkBg ? 'rgba(200, 169, 106, 0.3)' : 'rgba(30, 77, 58, 0.2)'}
            strokeWidth="1.5"
          />

          {/* Stylized 'S' & 'D' Gold Geometry */}
          {/* 'S' Flow Line */}
          <path
            d="M62 30C62 30 52 24 38 30C26 35 28 48 40 50C54 52 56 65 42 70C28 75 22 66 22 66"
            stroke={goldColor}
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* 'D' Structure Arch (Forest Green / White) */}
          <path
            d="M38 24H54C68 24 78 35 78 50C78 65 68 76 54 76H38"
            stroke={forestColor}
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Diamond Cornerstone (Symbolizing Plot Pinnacle) */}
          <polygon points="50,14 55,22 50,30 45,22" fill={goldColor} />
          
          {/* Subtle Grid Accent lines in corner */}
          <line x1="22" y1="22" x2="30" y2="22" stroke={goldColor} strokeWidth="2" opacity="0.6" />
          <line x1="22" y1="22" x2="22" y2="30" stroke={goldColor} strokeWidth="2" opacity="0.6" />
          <line x1="78" y1="78" x2="70" y2="78" stroke={goldColor} strokeWidth="2" opacity="0.6" />
          <line x1="78" y1="78" x2="78" y2="70" stroke={goldColor} strokeWidth="2" opacity="0.6" />
        </svg>
      </div>

      {variant !== 'icon-only' && (
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-1.5 leading-none">
            <span
              className="font-serif text-lg md:text-xl font-bold tracking-tight uppercase"
              style={{ color: forestColor }}
            >
              Shree Dev
            </span>
            <span
              className="font-serif text-lg md:text-xl font-light tracking-wide uppercase"
              style={{ color: goldColor }}
            >
              Developers
            </span>
          </div>

          {showTagline && (
            <span
              className="text-[10px] md:text-[11px] font-medium tracking-[0.2em] uppercase mt-1 transition-colors"
              style={{ color: subtextColor }}
            >
              Turning Land Into Opportunities
            </span>
          )}
        </div>
      )}
    </div>
  );
};
