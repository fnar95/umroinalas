import { SCHOOL_INFO } from '../data/schoolData';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <p className="text-lg font-bold text-white">{SCHOOL_INFO.fullTitle}</p>
            <p className="text-xs text-slate-400">{SCHOOL_INFO.ministry}</p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {SCHOOL_INFO.district} · نسعى لبناء بيئة تربوية منضبطة ترعى التحصيل العلمي والنشاط الطلابي والنمو المهني.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-sm font-bold text-white">روابط الأقسام</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#leadership" className="hover:text-white transition-colors">
                  كلمة القيادة المدرسية
                </a>
              </li>
              <li>
                <a href="#pillars" className="hover:text-white transition-colors">
                  النشاط والتوجيه والنمو المهني
                </a>
              </li>
              <li>
                <a href="#training-courses" className="hover:text-white transition-colors">
                  الدورات التدريبية
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-white transition-colors">
                  التوقيت اليومي والتقويم
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-white transition-colors">
                  الأخبار والإعلانات
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h3 className="text-sm font-bold text-white">إدارة المدرسة</h3>
            <p className="text-sm text-slate-300">
              {SCHOOL_INFO.principalRole}: {SCHOOL_INFO.principalName}
            </p>
            <p className="text-sm text-slate-300">
              وكيل المدرسة: {SCHOOL_INFO.vicePrincipalName}
            </p>
            <p className="text-xs text-slate-400 pt-2 tabular-nums">
              {SCHOOL_INFO.officeHours}
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {SCHOOL_INFO.fullTitle}. جميع الحقوق محفوظة.</p>
          <p className="text-slate-300 font-medium">فكرة وتصميم الاستاذ فاضل المبارك</p>
          <p>{SCHOOL_INFO.ministry}</p>
        </div>
      </div>
    </footer>
  );
}
