import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

interface SculptureFallbackProps {
  className?: string;
}

export const SculptureFallback: React.FC<SculptureFallbackProps> = ({ className = '' }) => {
  const { t } = useLanguage();

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden pointer-events-none select-none ${className}`}
      role="img"
      aria-label="Abstract procedural silver sculpture fallback"
    >
      <svg
        className="w-full max-w-[560px] h-auto opacity-75 animate-pulse"
        style={{ animationDuration: '6s' }}
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="silverGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#E7E8EA" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#DDE7EC" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="silverGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#DDE7EC" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#B8BDC4" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Guilloche harmonic contours */}
        {[...Array(9)].map((_, i) => {
          const offset = i * 14;
          const scale = 1 - i * 0.045;
          return (
            <path
              key={i}
              d={`M ${180 + offset} 120 C ${380 - offset} 180, ${480 + offset * 0.5} 320, ${340 - offset} 480 C ${220 + offset} 520, ${120 - offset * 0.5} 360, ${180 + offset} 120 Z`}
              stroke={i % 2 === 0 ? "url(#silverGrad1)" : "url(#silverGrad2)"}
              strokeWidth={1.5 + (i % 3) * 0.5}
              fill="none"
              transform={`scale(${scale}) translate(${offset * 1.5}, ${offset * 0.8})`}
              opacity={0.85 - i * 0.08}
            />
          );
        })}

        <circle cx="300" cy="300" r="140" stroke="rgba(221, 231, 236, 0.4)" strokeDasharray="3 6" fill="none" />
        <circle cx="300" cy="300" r="80" stroke="rgba(184, 189, 196, 0.25)" fill="none" />
      </svg>

      <div className="sr-only">
        {t.webglFallback.title}: {t.webglFallback.description}
      </div>
    </div>
  );
};
