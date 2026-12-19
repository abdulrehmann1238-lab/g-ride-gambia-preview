import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showSublabel?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showSublabel = true,
}) => {
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 40 : 34;
  const textClass =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';
  const primaryColor = variant === 'light' ? '#FAF9F5' : '#19392D';
  const subColor = variant === 'light' ? 'text-[#E7EEE7]/80' : 'text-[#858B86]';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill={variant === 'light' ? '#FAF9F5' : '#244D3B'}
        />
        <path
          d="M18 7.5C13.3 7.5 9.5 11.1 9.5 15.6C9.5 21.1 16.2 27.4 17.2 28.3C17.6 28.7 18.4 28.7 18.8 28.3C19.8 27.4 26.5 21.1 26.5 15.6C26.5 11.1 22.7 7.5 18 7.5Z"
          stroke={variant === 'light' ? '#244D3B' : '#FAF9F5'}
          strokeWidth="2.1"
        />
        <path
          d="M14 15.8C15.5 13.8 20.5 13.8 22 15.8"
          stroke={variant === 'light' ? '#B97960' : '#EDE5D8'}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="18"
          cy="15.5"
          r="2.2"
          fill={variant === 'light' ? '#244D3B' : '#FAF9F5'}
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading font-extrabold tracking-tight ${textClass}`}
          style={{ color: primaryColor }}
        >
          G-RIDE
        </span>
        {showSublabel && (
          <span
            className={`text-[10px] font-semibold tracking-[0.22em] uppercase mt-0.5 ${subColor}`}
          >
            GAMBIA
          </span>
        )}
      </div>
    </div>
  );
};
