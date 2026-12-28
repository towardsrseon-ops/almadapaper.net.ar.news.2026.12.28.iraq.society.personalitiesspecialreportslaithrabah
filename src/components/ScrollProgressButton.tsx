import { ChevronsUp } from 'lucide-react';

interface ScrollProgressButtonProps {
  progress: number;
}

/**
 * Circular scroll-to-top progress indicator matching almadapaper.net's #circular-progress_bar.
 * Positioned bottom-right with warm cream fill (#f9f7ed), track (#f2edd5), and crimson progress arc.
 */
export function ScrollProgressButton({ progress }: ScrollProgressButtonProps) {
  const visible = progress > 0.04;
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - circumference * Math.min(Math.max(progress, 0), 1);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="العودة إلى أعلى الصفحة"
      className={`group no-print fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-30 w-[64px] h-[64px] flex items-center justify-center rounded-full overflow-hidden cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#ed1c24] ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <svg
        className="w-[64px] h-[64px] -rotate-90 drop-shadow-sm"
        viewBox="0 0 64 64"
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="#f9f7ed"
          stroke="#f2edd5"
          strokeWidth="5"
        />
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="#ed1c24"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center transition-transform duration-150 group-hover:-translate-y-8">
        <ChevronsUp className="w-5 h-5 text-[#ed1c24]" aria-hidden="true" />
      </span>
      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-bold text-[#ed1c24] translate-y-8 transition-transform duration-150 group-hover:translate-y-0">
        أعلى
      </span>
    </button>
  );
}
