import { useState, useEffect } from 'react';
import { MessageSquare, Send } from 'lucide-react';

interface ReaderComment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
}

const MAX_CHARS = 255;
const STORAGE_KEY = 'almada_article_comments_v1';

export function CommentsSection() {
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const [comments, setComments] = useState<ReaderComment[]>([]);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setComments(parsed);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const remaining = Math.max(0, MAX_CHARS - content.length);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedContent = content.trim();
    const trimmedAuthor = author.trim() || 'قارئ المدى';
    if (!trimmedContent) return;

    const now = new Date();
    const timestamp = `${now.getDate()}-${now.getMonth() + 1}-${now.getFullYear()}`;
    const newComment: ReaderComment = {
      id: `${Date.now()}`,
      author: trimmedAuthor,
      content: trimmedContent,
      timestamp,
    };

    const updated = [newComment, ...comments];
    setComments(updated);
    setAuthor('');
    setContent('');
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 3500);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <section className="no-print mt-12 pt-8 border-t border-[#e3e3e3]">
      <div className="flex items-center gap-3 mb-6">
        <span className="w-[4px] h-[22px] bg-[#ed1c24] rounded-[2px] shrink-0" aria-hidden="true" />
        <h2 className="text-[20px] font-extrabold text-[#231F20]">التعليقات</h2>
        <span className="h-px flex-1 bg-[#e3e3e3]" aria-hidden="true" />
        <span className="text-xs text-[#686868] tabular-nums">
          {comments.length} {comments.length === 1 ? 'تعليق' : 'تعليقات'}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="bg-[#FAF9F1] border border-[#e3e3e3] rounded-md p-5 sm:p-6">
        <div className="mb-4">
          <label htmlFor="comment-author" className="block text-sm font-bold text-[#231F20] mb-1.5">
            الاسم
          </label>
          <input
            id="comment-author"
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            maxLength={60}
            placeholder="أدخل اسمك (اختياري)"
            className="w-full sm:max-w-xs h-10 px-3 text-sm bg-white border border-[#e3e3e3] rounded focus:outline-none focus:border-[#ed1c24]"
          />
        </div>

        <div className="mb-3">
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="comment" className="block text-sm font-bold text-[#231F20]">
              شاركنا رأيك حول المقال
            </label>
            <span className="text-xs text-[#686868] tabular-nums">
              {remaining} حرف متبقي
            </span>
          </div>
          <textarea
            id="comment"
            rows={3}
            maxLength={MAX_CHARS}
            required
            value={content}
            onChange={(e) => setContent(e.target.value.slice(0, MAX_CHARS))}
            placeholder="اكتب تعليقك هنا..."
            className="w-full p-3 text-sm bg-white border border-[#e3e3e3] rounded resize-none focus:outline-none focus:border-[#ed1c24] leading-relaxed"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="submit"
            disabled={!content.trim()}
            className="inline-flex items-center gap-2 bg-[#ed1c24] hover:bg-[#c8141b] disabled:bg-[#c5c5c5] disabled:cursor-not-allowed text-white text-sm font-bold px-5 py-2.5 rounded transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4 rotate-180" aria-hidden="true" />
            <span>إرسال التعليق</span>
          </button>

          {submittedNotice && (
            <span className="text-sm font-bold text-[#14532D]">
              تمت إضافة تعليقك بنجاح.
            </span>
          )}
        </div>
      </form>

      {comments.length > 0 ? (
        <ul className="mt-6 divide-y divide-[#e3e3e3]">
          {comments.map((item) => (
            <li key={item.id} className="py-4">
              <div className="flex items-center justify-between gap-4 mb-1.5">
                <span className="text-sm font-bold text-[#231F20]">{item.author}</span>
                <span className="text-xs text-[#686868] tabular-nums">{item.timestamp}</span>
              </div>
              <p className="text-[15px] text-[#231F20] leading-relaxed">{item.content}</p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 py-8 text-center border border-dashed border-[#e3e3e3] rounded-md text-[#686868]">
          <MessageSquare className="w-6 h-6 mx-auto mb-2 text-[#91959c]" aria-hidden="true" />
          <p className="text-sm">لا توجد تعليقات بعد. كن أول من يشارك رأيه في هذا المقال.</p>
        </div>
      )}
    </section>
  );
}
