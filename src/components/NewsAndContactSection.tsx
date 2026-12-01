import { useState, type FormEvent } from 'react';
import { ArrowLeft, Check, X } from 'lucide-react';
import {
  NEWS_ITEMS,
  SCHOOL_INFO,
  type NewsCategory,
  type NewsItem,
} from '../data/schoolData';
import { MediaFrame } from './MediaFrame';

const NEWS_CATEGORIES: NewsCategory[] = [
  'الكل',
  'إعلانات إدارية',
  'النشاط الطلابي',
  'التوجيه الطلابي',
  'النمو المهني',
];

export function NewsAndContactSection() {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('الكل');
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderRole, setSenderRole] = useState('ولي أمر طالب');
  const [senderContact, setSenderContact] = useState('');
  const [targetDepartment, setTargetDepartment] = useState(
    `إدارة المدرسة (${SCHOOL_INFO.principalName})`
  );
  const [messageBody, setMessageBody] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactTicketId, setContactTicketId] = useState<string | null>(null);

  const filteredNews =
    selectedCategory === 'الكل'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === selectedCategory);

  const leadStory = filteredNews[0];
  const secondaryStories = filteredNews.slice(1);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (senderName.trim().length < 3) {
      setContactError('يرجى كتابة الاسم الكامل.');
      return;
    }
    const contactVal = senderContact.trim();
    if (!/^05\d{8}$/.test(contactVal) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal)) {
      setContactError('يرجى إدخال رقم جوال يبدأ بـ 05 أو بريد إلكتروني صحيح للتواصل.');
      return;
    }
    if (messageBody.trim().length < 10) {
      setContactError('يرجى كتابة تفاصيل الاستفسار أو طلب الموعد (10 أحرف على الأقل).');
      return;
    }

    setContactError('');
    setContactTicketId(`MSG-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  const resetContactForm = () => {
    setSenderName('');
    setSenderContact('');
    setMessageBody('');
    setContactTicketId(null);
    setContactError('');
  };

  return (
    <div className="bg-white">
      {/* News & Announcements Section */}
      <section id="news" className="py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
            <div>
              <p className="text-xs font-medium text-emerald-900">المركز الإعلامي والتنبيهات</p>
              <h2
                className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                أخبار المدرسة والإعلانات
              </h2>
            </div>

            <div
              role="group"
              aria-label="تصنيف الأخبار"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
            >
              {NEWS_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-800 ${
                    selectedCategory === category
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {leadStory ? (
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Lead story */}
              <article className="lg:col-span-7 bg-[#F8FAF9] border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between">
                {leadStory.image && (
                  <div className="h-60 sm:h-72 border-b border-slate-200">
                    <MediaFrame
                      src={leadStory.image}
                      alt={leadStory.imageAlt ?? leadStory.title}
                      fallbackTitle={leadStory.title}
                      className="w-full h-full"
                    />
                  </div>
                )}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-emerald-900">{leadStory.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadStory.date}</span>
                    </div>
                    <h3 className="mt-2.5 text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                      {leadStory.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                      {leadStory.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(leadStory)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-900 hover:text-emerald-700 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-800"
                    >
                      <span>قراءة التفاصيل الكاملة</span>
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>

              {/* Secondary stories list */}
              <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
                {secondaryStories.length > 0 ? (
                  secondaryStories.map((story) => (
                    <article
                      key={story.id}
                      className="flex-1 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between hover:border-emerald-800/50 transition-colors"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-emerald-900">{story.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{story.date}</span>
                        </div>
                        <h3 className="mt-2 text-base sm:text-lg font-bold text-slate-900 leading-snug">
                          {story.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                          {story.excerpt}
                        </p>
                      </div>

                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={() => setActiveArticle(story)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-900 hover:text-emerald-700 transition-colors cursor-pointer"
                        >
                          <span>عرض الخبر</span>
                          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="flex-1 bg-[#F8FAF9] border border-slate-200 rounded-xl p-6 flex items-center justify-center text-center text-sm text-slate-600">
                    لا توجد أخبار إضافية ضمن هذا التصنيف حالياً.
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* Contact & Al-Hofuf School Location Section */}
      <section id="contact" className="py-16 lg:py-20 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* School contact details */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium text-emerald-900">الشراكة مع الأسرة والمجتمع</p>
                <h2
                  className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900"
                  style={{ textWrap: 'balance' }}
                >
                  التواصل وحجز المواعيد المدرسية
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  نستقبل استفسارات أولياء الأمور وطلبات اللقاء بمدير المدرسة أو الوكيل أو الموجه الطلابي خلال أوقات الدوام الرسمي.
                </p>
              </div>

              <dl className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
                <div className="p-5">
                  <dt className="text-xs font-medium text-slate-500">الموقع الجغرافي</dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900">{SCHOOL_INFO.district}</dd>
                </div>
                <div className="p-5">
                  <dt className="text-xs font-medium text-slate-500">ساعات الدوام الرسمي</dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
                    {SCHOOL_INFO.officeHours}
                  </dd>
                </div>
                <div className="p-5">
                  <dt className="text-xs font-medium text-slate-500">القيادة المسؤولة</dt>
                  <dd className="mt-1 text-sm text-slate-800 space-y-1">
                    <p className="font-semibold">
                      مدير المدرسة: {SCHOOL_INFO.principalName}
                    </p>
                    <p className="font-semibold">
                      وكيل المدرسة: {SCHOOL_INFO.vicePrincipalName}
                    </p>
                  </dd>
                </div>
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <dt className="text-xs font-medium text-slate-500">الهاتف الإداري</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-900 tabular-nums" dir="ltr">
                      {SCHOOL_INFO.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">البريد التربوي</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-900" dir="ltr">
                      {SCHOOL_INFO.email}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Inquiry form */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-slate-900">إرسال رسالة أو طلب موعد</h3>
              <p className="mt-1 text-sm text-slate-600">
                تصل الرسائل مباشرة إلى الجهة المختصة داخل المدرسة للمتابعة والرد.
              </p>

              {contactTicketId ? (
                <div className="mt-6 p-6 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-emerald-950 font-bold text-base">
                    <Check className="w-5 h-5 text-emerald-800" aria-hidden="true" />
                    <span>تم إرسال طلبك بنجاح</span>
                  </div>
                  <p className="text-sm text-emerald-900 leading-relaxed">
                    شكراً لك <span className="font-semibold">{senderName}</span>، تم توجيه رسالتك إلى{' '}
                    <span className="font-semibold">{targetDepartment}</span> وسيتم التواصل معك عبر{' '}
                    <span className="font-semibold tabular-nums">{senderContact}</span>.
                  </p>
                  <p className="text-xs font-semibold text-emerald-800 tabular-nums">
                    رقم المتابعة: {contactTicketId}
                  </p>
                  <button
                    type="button"
                    onClick={resetContactForm}
                    className="mt-2 inline-flex items-center px-4 py-2 text-xs font-semibold text-emerald-950 bg-white border border-emerald-300 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer"
                  >
                    إرسال رسالة أخرى
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                        الاسم الكامل
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="الاسم الثلاثي"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-role" className="block text-sm font-medium text-slate-800 mb-1.5">
                        الصفة
                      </label>
                      <select
                        id="contact-role"
                        value={senderRole}
                        onChange={(e) => setSenderRole(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800"
                      >
                        <option value="ولي أمر طالب">ولي أمر طالب</option>
                        <option value="طالب بالمدرسة">طالب بالمدرسة</option>
                        <option value="معلم أو مشرف تربوي">معلم أو مشرف تربوي</option>
                        <option value="زائر أو شريك مجتمعي">زائر أو شريك مجتمعي</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-info" className="block text-sm font-medium text-slate-800 mb-1.5">
                        رقم الجوال أو البريد الإلكتروني
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        required
                        value={senderContact}
                        onChange={(e) => setSenderContact(e.target.value)}
                        placeholder="05XXXXXXXX"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 tabular-nums"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-dept" className="block text-sm font-medium text-slate-800 mb-1.5">
                        الجهة المعنية
                      </label>
                      <select
                        id="contact-dept"
                        value={targetDepartment}
                        onChange={(e) => setTargetDepartment(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800"
                      >
                        <option value={`إدارة المدرسة (${SCHOOL_INFO.principalName})`}>
                          إدارة المدرسة ({SCHOOL_INFO.principalName})
                        </option>
                        <option value={`وكالة المدرسة (${SCHOOL_INFO.vicePrincipalName})`}>
                          وكالة المدرسة ({SCHOOL_INFO.vicePrincipalName})
                        </option>
                        <option value="قسم التوجيه الطلابي">قسم التوجيه الطلابي</option>
                        <option value="قسم النشاط الطلابي">قسم النشاط الطلابي</option>
                        <option value="وحدة النمو المهني والدورات التدريبية">
                          وحدة النمو المهني والدورات التدريبية
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-msg" className="block text-sm font-medium text-slate-800 mb-1.5">
                      موضوع الرسالة أو طلب الزيارة
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      value={messageBody}
                      onChange={(e) => setMessageBody(e.target.value)}
                      placeholder="اكتب استفسارك أو اسم الطالب والصف واليوم المناسب للزيارة..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800"
                    />
                  </div>

                  {contactError && (
                    <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                      {contactError}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-900"
                    >
                      إرسال الرسالة
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-lg">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500">
                  {activeArticle.category} · {activeArticle.date}
                </p>
                <h3 id="news-modal-title" className="mt-1.5 text-xl font-bold text-slate-900 leading-snug">
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="إغلاق الخبر"
                className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeArticle.image && (
              <div className="mt-5 h-56 sm:h-64 rounded-lg overflow-hidden border border-slate-200">
                <MediaFrame
                  src={activeArticle.image}
                  alt={activeArticle.imageAlt ?? activeArticle.title}
                  className="w-full h-full"
                />
              </div>
            )}

            <div className="mt-6 space-y-4 text-sm sm:text-base leading-8 text-slate-700">
              {activeArticle.fullText.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors cursor-pointer"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
