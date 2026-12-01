import { useState, type FormEvent } from 'react';
import { Check, X, ArrowLeft } from 'lucide-react';
import {
  EDUCATIONAL_PILLARS,
  TRAINING_COURSES,
  type PillarId,
  type TrainingCourse,
} from '../data/schoolData';
import { MediaFrame } from './MediaFrame';

type AudienceFilter = 'الجميع' | 'الطلاب' | 'المعلمون';

export function EducationalPillarsSection() {
  const [activePillarId, setActivePillarId] = useState<PillarId>('activity');
  const [audienceFilter, setAudienceFilter] = useState<AudienceFilter>('الجميع');
  const [selectedCourse, setSelectedCourse] = useState<TrainingCourse | null>(null);
  const [registeredCourseIds, setRegisteredCourseIds] = useState<string[]>([]);

  // Registration form state
  const [applicantName, setApplicantName] = useState('');
  const [applicantRole, setApplicantRole] = useState('طالب في المدرسة');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const activePillar =
    EDUCATIONAL_PILLARS.find((pillar) => pillar.id === activePillarId) ?? EDUCATIONAL_PILLARS[0];

  const filteredCourses =
    audienceFilter === 'الجميع'
      ? TRAINING_COURSES
      : TRAINING_COURSES.filter(
          (course) => course.audience === audienceFilter || course.audience === 'الجميع'
        );

  const openRegistrationModal = (course: TrainingCourse) => {
    setSelectedCourse(course);
    setApplicantName('');
    setApplicantPhone('');
    setApplicantRole(course.audience === 'المعلمون' ? 'معلم بالمدرسة' : 'طالب في المدرسة');
    setFormError('');
    setConfirmationRef(null);
  };

  const handleRegistrationSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = applicantName.trim();
    const trimmedPhone = applicantPhone.trim();

    if (trimmedName.length < 3) {
      setFormError('يرجى إدخال الاسم الثلاثي بشكل صحيح.');
      return;
    }

    if (!/^05\d{8}$/.test(trimmedPhone) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedPhone)) {
      setFormError('يرجى إدخال رقم جوال سعودي يبدأ بـ 05 أو بريد إلكتروني صحيح.');
      return;
    }

    if (selectedCourse) {
      const code = `AMR-${selectedCourse.id.split('-')[1]}-${Math.floor(1000 + Math.random() * 9000)}`;
      setConfirmationRef(code);
      setRegisteredCourseIds((prev) =>
        prev.includes(selectedCourse.id) ? prev : [...prev, selectedCourse.id]
      );
      setFormError('');
    }
  };

  return (
    <section id="pillars" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header + Segmented Pillar Tabs */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
            <div>
              <p className="text-xs font-medium text-emerald-900">الأقسام والبرامج التربوية</p>
              <h2
                className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                النشاط الطلابي والتوجيه والنمو المهني والتدريب
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="الأقسام التربوية بالمدرسة"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
            >
              {EDUCATIONAL_PILLARS.map((pillar) => {
                const isActive = pillar.id === activePillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-800 ${
                      isActive
                        ? 'bg-white text-emerald-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span className="tabular-nums ml-1.5 text-emerald-800">{pillar.index}.</span>
                    {pillar.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Pillar Spotlight */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-64 sm:h-80 lg:h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-200">
                <MediaFrame
                  src={activePillar.image}
                  alt={activePillar.imageAlt}
                  fallbackTitle={activePillar.title}
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#F8FAF9] border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-emerald-900 tabular-nums">
                    القسم {activePillar.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activePillar.coordinator}</span>
                </div>

                <h3 className="mt-2 text-2xl font-bold text-slate-900">{activePillar.title}</h3>
                <p className="mt-1 text-sm font-medium text-emerald-900">{activePillar.subtitle}</p>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 max-w-[65ch]">
                  {activePillar.lead}
                </p>

                {/* Objectives */}
                <div className="mt-6 pt-5 border-t border-slate-200">
                  <h4 className="text-sm font-bold text-slate-900">الأهداف التنفيذية</h4>
                  <ul className="mt-3 space-y-2.5">
                    {activePillar.objectives.map((objective) => (
                      <li key={objective} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-emerald-800 shrink-0 mt-1" aria-hidden="true" />
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Active Programs inside this pillar */}
              <div className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
                {activePillar.programs.map((program) => (
                  <div
                    key={program.name}
                    className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs text-slate-500">{program.schedule}</p>
                      <h5 className="mt-1.5 text-sm font-bold text-slate-900 leading-snug">
                        {program.name}
                      </h5>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {program.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Overview Row of All 4 Pillars */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EDUCATIONAL_PILLARS.map((pillar) => {
              const isSelected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`text-right p-5 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-800 ${
                    isSelected
                      ? 'bg-emerald-950 text-white border-emerald-950'
                      : 'bg-white text-slate-900 border-slate-200 hover:border-emerald-800/50 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-bold tabular-nums ${
                        isSelected ? 'text-emerald-200' : 'text-emerald-900'
                      }`}
                    >
                      {pillar.index}.
                    </span>
                    <ArrowLeft
                      className={`w-4 h-4 ${isSelected ? 'text-emerald-200' : 'text-slate-400'}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="mt-2 text-base font-bold">{pillar.title}</h4>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      isSelected ? 'text-emerald-100/90' : 'text-slate-600'
                    }`}
                  >
                    {pillar.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Training Courses Catalog & Registration */}
        <div id="training-courses" className="pt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
            <div>
              <p className="text-xs font-medium text-emerald-900">برامج التطوير والتأهيل</p>
              <h3 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900">
                الدورات التدريبية المتاحة للتسجيل
              </h3>
            </div>

            <div
              role="group"
              aria-label="تصفية الدورات التدريبية"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start md:self-auto"
            >
              {(['الجميع', 'الطلاب', 'المعلمون'] as AudienceFilter[]).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setAudienceFilter(filter)}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-800 ${
                    audienceFilter === filter
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCourses.map((course) => {
              const isRegistered = registeredCourseIds.includes(course.id);
              return (
                <article
                  key={course.id}
                  className="bg-[#F8FAF9] border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-emerald-900">الفئة: {course.audience}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{course.hours}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.location}</span>
                    </div>

                    <h4 className="mt-2 text-lg font-bold text-slate-900">{course.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <div className="text-xs text-slate-600 space-y-0.5">
                      <p className="font-medium text-slate-800">{course.date}</p>
                      <p className="tabular-nums">
                        {course.presenter} · المقاعد المتبقية: {course.seatsRemaining}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => openRegistrationModal(course)}
                      className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-800 ${
                        isRegistered
                          ? 'bg-emerald-100 text-emerald-950 border border-emerald-300 hover:bg-emerald-200'
                          : 'bg-emerald-900 text-white hover:bg-emerald-800'
                      }`}
                    >
                      {isRegistered ? 'تم تأكيد التسجيل' : 'سجل في الدورة'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Course Registration Modal */}
      {selectedCourse && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-lg">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500">
                  التسجيل الإلكتروني · {selectedCourse.hours}
                </p>
                <h3 id="course-modal-title" className="mt-1 text-lg font-bold text-slate-900">
                  {selectedCourse.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="إغلاق نافذة التسجيل"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {confirmationRef ? (
              <div className="mt-6 space-y-4">
                <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-lg space-y-2">
                  <p className="text-sm font-bold text-emerald-950">
                    تم استلام طلب التسجيل بنجاح
                  </p>
                  <p className="text-sm text-emerald-900 leading-relaxed">
                    تم تسجيل <span className="font-semibold">{applicantName}</span> في دورة «
                    {selectedCourse.title}» المقامة في {selectedCourse.location}.
                  </p>
                  <p className="text-xs font-semibold text-emerald-800 tabular-nums pt-1">
                    رقم المرجع: {confirmationRef} · الموعد: {selectedCourse.date}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors cursor-pointer"
                >
                  إغلاق
                </button>
              </div>
            ) : (
              <form onSubmit={handleRegistrationSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="reg-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                    الاسم الثلاثي
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="مثال: خالد بن عبدالله السبيعي"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800"
                  />
                </div>

                <div>
                  <label htmlFor="reg-role" className="block text-sm font-medium text-slate-800 mb-1.5">
                    الصفة
                  </label>
                  <select
                    id="reg-role"
                    value={applicantRole}
                    onChange={(e) => setApplicantRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800"
                  >
                    <option value="طالب في المدرسة">طالب في المدرسة</option>
                    <option value="معلم بالمدرسة">معلم بالمدرسة</option>
                    <option value="ولي أمر">ولي أمر</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="reg-phone" className="block text-sm font-medium text-slate-800 mb-1.5">
                    رقم الجوال أو البريد الإلكتروني
                  </label>
                  <input
                    id="reg-phone"
                    type="text"
                    required
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                    placeholder="05XXXXXXXX أو name@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-800 tabular-nums"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCourse(null)}
                    className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-900 rounded-lg hover:bg-emerald-800 transition-colors cursor-pointer"
                  >
                    تأكيد التسجيل
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
