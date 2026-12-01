import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  imgClassName?: string;
}

export function MediaFrame({
  src,
  alt,
  fallbackTitle = 'مدرسة متوسطة عمرو بن العاص بالهفوف',
  className = '',
  imgClassName = 'w-full h-full object-cover',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-slate-100 via-emerald-50/40 to-slate-200 flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-emerald-900 mb-3">
          <Building2 className="w-6 h-6" />
        </div>
        <p className="text-sm font-semibold text-slate-800">{fallbackTitle}</p>
        <p className="text-xs text-slate-500 mt-1">الإدارة العامة للتعليم بالأحساء</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
