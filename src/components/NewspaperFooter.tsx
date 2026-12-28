import { useState } from 'react';
import { AlmadaLogo } from './AlmadaLogo';
import { AlmadaSocialBar } from './SocialIcons';
import { ARCHIVE_LINKS, FOOTER_COLUMNS, PRIMARY_NAV_LINKS } from '../data/articleData';

/** Exact mail envelope SVG path from almadapaper.net's newsletter form */
function AlmadaMailIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29.5 20.5" fill="currentColor" className="w-[22px] h-[16px]" aria-hidden="true">
      <path
        d="M26.451,76H2.549A2.528,2.528,0,0,0,0,78.5v15A2.528,2.528,0,0,0,2.549,96h23.9A2.528,2.528,0,0,0,29,93.5v-15A2.528,2.528,0,0,0,26.451,76Zm-.391,1.667-10.9,10.727a1.007,1.007,0,0,1-1.317,0L2.94,77.667ZM1.7,93.194V78.806L9.01,86Zm1.241,1.14,7.269-7.153,2.429,2.39a2.727,2.727,0,0,0,3.724,0l2.429-2.39,7.269,7.153ZM27.3,93.194,19.99,86l7.31-7.194Z"
        transform="translate(0.25 -75.75)"
      />
    </svg>
  );
}

export function NewspaperFooter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#231F20] text-white mt-16">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        {/* Top Row: White Logo & Exact Al-Mada Newsletter Form */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-white/15">
          <div>
            <AlmadaLogo variant="white" size="md" />
            <p className="mt-3 text-sm text-white/70 max-w-sm leading-relaxed">
              مؤسسة المدى للإعلام والثقافة والفنون — منصة إخبارية وثقافية مستقلة تصدر في بغداد.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full md:max-w-[460px]">
            <label
              htmlFor="newsletter-email"
              className="block text-[20px] font-bold text-white mb-3"
            >
              اشترك في النشرة الإخبارية لدينا
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#686868]">
                  <AlmadaMailIcon />
                </span>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="أدخل بريدك الإلكتروني"
                  className="w-full h-[46px] pr-11 pl-3 text-[16px] bg-white text-[#231F20] rounded-[6px] border border-[#e3e3e3] focus:outline-none focus:border-[#ed1c24]"
                />
              </div>
              <button
                type="submit"
                className="h-[46px] bg-[#ed1c24] hover:bg-[#c8141b] text-white text-[17px] font-bold px-7 rounded-[6px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                اشترك
              </button>
            </div>
            {subscribed && (
              <p className="mt-2 text-xs text-[#f1edd6]">
                تم تسجيل بريدك الإلكتروني في قائمة النشرة الإخبارية بنجاح.
              </p>
            )}
          </form>
        </div>

        {/* Footer Links Grid matching div_block-116-16 on almadapaper.net */}
        <div className="py-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 text-[15px]">
          <div>
            <ul className="space-y-2.5 font-bold text-white">
              {PRIMARY_NAV_LINKS.slice(1).map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#ed1c24] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="font-bold text-white mb-3.5">{column.title}</h3>
              <ul className="space-y-2 text-white/75">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-bold text-white mb-3.5">صفحات ارشيفية</h3>
            <ul className="space-y-2 text-white/75">
              {ARCHIVE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <a
              href="https://almadapaper.net/file-sections"
              target="_blank"
              rel="noreferrer"
              className="block font-bold text-white hover:text-[#ed1c24] mb-3.5 transition-colors"
            >
              الجريدة
            </a>
            <ul className="space-y-2 text-white/75 mb-5">
              <li>
                <a
                  href="https://almadapaper.net/%d9%85%d9%86-%d9%86%d8%ad%d9%86/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  حول المدى
                </a>
              </li>
              <li>
                <a
                  href="https://almadapaper.net/contact-us/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  اتصل بنا
                </a>
              </li>
            </ul>
            <AlmadaSocialBar variant="white" size="sm" />
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p>جميع الحقوق محفوظة وتخضع لشروط واتفاق الاستخدام — جريدة المدى © 2026</p>
          <p className="text-white/50">بغداد · العراق</p>
        </div>
      </div>
    </footer>
  );
}
