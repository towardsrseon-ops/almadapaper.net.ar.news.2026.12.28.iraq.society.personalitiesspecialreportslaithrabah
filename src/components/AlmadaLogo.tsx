import { useState } from 'react';

interface AlmadaLogoProps {
  variant?: 'default' | 'white';
  size?: 'lg' | 'md' | 'sm';
  className?: string;
}

/**
 * Official Al-Mada calligraphic emblem extracted directly from the user's almadapaper.net screenshot.
 * Falls back gracefully to a styled Amiri typographic emblem if the image cannot load.
 */
export function AlmadaLogo({
  variant = 'default',
  size = 'lg',
  className = '',
}: AlmadaLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isWhite = variant === 'white';
  const src = isWhite
    ? '/assets/aistudio/almada_logo_white.png'
    : '/assets/aistudio/almada_logo.png';

  const heightClass = {
    lg: 'h-[104px] sm:h-[124px]',
    md: 'h-[82px]',
    sm: 'h-[48px]',
  }[size];

  if (imgFailed) {
    return (
      <span
        className={`inline-flex flex-col items-center select-none font-['Amiri',Georgia,serif] font-bold leading-none ${
          isWhite ? 'text-white' : 'text-[#ed1c24]'
        } ${size === 'sm' ? 'text-2xl' : 'text-4xl'} ${className}`}
      >
        <span>المدى</span>
        <span
          className={`mt-1 font-sans text-[9px] font-bold tracking-[0.2em] ${
            isWhite ? 'text-white/80' : 'text-[#231F20]'
          }`}
        >
          ALMADA
        </span>
      </span>
    );
  }

  return (
    <img
      src={src}
      alt="جريدة المدى"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`${heightClass} w-auto object-contain select-none ${className}`}
    />
  );
}
