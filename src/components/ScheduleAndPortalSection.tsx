import { useState } from 'react';
import { ExternalLink, ArrowLeft } from 'lucide-react';
import {
  ACADEMIC_MILESTONES,
  DAILY_BELL_SCHEDULE,
  SCHOOL_PORTAL_LINKS,
} from '../data/schoolData';

type ScheduleTab = 'bell' | 'calendar' | 'portal';

export function ScheduleAndPortalSection() {
  const [activeTab, setActiveTab] = useState<ScheduleTab>('bell');

  return (
    <section id="schedule" className="py-16 lg:py-20 bg-[#F8FAF9] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-emerald-900">التنظيم المدرسي والخدمات الرقمية</p>
            <h2
              className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              التوقيت اليومي والتقويم وبوابة الخدمات
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="معلومات الجدول والخدمات"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'bell'}
              onClick={() => setActiveTab('bell')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-800 ${
                activeTab === 'bell'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              التوقيت اليومي للحصص
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'calendar'}
              onClick={() => setActiveTab('calendar')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-800 ${
                activeTab === 'calendar'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              التقويم ومحطات الفصل
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'portal'}
              onClick={() => setActiveTab('portal')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-800 ${
                activeTab === 'portal'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              بوابة المنصات والروابط
            </button>
          </div>
        </div>

        {/* Tab 1: Daily Bell Schedule */}
        {activeTab === 'bell' && (
          <div className="mt-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900">
                الجدول الزمني لليوم الدراسي (الأحد – الخميس)
              </h3>
              <p className="text-xs text-slate-500">
                تُفتح البوابة الصباحية الساعة 06:30 صباحاً · الاصطفاف 06:45 صباحاً
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-6">الفترة / الحصة</th>
                    <th className="py-3.5 px-6">الوقت</th>
                    <th className="py-3.5 px-6">المدة</th>
                    <th className="py-3.5 px-6">الملاحظات التنظيمية</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {DAILY_BELL_SCHEDULE.map((slot) => (
                    <tr key={slot.period} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-6 font-semibold text-slate-900">{slot.period}</td>
                      <td className="py-3.5 px-6 text-emerald-900 font-semibold tabular-nums">
                        {slot.time}
                      </td>
                      <td className="py-3.5 px-6 text-slate-600 tabular-nums">{slot.duration}</td>
                      <td className="py-3.5 px-6 text-slate-600">{slot.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Academic Calendar & Milestones */}
        {activeTab === 'calendar' && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {ACADEMIC_MILESTONES.map((item, index) => (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-emerald-900">{item.date}</span>
                    <span className="tabular-nums">0{index + 1}.</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Digital Services & School Portal */}
        {activeTab === 'portal' && (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SCHOOL_PORTAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.isExternal ? '_blank' : undefined}
                rel={link.isExternal ? 'noopener noreferrer' : undefined}
                className="group bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-800/60 transition-colors duration-150 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-emerald-800"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-emerald-900">{link.category}</span>
                    {link.isExternal ? (
                      <ExternalLink
                        className="w-4 h-4 text-slate-400 group-hover:text-emerald-900 transition-colors"
                        aria-hidden="true"
                      />
                    ) : (
                      <ArrowLeft
                        className="w-4 h-4 text-slate-400 group-hover:text-emerald-900 transition-colors"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold text-slate-900 group-hover:text-emerald-900 transition-colors">
                    {link.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{link.description}</p>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Persistent Quick Portal Strip below active tab so common school links are always 1 click away */}
        {activeTab !== 'portal' && (
          <div className="mt-8 pt-8 border-t border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <h3 className="text-sm font-bold text-slate-900">
                الوصول السريع للخدمات التعليمية والأنظمة الوزارية
              </h3>
              <button
                type="button"
                onClick={() => setActiveTab('portal')}
                className="text-xs font-semibold text-emerald-900 hover:underline cursor-pointer"
              >
                عرض جميع الروابط والأدلة
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SCHOOL_PORTAL_LINKS.slice(0, 3).map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border border-slate-200 rounded-lg px-5 py-4 hover:border-emerald-800/60 transition-colors flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-emerald-800"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">{link.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{link.category}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
