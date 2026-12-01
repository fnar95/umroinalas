import { useState } from 'react';
import { LEADERSHIP_MESSAGES, VISION_MISSION } from '../data/schoolData';

export function LeadershipAndVision() {
  const [selectedLeaderId, setSelectedLeaderId] = useState<string>(LEADERSHIP_MESSAGES[0].id);
  const activeLeader =
    LEADERSHIP_MESSAGES.find((item) => item.id === selectedLeaderId) ?? LEADERSHIP_MESSAGES[0];

  return (
    <section id="leadership" className="py-16 lg:py-20 bg-[#F8FAF9] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Leadership welcome section */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
            <div>
              <p className="text-xs font-medium text-emerald-900">القيادة المدرسية</p>
              <h2
                className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                كلمة إدارة مدرسة متوسطة عمرو بن العاص
              </h2>
            </div>

            {/* Interactive leader switcher */}
            <div
              role="tablist"
              aria-label="اختيار كلمة القيادة"
              className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-auto"
            >
              {LEADERSHIP_MESSAGES.map((leader) => {
                const isActive = leader.id === activeLeader.id;
                return (
                  <button
                    key={leader.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedLeaderId(leader.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-800 ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {leader.id === 'principal' ? 'كلمة مدير المدرسة' : 'كلمة وكيل المدرسة'}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Active leader editorial letter */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{activeLeader.role}</span>
                  <span aria-hidden="true">·</span>
                  <span>متوسطة عمرو بن العاص بالهفوف</span>
                </div>

                <h3 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900">
                  {activeLeader.name}
                </h3>

                <blockquote className="mt-5 py-4 border-y border-slate-200 text-base sm:text-lg font-semibold text-emerald-950 leading-relaxed">
                  «{activeLeader.quote}»
                </blockquote>

                <p className="mt-5 text-base leading-8 text-slate-700 max-w-[70ch]">
                  {activeLeader.message}
                </p>
              </div>
            </div>

            {/* Directory summary of both school leaders */}
            <div className="lg:col-span-4 bg-emerald-950 text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-emerald-200 tracking-wide">
                  الهيكل القيادي المعتمد
                </p>
                <h3 className="mt-2 text-xl font-bold leading-snug">
                  فريق الإدارة والتوجيه المؤسسي
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-emerald-100/90">
                  تعمل إدارة المدرسة بروح الفريق الواحد لمتابعة انتظام الحصص، دعم المعلمين، وتعزيز التواصل المباشر مع أولياء الأمور.
                </p>
              </div>

              <div className="mt-8 space-y-5 pt-6 border-t border-emerald-800/80">
                {LEADERSHIP_MESSAGES.map((leader) => (
                  <button
                    key={leader.id}
                    type="button"
                    onClick={() => setSelectedLeaderId(leader.id)}
                    className={`w-full text-right p-3.5 rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                      leader.id === activeLeader.id
                        ? 'bg-emerald-900/90 border-emerald-500/60'
                        : 'bg-emerald-900/30 border-emerald-800/60 hover:bg-emerald-900/60'
                    }`}
                  >
                    <p className="text-xs text-emerald-200">{leader.role}</p>
                    <p className="mt-1 text-base font-bold text-white">{leader.name}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Vision, Mission & Values */}
        <div id="about" className="pt-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium text-emerald-900">الهوية التربوية</p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
                  الرؤية والرسالة والقيم
                </h2>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="text-base font-bold text-slate-900">01. الرؤية</h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
                  {VISION_MISSION.vision}
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="text-base font-bold text-slate-900">02. الرسالة</h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
                  {VISION_MISSION.mission}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">القيم التربوية الحاكمة لبيئة المدرسة</h3>
                <p className="mt-2 text-sm text-slate-600">
                  مرتكزات سلوكية وتعليمية تترجم في الطابور الصباحي، الفصول الدراسية، وبرامج النشاط.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
                {VISION_MISSION.values.map((val, idx) => (
                  <div key={val.title} className="space-y-1.5">
                    <p className="text-xs font-semibold text-emerald-900 tabular-nums">
                      0{idx + 1}.
                    </p>
                    <h4 className="text-base font-bold text-slate-900">{val.title}</h4>
                    <p className="text-sm leading-relaxed text-slate-600">{val.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
