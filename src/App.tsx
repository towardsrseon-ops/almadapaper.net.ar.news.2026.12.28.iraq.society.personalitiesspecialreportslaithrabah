import { useState, useEffect, useCallback } from 'react';
import {
  Check,
  Copy,
  Printer,
  Maximize2,
  X,
  Clock,
  ExternalLink,
  User,
} from 'lucide-react';
import {
  ARTICLE_META,
  ARTICLE_SECTIONS,
  ArticleParagraph,
  NewsSummaryItem,
  RELATED_ARTICLES,
} from './data/articleData';
import { NewspaperHeader } from './components/NewspaperHeader';
import { ArticleSidebar } from './components/ArticleSidebar';
import { CommentsSection } from './components/CommentsSection';
import { NewspaperFooter } from './components/NewspaperFooter';
import { ScrollProgressButton } from './components/ScrollProgressButton';
import { AlmadaLogo } from './components/AlmadaLogo';
import { FacebookIcon, WhatsappIcon, XTwitterIcon } from './components/SocialIcons';

type FontScale = 'base' | 'lg' | 'xl';

const FONT_SCALE_CLASS: Record<FontScale, string> = {
  base: 'text-[17px] leading-[1.95]',
  lg: 'text-[19px] leading-[2]',
  xl: 'text-[21px] leading-[2.05]',
};

function renderParagraphText(paragraph: ArticleParagraph) {
  if (!paragraph.highlight || !paragraph.text.includes(paragraph.highlight)) {
    return paragraph.text;
  }
  const [before, after] = paragraph.text.split(paragraph.highlight);
  return (
    <>
      {before}
      <strong className="font-bold text-[#231F20]">{paragraph.highlight}</strong>
      {after}
    </>
  );
}

export default function App() {
  const [readingProgress, setReadingProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState('new-generation');
  const [fontScale, setFontScale] = useState<FontScale>('base');
  const [copied, setCopied] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [issueModalOpen, setIssueModalOpen] = useState(false);
  const [activeNewsItem, setActiveNewsItem] = useState<NewsSummaryItem | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setReadingProgress(progress);

      const headings = ARTICLE_SECTIONS.filter((s) => s.heading);
      for (let i = headings.length - 1; i >= 0; i--) {
        const el = document.getElementById(headings[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveSectionId(headings[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        setIssueModalOpen(false);
        setActiveNewsItem(null);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const handleSelectSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      const offsetTop = target.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      setActiveSectionId(sectionId);
    }
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Fallback not required in sandboxed clipboards; still show visual feedback
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const cycleFontScale = (direction: 'up' | 'down') => {
    const order: FontScale[] = ['base', 'lg', 'xl'];
    const idx = order.indexOf(fontScale);
    if (direction === 'up' && idx < order.length - 1) setFontScale(order[idx + 1]);
    if (direction === 'down' && idx > 0) setFontScale(order[idx - 1]);
  };

  const currentShareUrl = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.href : 'https://almadapaper.net/'
  );
  const currentShareText = encodeURIComponent(ARTICLE_META.title);

  return (
    <div id="top" className="min-h-screen bg-[#FAF9F1] text-[#231F20]">
      <NewspaperHeader
        readingProgress={readingProgress}
        onSelectSection={handleSelectSection}
        onOpenIssueModal={() => setIssueModalOpen(true)}
      />

      <main className="mx-auto max-w-[1440px] px-3 sm:px-5 lg:px-6 pt-7 pb-12">
        {/* Two-Column Broadsheet Grid matching almadapaper.net screenshot proportions */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-8 xl:gap-10 items-start">
          {/* Primary Article Column */}
          <article className="min-w-0 bg-white border border-[#e8e5d8] rounded-[10px] p-5 sm:p-8 lg:p-10 shadow-[0_2px_10px_rgba(35,31,32,0.03)]">
            {/* Authentic Al-Mada Category + Vertical Pipe + Date Row */}
            <div className="flex flex-wrap items-center gap-3 text-[14px] mb-4">
              <a
                href="https://almadapaper.net/category/%d8%b4%d8%a8%d8%a7%d8%a8-%d9%88%d8%ac%d8%a7%d9%85%d8%b9%d8%a7%d8%aa/"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[#ed1c24] hover:underline"
              >
                {ARTICLE_META.primaryCategory}
              </a>
              <span className="h-4 w-px bg-[#d6d3c6]" aria-hidden="true" />
              <span className="text-[#91959C] font-medium tabular-nums">
                {ARTICLE_META.dateShort}
              </span>
              <span className="h-4 w-px bg-[#d6d3c6]" aria-hidden="true" />
              <a
                href="https://almadapaper.net/category/%d8%b9%d8%a7%d9%84%d9%85-%d8%a7%d9%84%d8%ba%d8%af/"
                target="_blank"
                rel="noreferrer"
                className="text-[#686868] hover:text-[#ed1c24] transition-colors"
              >
                {ARTICLE_META.secondaryCategory}
              </a>
            </div>

            {/* Article Headline & Lead */}
            <header className="pb-5 border-b border-[#eceae0]">
              <h1 className="text-[28px] sm:text-[36px] lg:text-[42px] font-black text-[#1a1a1a] leading-[1.3] tracking-tight">
                {ARTICLE_META.title}
              </h1>

              <p className="mt-4 text-[17px] sm:text-[19px] text-[#686868] leading-[1.7] max-w-[74ch]">
                {ARTICLE_META.subtitle}
              </p>

              {/* Metadata, Share Icons & Reader Controls */}
              <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#efede3]">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#686868]">
                  <span className="font-bold text-[#231F20]">{ARTICLE_META.dateFormatted}</span>
                  <span aria-hidden="true" className="text-[#c8c5b8]">|</span>
                  <span className="tabular-nums">{ARTICLE_META.issueNumber}</span>
                  <span aria-hidden="true" className="text-[#c8c5b8]">|</span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {ARTICLE_META.readTime}
                  </span>
                </div>

                {/* Working Reader Utility & Share Bar */}
                <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
                  <div className="inline-flex items-center gap-1.5 pl-2 border-l border-[#e3e3e3]">
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${currentShareUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="مشاركة على فيسبوك"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#1a1a1a] text-white hover:bg-[#ed1c24] transition-colors"
                    >
                      <FacebookIcon className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?text=${currentShareText}&url=${currentShareUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="مشاركة على إكس"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#1a1a1a] text-white hover:bg-[#ed1c24] transition-colors"
                    >
                      <XTwitterIcon className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={`https://wa.me/?text=${currentShareText}%20${currentShareUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="مشاركة عبر واتساب"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#1a1a1a] text-white hover:bg-[#ed1c24] transition-colors"
                    >
                      <WhatsappIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="inline-flex items-center border border-[#e3e3e3] rounded overflow-hidden bg-[#FAF9F1]">
                    <button
                      type="button"
                      onClick={() => cycleFontScale('down')}
                      disabled={fontScale === 'base'}
                      aria-label="تصغير الخط"
                      className="px-2.5 h-8 text-xs font-bold text-[#231F20] hover:bg-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                    >
                      أ-
                    </button>
                    <span className="w-px h-4 bg-[#e3e3e3]" aria-hidden="true" />
                    <button
                      type="button"
                      onClick={() => cycleFontScale('up')}
                      disabled={fontScale === 'xl'}
                      aria-label="تكبير الخط"
                      className="px-2.5 h-8 text-xs font-bold text-[#231F20] hover:bg-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                    >
                      أ+
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    aria-label="نسخ رابط المقال"
                    className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-bold border border-[#e3e3e3] bg-[#FAF9F1] rounded text-[#231F20] hover:bg-white hover:border-[#ed1c24] hover:text-[#ed1c24] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                        <span className="text-[#14532D]">تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>نسخ</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    aria-label="طباعة المقال"
                    className="inline-flex items-center justify-center w-8 h-8 border border-[#e3e3e3] bg-[#FAF9F1] rounded text-[#231F20] hover:bg-white hover:border-[#ed1c24] hover:text-[#ed1c24] transition-colors cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </header>

            {/* Lead Article Photo with authentic subtle Al-Mada watermark corner */}
            <figure className="my-7">
              <div className="relative bg-[#f5f5f3] border border-[#e3e3e3] rounded-[10px] overflow-hidden">
                {portraitFailed ? (
                  <div className="h-80 sm:h-96 flex flex-col items-center justify-center gap-2 text-[#686868] p-6">
                    <User className="w-12 h-12 text-[#91959c]" aria-hidden="true" />
                    <span className="text-sm font-bold text-[#231F20]">
                      ليث رباح الدين مخلف
                    </span>
                    <span className="text-xs">خبير تقني شاب · مواليد 28 نوفمبر 2006</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="group relative block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#ed1c24]"
                    aria-label="تكبير صورة ليث رباح الدين مخلف"
                  >
                    <img
                      src={ARTICLE_META.portraitPath}
                      alt={ARTICLE_META.portraitCaption}
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="mx-auto w-full max-h-[620px] object-contain object-top bg-[#f5f5f3]"
                    />
                    {/* Authentic subtle Al-Mada corner watermark matching screenshot */}
                    <img
                      src="/assets/aistudio/almada_watermark.png"
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute top-4 right-4 w-12 sm:w-16 opacity-[0.14] invert"
                    />
                    <span className="no-print absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-[#1a1a1a]/80 text-white text-xs font-medium px-2.5 py-1.5 rounded opacity-90 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>تكبير</span>
                    </span>
                  </button>
                )}
              </div>
              <figcaption className="mt-2.5 text-xs sm:text-[13px] text-[#686868] bg-[#FAF9F1] border border-[#e8e5d8] rounded-[6px] px-4 py-2.5 flex items-center justify-between gap-4">
                <span className="font-medium text-[#231F20]">{ARTICLE_META.portraitCaption}</span>
                <span className="text-[11px] font-bold text-[#ed1c24] shrink-0">
                  {ARTICLE_META.issueNumber}
                </span>
              </figcaption>
            </figure>

            {/* Verbatim Article Body with authentic "المدى/بغداد" opening dateline */}
            <div className={`max-w-[74ch] text-[#231F20] ${FONT_SCALE_CLASS[fontScale]}`}>
              {ARTICLE_SECTIONS.map((section, sectionIdx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className={sectionIdx === 0 ? 'mb-8' : 'mt-10 scroll-mt-20'}
                >
                  {section.heading && (
                    <h2 className="text-xl sm:text-[24px] font-extrabold text-[#1a1a1a] leading-snug mb-4 flex items-center gap-3">
                      <span
                        className="w-[4px] h-[24px] bg-[#ed1c24] rounded-[2px] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{section.heading}</span>
                    </h2>
                  )}

                  <div className="space-y-5">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx} className="text-[#231F20]/95">
                        {sectionIdx === 0 && pIdx === 0 && (
                          <strong className="font-black text-[#ed1c24] ml-1.5">
                            المدى/بغداد
                          </strong>
                        )}
                        {renderParagraphText(paragraph)}
                      </p>
                    ))}
                  </div>

                  {section.pullQuote && (
                    <blockquote className="my-10 py-6 bg-[#FAF9F1] border-y border-[#e3e0cf] text-center px-5 sm:px-8">
                      <p className="font-['Amiri',Georgia,serif] text-2xl sm:text-[26px] leading-relaxed text-[#231F20] font-bold">
                        «{section.pullQuote}»
                      </p>
                    </blockquote>
                  )}
                </section>
              ))}
            </div>

            {/* Article Keywords & Share Bar */}
            <div className="mt-10 pt-6 border-t border-[#e8e5d8] space-y-6">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 text-sm">
                <span className="font-bold text-[#231F20] shrink-0">كلمات مفتاحية:</span>
                {ARTICLE_META.keywords.map((keyword, idx) => (
                  <span key={keyword} className="inline-flex items-center gap-3 text-[#686868]">
                    <span className="hover:text-[#ed1c24] transition-colors">{keyword}</span>
                    {idx < ARTICLE_META.keywords.length - 1 && (
                      <span aria-hidden="true" className="text-[#d4d4d4]">·</span>
                    )}
                  </span>
                ))}
              </div>

              <div className="no-print flex flex-wrap items-center justify-between gap-4 bg-[#FAF9F1] border border-[#e8e5d8] rounded-[8px] px-5 py-4">
                <span className="text-sm font-bold text-[#231F20]">مشاركة الخبر</span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="h-9 px-3.5 text-xs font-bold bg-white border border-[#e3e3e3] rounded hover:border-[#ed1c24] hover:text-[#ed1c24] transition-colors cursor-pointer"
                  >
                    {copied ? 'تم نسخ الرابط' : 'نسخ الرابط'}
                  </button>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${currentShareUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-bold bg-[#1a1a1a] text-white rounded hover:bg-[#ed1c24] transition-colors"
                  >
                    <FacebookIcon className="w-3.5 h-3.5" />
                    <span>فيسبوك</span>
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${currentShareText}&url=${currentShareUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-bold bg-[#1a1a1a] text-white rounded hover:bg-[#ed1c24] transition-colors"
                  >
                    <XTwitterIcon className="w-3.5 h-3.5" />
                    <span>إكس</span>
                  </a>
                  <a
                    href={`https://wa.me/?text=${currentShareText}%20${currentShareUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-bold bg-[#1a1a1a] text-white rounded hover:bg-[#ed1c24] transition-colors"
                  >
                    <WhatsappIcon className="w-3.5 h-3.5" />
                    <span>واتساب</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Related Articles */}
            <section className="no-print mt-12 pt-8 border-t border-[#e8e5d8]">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-[4px] h-[22px] bg-[#ed1c24] rounded-[2px] shrink-0" aria-hidden="true" />
                <h2 className="text-[20px] font-extrabold text-[#231F20]">موضوعات ذات صلة</h2>
                <span className="h-px flex-1 bg-[#e8e5d8]" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {RELATED_ARTICLES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveNewsItem(item)}
                    className="group text-right flex flex-col justify-between bg-[#FAF9F1] border border-[#e8e5d8] hover:border-[#ed1c24]/60 rounded-[8px] p-5 transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs mb-2.5">
                        <span className="font-bold text-[#ed1c24]">{item.category}</span>
                        <span aria-hidden="true" className="text-[#c8c5b8]">|</span>
                        <span className="text-[#91959C] tabular-nums">{item.date}</span>
                      </div>
                      <h3 className="text-[16px] font-bold text-[#1a1a1a] group-hover:text-[#ed1c24] leading-snug transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#91959C] leading-relaxed line-clamp-3">
                        {item.excerpt}
                      </p>
                    </div>
                    <span className="mt-4 text-xs font-bold text-[#231F20] group-hover:text-[#ed1c24] transition-colors">
                      قراءة النبذة ←
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Reader Comments */}
            <CommentsSection />
          </article>

          {/* Editorial Sidebar matching the left news feed column on almadapaper.net */}
          <ArticleSidebar
            activeSectionId={activeSectionId}
            onSelectSection={handleSelectSection}
            onSelectNewsItem={(item) => setActiveNewsItem(item)}
            onOpenIssueModal={() => setIssueModalOpen(true)}
          />
        </div>
      </main>

      <NewspaperFooter />
      <ScrollProgressButton progress={readingProgress} />

      {/* Portrait Lightbox Modal */}
      {lightboxOpen && !portraitFailed && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="معاينة الصورة"
        >
          <div
            className="relative max-w-3xl w-full bg-[#f5f5f3] rounded-md overflow-hidden p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="إغلاق المعاينة"
              className="absolute top-4 left-4 z-10 w-9 h-9 bg-white text-[#231F20] hover:text-[#ed1c24] rounded-full flex items-center justify-center shadow cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={ARTICLE_META.portraitPath}
              alt={ARTICLE_META.portraitCaption}
              referrerPolicy="no-referrer"
              className="w-full max-h-[80vh] object-contain mx-auto"
            />
            <p className="mt-3 text-center text-sm text-[#231F20] font-['Amiri',Georgia,serif]">
              {ARTICLE_META.portraitCaption}
            </p>
          </div>
        </div>
      )}

      {/* News Summary Quick-Read Modal */}
      {activeNewsItem && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setActiveNewsItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeNewsItem.title}
        >
          <div
            className="bg-white border border-[#e3e3e3] rounded-md max-w-lg w-full p-6 sm:p-7 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#e3e3e3]">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-[#ed1c24]">{activeNewsItem.category}</span>
                <span aria-hidden="true" className="text-[#c8c5b8]">|</span>
                <span className="text-[#91959C] tabular-nums">{activeNewsItem.date}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveNewsItem(null)}
                aria-label="إغلاق"
                className="text-[#686868] hover:text-[#ed1c24] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="mt-4 text-xl font-extrabold text-[#231F20] leading-snug">
              {activeNewsItem.title}
            </h3>
            <p className="mt-3 text-[15px] text-[#525252] leading-relaxed">
              {activeNewsItem.excerpt}
            </p>
            <div className="mt-5 pt-4 border-t border-[#e3e3e3] flex items-center justify-between gap-4 text-xs text-[#686868]">
              <span>{activeNewsItem.sourceNote}</span>
              <a
                href="https://almadapaper.net/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-[#ed1c24] hover:underline"
              >
                <span>تصفح جريدة المدى</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Today's Issue Modal */}
      {issueModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setIssueModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="نسخة اليوم من جريدة المدى"
        >
          <div
            className="bg-[#FAF9F1] border border-[#e3e3e3] rounded-md max-w-md w-full p-6 sm:p-7 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#dfd9bc]">
              <div className="flex items-center gap-3">
                <AlmadaLogo size="sm" />
                <div>
                  <span className="text-xs font-bold text-[#ed1c24]">النسخة الورقية والرقمية</span>
                  <h3 className="text-xl font-extrabold text-[#231F20] mt-0.5">
                    جريدة المدى — {ARTICLE_META.issueNumber}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIssueModalOpen(false)}
                aria-label="إغلاق"
                className="text-[#686868] hover:text-[#ed1c24] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm text-[#231F20]">
              <p className="text-[#686868]">{ARTICLE_META.dateFormatted}</p>
              <p className="leading-relaxed">
                يتضمن هذا العدد تغطيات سياسية ومحلية وثقافية، إضافة إلى ملف{' '}
                <strong>{ARTICLE_META.primaryCategory}</strong> الذي يستعرض مقال: «
                {ARTICLE_META.title}».
              </p>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIssueModalOpen(false)}
                className="h-10 px-4 text-sm font-bold text-[#231F20] hover:bg-[#e3e3e3]/60 rounded transition-colors cursor-pointer"
              >
                إغلاق
              </button>
              <a
                href="https://almadapaper.net/file-sections"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 h-10 px-5 text-sm font-bold bg-[#ed1c24] hover:bg-[#c8141b] text-white rounded transition-colors"
              >
                <span>أرشيف الأعداد</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
