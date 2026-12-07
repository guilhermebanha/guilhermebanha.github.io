import React from 'react';
import { siteConfig } from '../../config/site';
import { useLanguage } from '../../i18n/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[#EAECEF] dark:border-[#262B35] bg-white dark:bg-[#0A0B0E] py-12 px-4 sm:px-8 z-10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF]">
        <div>
          <div className="flex items-center gap-2 text-[#1F2226] dark:text-[#F3F4F6] font-semibold tracking-wider mb-1">
            <span className="w-2 h-2 rounded-full bg-[#1F2226] dark:bg-[#F3F4F6]" />
            <span>{siteConfig.personal.wordmark}</span>
          </div>
          <p className="text-[11px] text-[#9CA3AF] dark:text-[#6B7280]">
            {t.footer.colophon}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
          <span className="text-[11px] text-[#9CA3AF] dark:text-[#6B7280]">
            {t.footer.coordinates}
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            className="text-xs font-mono text-[#1F2226] dark:text-[#F3F4F6] hover:underline cursor-pointer"
          >
            {t.footer.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
};
