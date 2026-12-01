import { ArrowLeft } from 'lucide-react';
import { SCHOOL_INFO, SCHOOL_METRICS } from '../data/schoolData';
import { MediaFrame } from './MediaFrame';

export function HeroSection() {
  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Right column (RTL): Editorial statement & primary action */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium text-slate-600 flex flex-wrap items-center gap-2">
                <span>{SCHOOL_INFO.ministry}</span>
                <span aria-hidden="true">·</span>
                <span>الهفوف</span>
              </p>

              <h1
                className="mt-4 text-[clamp(2.1rem,3.8vw,3.35rem)] font-extrabold leading-[1.2] tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                متوسطة عمرو بن العاص بالهفوف
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-[60ch]">
                صرح تعليمي تربوي في قلب محافظة الأحساء يجمع بين الانضباط المدرسي، رعاية المواهب الطلابية، وتطوير الممارسات التعليمية بإشراف قيادة تربوية متكاملة وشراكة مستدامة مع الأسرة.
              </p>

              {/* Leadership summary strip (clean hairline framing, zero pills) */}
              <div className="mt-7 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">{SCHOOL_INFO.principalRole}</p>
                  <p className="mt-1 text-base font-bold text-slate-900">{SCHOOL_INFO.principalName}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">وكيل المدرسة</p>
                  <p className="mt-1 text-base font-bold text-slate-900">{SCHOOL_INFO.vicePrincipalName}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#pillars"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
              >
                <span>استكشف الأقسام التربوية</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#schedule"
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-slate-800 bg-slate-100 rounded-lg hover:bg-slate-200/80 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                التوقيت اليومي والتقويم
              </a>
            </div>
          </div>

          {/* Left column (RTL): Dominant 16:9 architectural visual */}
          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-slate-200">
              <MediaFrame
                src={SCHOOL_INFO.heroImage}
                alt="الواجهة المعمارية والساحة المشجرة في مدرسة متوسطة عمرو بن العاص بالهفوف"
                className="w-full h-full"
                imgClassName="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                <p className="text-xs font-medium text-emerald-200">{SCHOOL_INFO.district}</p>
                <p className="mt-1 text-sm sm:text-base font-semibold">
                  {SCHOOL_INFO.officeHours}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column school proof & facts strip */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {SCHOOL_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="text-2xl sm:text-3xl font-extrabold text-emerald-900 tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-slate-900">{metric.label}</p>
              <p className="text-xs text-slate-500">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
