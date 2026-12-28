import { useState, useEffect, useRef } from 'react';
import { X, CloudSun, ChevronDown } from 'lucide-react';
import { AlmadaLogo } from './AlmadaLogo';
import { AlmadaSocialBar } from './SocialIcons';
import {
  ARTICLE_META,
  ARTICLE_SECTIONS,
  ARCHIVE_LINKS,
  FOOTER_COLUMNS,
  PRIMARY_NAV_LINKS,
} from '../data/articleData';

interface NewspaperHeaderProps {
  readingProgress: number;
  onSelectSection: (sectionId: string) => void;
  onOpenIssueModal: () => void;
}

/** Exact 3-bar Al-Mada hamburger icon from almadapaper.net screenshot */
function AlmadaMenuIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 24" className="w-[26px] h-[21px]" fill="currentColor" aria-hidden="true">
      <rect x="2" y="1" width="26" height="3.2" rx="1.6" />
      <rect x="10" y="10" width="18" height="3.2" rx="1.6" />
      <rect x="2" y="19" width="26" height="3.2" rx="1.6" />
    </svg>
  );
}

/** Exact file icon from almadapaper.net's "أعداد الجريدة" button */
function AlmadaFileIcon({ className = 'w-[14px] h-[17px]' }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 18" fill="currentColor" className={className} aria-hidden="true">
      <g transform="translate(-86.9)">
        <path d="M209.587,108.4h-.537v12.916a1.575,1.575,0,0,1-1.589,1.556H197.7v.479a1,1,0,0,0,1.014.993h10.871a1,1,0,0,0,1.014-.993V109.393A1,1,0,0,0,209.587,108.4Z" transform="translate(-108.699 -106.344)" />
        <path d="M93.348,15.944h5.436a1,1,0,0,0,1.014-.993V.993A1,1,0,0,0,98.783,0H91.54V.329a.947.947,0,0,1,.006.105V3.154a1.415,1.415,0,0,1-1.428,1.4H87.341c-.029,0-.059,0-.088,0H86.9v10.4a1,1,0,0,0,1.014.993h5.434Zm.205-3.376H90.009a.469.469,0,1,1,0-.939h3.546a.47.47,0,1,1,0,.939Zm3.546-2.4h-7.09a.469.469,0,1,1,0-.939H97.1a.469.469,0,1,1,0,.939ZM90.009,6.69H97.1a.469.469,0,1,1,0,.939h-7.09a.469.469,0,1,1,0-.939Z" />
        <path d="M87.97,4.814h2.755a.842.842,0,0,0,.834-.834V1.223A.422.422,0,0,0,91.135.8a.411.411,0,0,0-.3.125L87.67,4.094A.422.422,0,0,0,87.97,4.814Z" transform="translate(-0.634 -0.785)" />
      </g>
    </svg>
  );
}

/** Thin crisp magnifying glass icon matching screenshot */
function AlmadaSearchIcon({ className = 'w-[22px] h-[22px]' }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <line x1="20" y1="20" x2="16.2" y2="16.2" />
    </svg>
  );
}

export function NewspaperHeader({
  readingProgress,
  onSelectSection,
  onOpenIssueModal,
}: NewspaperHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [bannerFailed, setBannerFailed] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
        setArchiveOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
        setArchiveOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const normalizedQuery = searchQuery.trim();
  const searchResults = normalizedQuery
    ? ARTICLE_SECTIONS.filter(
        (section) =>
          (section.heading && section.heading.includes(normalizedQuery)) ||
          section.paragraphs.some((p) => p.text.includes(normalizedQuery))
      )
    : [];

  const scrollToWeather = () => {
    const target = document.getElementById('weather-widget');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div ref={dropdownRef}>
      {/* 1. Exact Top Red Leaderboard Banner from user's screenshot ("وطن حر في جريدة") */}
      <div className="no-print bg-[#fcfcf9] pt-2 pb-2.5 border-b border-[#efede3]">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-5 lg:px-6">
          <button
            type="button"
            onClick={onOpenIssueModal}
            className="block w-full overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ed1c24]"
            aria-label="وطن حر في جريدة — تصفح أعداد جريدة المدى"
          >
            {bannerFailed ? (
              <div className="w-full h-[88px] sm:h-[112px] bg-gradient-to-l from-[#990000] via-[#ed1c24] to-[#8a0000] flex items-center justify-center px-6">
                <span className="text-white text-2xl sm:text-4xl font-black">وطن حر في جريدة</span>
              </div>
            ) : (
              <img
                src="/assets/aistudio/almada_top_banner.png"
                alt="وطن حر في جريدة — www.almadapaper.net"
                referrerPolicy="no-referrer"
                onError={() => setBannerFailed(true)}
                className="w-full h-auto max-h-[122px] object-cover object-center mx-auto"
              />
            )}
          </button>
        </div>
      </div>

      {/* 2. Exact Al-Mada Warm Ivory Masthead (#FAF9F1 matching screenshot pixel-for-pixel) */}
      <header className="bg-[#FAF9F1]">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-5 lg:px-6 pt-3 pb-2">
          {/* Desktop Exact Layout: Logo centered above/between the single-line left & right rows */}
          <div className="relative flex flex-col items-center">
            {/* Centered Red Calligraphic Logo */}
            <a
              href="#top"
              aria-label="جريدة المدى - الرئيسية"
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed1c24] rounded mb-1"
            >
              <AlmadaLogo size="lg" className="hidden sm:block" />
              <AlmadaLogo size="md" className="sm:hidden" />
            </a>

            {/* Single-Line Utility Row flanking the logo on desktop (matches screenshot geometry) */}
            <div className="w-full flex items-center justify-between gap-4 -mt-2 md:-mt-16 pb-2 md:pb-5">
              {/* Right Side (in RTL): Hamburger + Date + Thin Pipe + Weather */}
              <div className="flex items-center gap-3 sm:gap-5 min-w-0 z-10">
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
                  className="inline-flex items-center justify-center w-9 h-9 text-[#1f1f1f] hover:text-[#ed1c24] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ed1c24] rounded"
                >
                  {menuOpen ? (
                    <X className="w-6 h-6 text-[#ed1c24]" aria-hidden="true" />
                  ) : (
                    <AlmadaMenuIcon />
                  )}
                </button>

                <span className="hidden md:inline text-[14px] text-[#686868] whitespace-nowrap">
                  {ARTICLE_META.dateFormatted}
                </span>

                <span className="hidden lg:block h-5 w-px bg-[#d6d3c6]" aria-hidden="true" />

                <button
                  type="button"
                  onClick={scrollToWeather}
                  className="hidden lg:inline-flex items-center gap-1.5 text-[14px] text-[#231F20] hover:text-[#ed1c24] transition-colors cursor-pointer tabular-nums whitespace-nowrap"
                  aria-label="الانتقال إلى حالة الطقس في بغداد"
                >
                  <CloudSun className="w-6 h-6 text-[#f08c4b]" aria-hidden="true" />
                  <span dir="ltr">20 °C</span>
                </button>
              </div>

              {/* Left Side (in RTL): Red "أعداد الجريدة" Button + 5 Circular Solid Black Social Icons */}
              <div className="flex items-center gap-3 sm:gap-4 shrink-0 z-10">
                <button
                  type="button"
                  onClick={onOpenIssueModal}
                  className="inline-flex items-center gap-2.5 bg-[#ed1c24] hover:bg-[#c8141b] text-white text-xs sm:text-[14px] font-bold px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed1c24]"
                >
                  <span>أعداد الجريدة</span>
                  <AlmadaFileIcon className="w-[14px] h-[17px]" />
                </button>

                <div className="hidden xl:flex">
                  <AlmadaSocialBar size="sm" />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Date & Weather Row */}
          <div className="mt-1 pb-2 border-t border-[#e5e2d5] pt-2 flex md:hidden items-center justify-between text-xs text-[#686868]">
            <span>{ARTICLE_META.dateFormatted}</span>
            <button
              type="button"
              onClick={scrollToWeather}
              className="inline-flex items-center gap-1 font-bold text-[#231F20] tabular-nums cursor-pointer"
            >
              <CloudSun className="w-4 h-4 text-[#f08c4b]" aria-hidden="true" />
              <span dir="ltr">20 °C</span>
            </button>
          </div>
        </div>
      </header>

      {/* 3. Seamless #FAF9F1 Sticky Navigation Bar matching exact screenshot */}
      <nav
        aria-label="التنقل الرئيسي"
        className="sticky top-0 z-40 bg-[#FAF9F1]/98 backdrop-blur-sm border-b border-[#e8e5d8]"
      >
        <div className="mx-auto max-w-[1440px] px-3 sm:px-5 lg:px-6 h-[50px] flex items-center justify-between gap-4">
          {/* Desktop All 10 Exact Links (Black Bold matching screenshot) */}
          <ul className="hidden xl:flex items-center gap-6 min-w-0">
            {PRIMARY_NAV_LINKS.map((item) => (
              <li key={item.id} className="shrink-0">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[15px] font-bold text-[#231F20] hover:text-[#ed1c24] transition-colors whitespace-nowrap py-1"
                >
                  {item.label}
                </a>
              </li>
            ))}

            <li
              className="relative shrink-0"
              onMouseEnter={() => setArchiveOpen(true)}
              onMouseLeave={() => setArchiveOpen(false)}
            >
              <button
                type="button"
                onClick={() => setArchiveOpen((prev) => !prev)}
                aria-expanded={archiveOpen}
                className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[#231F20] hover:text-[#ed1c24] transition-colors whitespace-nowrap py-2 cursor-pointer"
              >
                <span>الأرشيف</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    archiveOpen ? 'rotate-180 text-[#ed1c24]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {archiveOpen && (
                <div className="absolute top-full right-0 w-[340px] bg-white rounded-[10px] shadow-[0_12px_20px_rgba(35,31,32,0.16)] border border-[#e3e3e3] p-4 grid grid-cols-2 gap-x-4 gap-y-1 z-50">
                  {ARCHIVE_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[15px] font-normal text-[#231F20] hover:text-[#ed1c24] px-2.5 py-2 rounded transition-colors whitespace-nowrap"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </li>
          </ul>

          {/* Tablet (lg) compact row */}
          <ul className="hidden lg:flex xl:hidden items-center gap-4 min-w-0">
            {PRIMARY_NAV_LINKS.slice(0, 7).map((item) => (
              <li key={item.id} className="shrink-0">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[14px] font-bold text-[#231F20] hover:text-[#ed1c24] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="shrink-0">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 text-[14px] font-bold text-[#231F20] hover:text-[#ed1c24] cursor-pointer whitespace-nowrap"
              >
                <span>الأرشيف</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </li>
          </ul>

          {/* Mobile Section Label */}
          <div className="flex lg:hidden items-center gap-2 min-w-0">
            <span className="w-[3px] h-4 bg-[#ed1c24] rounded-sm shrink-0" aria-hidden="true" />
            <span className="text-sm font-bold text-[#231F20] truncate">
              {ARTICLE_META.primaryCategory}
            </span>
          </div>

          {/* Far Left: Clean Icon-Only Magnifying Glass (matches screenshot exactly) */}
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-expanded={searchOpen}
            aria-label="البحث في المقال"
            className="inline-flex items-center justify-center w-9 h-9 text-[#686868] hover:text-[#ed1c24] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ed1c24] rounded"
          >
            <AlmadaSearchIcon className="w-[22px] h-[22px]" />
          </button>
        </div>

        {/* Subtle Hairline Reading Progress Bar */}
        <div
          className="h-[2px] w-full bg-transparent overflow-hidden"
          role="progressbar"
          aria-valuenow={Math.round(readingProgress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="نسبة قراءة المقال"
        >
          <div
            className="h-full bg-[#ed1c24] origin-right transition-transform duration-150"
            style={{ transform: `scaleX(${readingProgress})` }}
          />
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="bg-white border-t border-[#e3e3e3]">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-4">
              <div className="relative max-w-2xl">
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#686868]">
                  <AlmadaSearchIcon className="w-4 h-4" />
                </span>
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث داخل محاور المقال (مثال: الذكاء الاصطناعي، الأمن السيبراني)..."
                  className="w-full h-11 pr-10 pl-10 text-sm bg-[#FAF9F1] border border-[#e3e3e3] rounded-[6px] focus:outline-none focus:border-[#ed1c24] text-[#231F20]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="مسح البحث"
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#686868] hover:text-[#ed1c24] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {normalizedQuery && (
                <div className="mt-3 max-w-2xl">
                  {searchResults.length > 0 ? (
                    <ul className="divide-y divide-[#e3e3e3] border border-[#e3e3e3] rounded-[6px] bg-white max-h-64 overflow-y-auto">
                      {searchResults.map((result) => (
                        <li key={result.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectSection(result.id);
                              setSearchOpen(false);
                              setSearchQuery('');
                            }}
                            className="w-full text-right px-4 py-3 hover:bg-[#FAF9F1] transition-colors cursor-pointer"
                          >
                            <div className="text-sm font-bold text-[#231F20]">
                              {result.heading || 'مقدمة المقال'}
                            </div>
                            <div className="text-xs text-[#686868] mt-1 line-clamp-1">
                              {result.paragraphs[0]?.text}
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-[#686868] py-2">
                      لم يُعثر على نتائج مطابقة لعبارة «{normalizedQuery}» داخل المقال.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 4. Full Mega Menu Drawer (#header_drop_down) */}
        {menuOpen && (
          <div className="bg-white border-t border-[#e3e3e3] shadow-2xl">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
              <div className="xl:border-l xl:border-[#e3e3e3] xl:pl-6">
                <ul className="divide-y divide-[#e3e3e3]">
                  {PRIMARY_NAV_LINKS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between py-2.5 text-[16px] font-bold text-[#231F20] hover:text-[#ed1c24] transition-colors"
                      >
                        <span>{item.label}</span>
                        <ChevronDown className="w-3.5 h-3.5 rotate-90 text-[#91959c]" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="xl:border-l xl:border-[#e3e3e3] xl:pl-6 space-y-6">
                {FOOTER_COLUMNS.slice(0, 2).map((col) => (
                  <div key={col.title} className="border-b border-[#e3e3e3] pb-5 last:border-b-0">
                    <h4 className="text-[17px] font-bold text-[#231F20] mb-3">{col.title}</h4>
                    <ul className="space-y-2">
                      {col.links.map((link) => (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[15px] text-[#231F20] hover:text-[#ed1c24] transition-colors"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="xl:border-l xl:border-[#e3e3e3] xl:pl-6">
                <h4 className="text-[17px] font-bold text-[#231F20] mb-3">الأرشيف</h4>
                <ul className="space-y-2">
                  {ARCHIVE_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[15px] text-[#231F20] hover:text-[#ed1c24] transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-4">
                <div>
                  <h4 className="text-[22px] font-bold text-[#231F20] pr-3 border-r-[3px] border-[#ed1c24] leading-none mb-2">
                    نسخة اليوم
                  </h4>
                  <p className="text-[15px] text-[#979797] mb-4">{ARTICLE_META.dateFormatted}</p>

                  <div className="border border-[#e3e3e3] rounded-[6px] bg-[#f0ebd1] p-2">
                    <div className="bg-white rounded-[4px] p-4 border border-[#dfd9bc] text-center">
                      <AlmadaLogo size="sm" className="mx-auto" />
                      <p className="mt-2 text-[11px] font-bold text-[#ed1c24]">
                        {ARTICLE_META.issueNumber}
                      </p>
                      <p className="mt-1.5 text-[12px] font-bold text-[#231F20] leading-snug line-clamp-2">
                        {ARTICLE_META.title}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenIssueModal();
                  }}
                  className="w-full bg-[#ed1c24] hover:bg-[#c8141b] text-white text-sm font-bold py-2.5 px-4 rounded-[4px] transition-colors cursor-pointer"
                >
                  عرض تفاصيل العدد
                </button>
              </div>
            </div>

            <div className="bg-[#f5f3e3] border-t border-[#e3e3e3]">
              <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-[16px] text-[#231F20]">
                  <a
                    href="https://almadapaper.net/%d9%85%d9%86-%d9%86%d8%ad%d9%86/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#ed1c24] font-medium"
                  >
                    حول المدى
                  </a>
                  <span className="text-[#c5c5c5]" aria-hidden="true">|</span>
                  <a
                    href="https://almadapaper.net/contact-us/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#ed1c24] font-medium"
                  >
                    اتصل بنا
                  </a>
                </div>
                <AlmadaSocialBar size="md" />
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
