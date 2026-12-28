import { useState, useEffect } from 'react';
import { CloudRain, Moon, Sun } from 'lucide-react';
import { AlmadaLogo } from './AlmadaLogo';
import {
  ARTICLE_META,
  ARTICLE_SECTIONS,
  INITIAL_POLL_OPTIONS,
  MOST_READ_ITEMS,
  NewsSummaryItem,
} from '../data/articleData';

interface ArticleSidebarProps {
  activeSectionId: string;
  onSelectSection: (sectionId: string) => void;
  onSelectNewsItem: (item: NewsSummaryItem) => void;
  onOpenIssueModal: () => void;
}

const POLL_STORAGE_KEY = 'almada_article_poll_vote_v1';

/** Signature Al-Mada section header (vertical red mark beside bold title) */
function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="w-[4px] h-[22px] bg-[#ed1c24] rounded-[2px] shrink-0" aria-hidden="true" />
      <h2 className="text-[20px] font-extrabold text-[#231F20] whitespace-nowrap">{title}</h2>
      <span className="h-px flex-1 bg-[#e3e3e3]" aria-hidden="true" />
    </div>
  );
}

export function ArticleSidebar({
  activeSectionId,
  onSelectSection,
  onSelectNewsItem,
  onOpenIssueModal,
}: ArticleSidebarProps) {
  const [selectedVote, setSelectedVote] = useState<string>('');
  const [hasVoted, setHasVoted] = useState(false);
  const [dayBgFailed, setDayBgFailed] = useState(false);
  const [nightBgFailed, setNightBgFailed] = useState(false);
  const [votes, setVotes] = useState<Record<string, number>>(() =>
    INITIAL_POLL_OPTIONS.reduce<Record<string, number>>((acc, opt) => {
      acc[opt.id] = opt.initialVotes;
      return acc;
    }, {})
  );

  useEffect(() => {
    try {
      const savedVote = localStorage.getItem(POLL_STORAGE_KEY);
      if (savedVote && INITIAL_POLL_OPTIONS.some((opt) => opt.id === savedVote)) {
        setSelectedVote(savedVote);
        setHasVoted(true);
        setVotes((prev) => ({
          ...prev,
          [savedVote]: prev[savedVote] + 1,
        }));
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const totalVotes = Object.values(votes).reduce((sum, count) => sum + count, 0);

  const handlePollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVote || hasVoted) return;
    setVotes((prev) => ({
      ...prev,
      [selectedVote]: prev[selectedVote] + 1,
    }));
    setHasVoted(true);
    try {
      localStorage.setItem(POLL_STORAGE_KEY, selectedVote);
    } catch {
      // Ignore storage access errors
    }
  };

  const tocSections = ARTICLE_SECTIONS.filter((section) => Boolean(section.heading));

  return (
    <aside className="space-y-9 lg:sticky lg:top-[76px]">
      {/* 1. Compact Profile Fact Card (Al-Mada warm parchment aesthetic) */}
      <section className="bg-[#f1edd6] border border-[#e3dfc4] rounded-[8px] p-5">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#dfd9bc]">
          <div className="flex items-center gap-2">
            <span className="w-[3px] h-[18px] bg-[#ed1c24] rounded-sm shrink-0" aria-hidden="true" />
            <h2 className="text-base font-extrabold text-[#231F20]">بطاقة تعريفية</h2>
          </div>
          <span className="text-xs font-bold text-[#ed1c24]">شخصية المقال</span>
        </div>

        <dl className="mt-3 divide-y divide-[#dfd9bc] text-sm">
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-[#686868] shrink-0">الاسم الكامل</dt>
            <dd className="font-bold text-[#231F20] text-left">ليث رباح الدين مخلف</dd>
          </div>
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-[#686868] shrink-0">تاريخ الميلاد</dt>
            <dd className="font-bold text-[#231F20] tabular-nums text-left">28 نوفمبر 2006</dd>
          </div>
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-[#686868] shrink-0">الصفة</dt>
            <dd className="font-bold text-[#231F20] text-left">خبير تقني شاب</dd>
          </div>
          <div className="pt-2.5 flex flex-col gap-1">
            <dt className="text-[#686868]">المحاور البارزة</dt>
            <dd className="text-[#231F20] leading-relaxed font-medium">
              الذكاء الاصطناعي · التحول الرقمي · الأمن السيبراني · ريادة الأعمال الرقمية · التعلم الذاتي
            </dd>
          </div>
        </dl>
      </section>

      {/* 2. Most Read Newspaper List (modeled after almadapaper.net STYLE 19) */}
      <section>
        <SectionHeader title="الأكثر قراءة" />

        <ol className="divide-y divide-[#e3e3e3]">
          {MOST_READ_ITEMS.map((item, index) => (
            <li key={item.id} className="py-3.5 first:pt-1">
              <button
                type="button"
                onClick={() => onSelectNewsItem(item)}
                className="group w-full text-right flex items-start gap-3.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ed1c24] rounded"
              >
                <span
                  className="text-[38px] font-black text-white group-hover:text-[#ed1c24] transition-colors leading-[0.9] tabular-nums w-9 shrink-0 pt-1 text-center [text-shadow:-1px_-1px_0_#ed1c24,1px_-1px_0_#ed1c24,-1px_1px_0_#ed1c24,1px_1px_0_#ed1c24]"
                >
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs mb-1">
                    <span className="font-bold text-[#ed1c24]">{item.category}</span>
                    <span className="text-[#c8c5b8]" aria-hidden="true">|</span>
                    <span className="text-[#91959C] tabular-nums">{item.date}</span>
                  </div>
                  <h3 className="text-[15px] font-bold text-[#1a1a1a] group-hover:text-[#ed1c24] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#91959C] leading-relaxed line-clamp-2">
                    {item.excerpt}
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ol>
      </section>

      {/* 3. Today's Paper Issue Miniature Front Page (.image-frame matching STYLE 8 & STYLE 18) */}
      <section>
        <SectionHeader title="نسخة اليوم" />
        <button
          type="button"
          onClick={onOpenIssueModal}
          className="group w-full text-center bg-[#f0ebd1] border border-[#e3e3e3] rounded-[10px] p-2.5 cursor-pointer hover:border-[#ed1c24]/60 transition-colors focus-visible:outline-2 focus-visible:outline-[#ed1c24]"
          aria-label="معاينة نسخة اليوم من جريدة المدى"
        >
          <div className="bg-white rounded-[6px] border border-[#dfd9bc] overflow-hidden p-4 text-right shadow-sm">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b-2 border-[#ed1c24]">
              <AlmadaLogo size="sm" />
              <div className="text-left text-[11px] leading-tight text-[#686868]">
                <div className="font-bold text-[#ed1c24]">{ARTICLE_META.issueNumber}</div>
                <div className="tabular-nums mt-0.5">{ARTICLE_META.dateShort}</div>
              </div>
            </div>
            <div className="mt-3">
              <div className="text-[10px] font-bold text-[#ed1c24] mb-1">
                ملف {ARTICLE_META.primaryCategory}
              </div>
              <p className="text-[14px] font-extrabold text-[#231F20] group-hover:text-[#ed1c24] leading-snug transition-colors line-clamp-3">
                {ARTICLE_META.title}
              </p>
              <div className="mt-3 grid grid-cols-3 gap-1.5" aria-hidden="true">
                <span className="h-1.5 bg-[#e3e3e3] rounded-sm col-span-3" />
                <span className="h-1.5 bg-[#e3e3e3]/80 rounded-sm col-span-2" />
                <span className="h-1.5 bg-[#e3e3e3]/60 rounded-sm" />
              </div>
            </div>
          </div>
          <span className="block mt-2.5 text-xs font-bold text-[#231F20] group-hover:text-[#ed1c24] transition-colors">
            تصفح تفاصيل عدد اليوم ←
          </span>
        </button>
      </section>

      {/* 4. Interactive Al-Mada Poll (exact STYLE 28 geometry) */}
      <section className="bg-[#FAF9F1] border border-[#e3e3e3] rounded-[10px] p-5 sm:p-6">
        <SectionHeader title="استفتاءات" />

        <p className="text-[17px] font-bold text-[#231F20] leading-[1.45] mb-5">
          كيف تقيّم وعي الشباب العراقي بأهمية الذكاء الاصطناعي والأمن السيبراني؟
        </p>

        <form onSubmit={handlePollSubmit} className="space-y-3.5">
          {INITIAL_POLL_OPTIONS.map((option) => {
            const count = votes[option.id] ?? 0;
            const percentage = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
            const isSelected = selectedVote === option.id;

            if (hasVoted) {
              return (
                <div key={option.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-[15px]">
                    <span className={isSelected ? 'font-bold text-[#231F20]' : 'text-[#686868]'}>
                      {option.label}
                      {isSelected && (
                        <span className="mr-1.5 text-xs font-bold text-[#ed1c24]">(تصويتك)</span>
                      )}
                    </span>
                    <span className="font-bold text-[#231F20] tabular-nums">{percentage}%</span>
                  </div>
                  <div className="h-[10px] w-full bg-[#e3e3e3]/80 rounded-[10px] overflow-hidden">
                    <div
                      className={`h-full rounded-[10px] transition-all duration-300 ${
                        isSelected ? 'bg-[#ed1c24]' : 'bg-[#686868]/60'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            }

            return (
              <label
                key={option.id}
                className="flex items-center gap-3.5 py-1 cursor-pointer group"
              >
                <input
                  type="radio"
                  name="almada_tech_poll"
                  value={option.id}
                  checked={isSelected}
                  onChange={() => setSelectedVote(option.id)}
                  className="sr-only"
                />
                <span
                  className={`w-[26px] h-[26px] rounded-full border-2 bg-white flex items-center justify-center shrink-0 transition-colors ${
                    isSelected ? 'border-[#ed1c24]' : 'border-[#d4d4d4] group-hover:border-[#ed1c24]'
                  }`}
                >
                  {isSelected && <span className="w-[13px] h-[13px] rounded-full bg-[#ed1c24]" />}
                </span>
                <span className="text-[16px] font-medium text-[#231F20] group-hover:text-[#ed1c24] transition-colors">
                  {option.label}
                </span>
              </label>
            );
          })}

          {hasVoted ? (
            <p className="pt-2 text-xs text-[#686868] tabular-nums">
              شكراً لمشاركتك · إجمالي الأصوات: {totalVotes.toLocaleString('en-US')} صوت
            </p>
          ) : (
            <button
              type="submit"
              disabled={!selectedVote}
              className="mt-3 bg-[#ed1c24] hover:bg-[#c8141b] disabled:bg-[#c5c5c5] disabled:cursor-not-allowed text-white text-[16px] font-bold px-6 py-2.5 rounded-[5px] transition-colors cursor-pointer"
            >
              ارسل تصويتك
            </button>
          )}
        </form>
      </section>

      {/* 5. Baghdad Weather Card with Real Photorealistic Day/Night Sky (exact STYLE 27) */}
      <section id="weather-widget">
        <SectionHeader title="الطقس اليوم" />

        <div className="overflow-hidden rounded-[10px] border border-[#e3e3e3]">
          {/* Morning Panel */}
          <div className="relative h-[142px] overflow-hidden bg-gradient-to-b from-[#3b82f6] to-[#bfdbfe]">
            {!dayBgFailed && (
              <img
                src={ARTICLE_META.weatherDayBgPath}
                alt="سماء بغداد نهاراً"
                referrerPolicy="no-referrer"
                onError={() => setDayBgFailed(true)}
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-white/10 to-white/25" />
            <span className="absolute top-3.5 right-4 text-[16px] font-bold text-[#1f2937] drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)]">
              نهارا
            </span>
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-3">
              <div className="flex items-center gap-2.5">
                <Sun className="w-10 h-10 text-[#f59e0b] drop-shadow" aria-hidden="true" />
                <span className="text-[50px] font-black text-white leading-none tabular-nums drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
                  20°
                </span>
              </div>
              <span className="mt-1 inline-flex items-center gap-1.5 text-[15px] font-bold text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)]">
                <CloudRain className="w-4 h-4" aria-hidden="true" />
                أمطار متفرقة · بغداد
              </span>
            </div>
          </div>

          {/* Night Panel */}
          <div className="relative h-[142px] overflow-hidden bg-gradient-to-b from-[#0f172a] to-[#1e293b]">
            {!nightBgFailed && (
              <img
                src={ARTICLE_META.weatherNightBgPath}
                alt="سماء بغداد ليلاً"
                referrerPolicy="no-referrer"
                onError={() => setNightBgFailed(true)}
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-black/25" />
            <span className="absolute top-3.5 right-4 text-[16px] font-bold text-white/95">
              ليلا
            </span>
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-3">
              <div className="flex items-center gap-2.5">
                <Moon className="w-9 h-9 text-[#f1edd6] drop-shadow" aria-hidden="true" />
                <span className="text-[50px] font-black text-white leading-none tabular-nums drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
                  11°
                </span>
              </div>
              <span className="mt-1 inline-flex items-center gap-1.5 text-[15px] font-bold text-white/95">
                <CloudRain className="w-4 h-4" aria-hidden="true" />
                أمطار متفرقة · بغداد
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Compact Article Table of Contents */}
      <section>
        <SectionHeader title="محاور المقال" />

        <nav aria-label="فهرس محاور المقال">
          <ul className="space-y-1 text-sm">
            {tocSections.map((section, idx) => {
              const isActive = activeSectionId === section.id;
              return (
                <li key={section.id}>
                  <button
                    type="button"
                    onClick={() => onSelectSection(section.id)}
                    className={`w-full text-right py-1.5 px-2.5 rounded transition-colors flex items-baseline gap-2.5 cursor-pointer ${
                      isActive
                        ? 'text-[#ed1c24] font-bold bg-[#FAF9F1]'
                        : 'text-[#686868] hover:text-[#231F20] hover:bg-[#FAF9F1]/70'
                    }`}
                  >
                    <span className="text-xs tabular-nums opacity-70 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-snug truncate">{section.heading}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </section>
    </aside>
  );
}
