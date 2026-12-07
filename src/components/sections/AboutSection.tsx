import React from 'react';
import { siteConfig } from '../../config/site';
import { skillCategories } from '../../content/skills';
import { useLanguage } from '../../i18n/LanguageContext';

export const AboutSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section
      id="about"
      aria-label="About Guilherme Banha and technical competencies"
      className="relative py-24 sm:py-36 px-4 sm:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Narrative Editorial Block */}
      <div className="mb-12 sm:mb-16">
        <div className="doppelrand-shell rounded-3xl p-2 sm:p-2.5 transition-all duration-300 shadow-sm">
          <div
            data-sculpture-mask="about-narrative"
            className="doppelrand-core rounded-[calc(1.5rem-0.375rem)] p-8 sm:p-12 lg:p-14 bg-white/95 dark:bg-[#11141A]/95 backdrop-blur-md transition-colors duration-200"
          >
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] text-[#1F2226] dark:text-[#F3F4F6] leading-[1.12] mb-8 max-w-4xl transition-colors duration-200">
              {t.about.headline}
            </h2>

            <div className="space-y-6 text-base sm:text-lg lg:text-xl text-[#4B5563] dark:text-[#CBD5E1] leading-relaxed max-w-3xl">
              <p className="text-[#1F2226] dark:text-[#F3F4F6] font-medium leading-relaxed transition-colors duration-200">
                {t.about.lead}
              </p>
              <p className="text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed transition-colors duration-200">
                {t.about.subLead}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Education & Location Bento Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-16 sm:mb-24">
        {/* Current Education */}
        <div className="doppelrand-shell rounded-3xl p-2 sm:p-2.5">
          <div className="doppelrand-core rounded-[calc(1.5rem-0.375rem)] p-6 sm:p-8 bg-white/95 dark:bg-[#11141A]/95 backdrop-blur-sm h-full flex flex-col justify-between transition-colors duration-200">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="block text-xs font-mono uppercase tracking-widest text-[#9CA3AF] dark:text-[#6B7280]">
                  {t.about.educationTitle}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#F2F4F7] dark:bg-[#181C24] text-[#1F2226] dark:text-[#F3F4F6] border border-[#EAECEF] dark:border-[#262B35]">
                  Active
                </span>
              </div>
              <p className="text-lg sm:text-xl font-semibold text-[#1F2226] dark:text-[#F3F4F6] leading-snug">
                {siteConfig.personal.education[lang]}
              </p>
            </div>

            <div className="pt-4 border-t border-[#EAECEF] dark:border-[#262B35] mt-6 flex items-center justify-between text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF]">
              <span>Degree Track</span>
              <span className="text-[#1F2226] dark:text-[#F3F4F6] font-medium">BSc Informatics Eng.</span>
            </div>
          </div>
        </div>

        {/* Location & Context */}
        <div className="doppelrand-shell rounded-3xl p-2 sm:p-2.5">
          <div className="doppelrand-core rounded-[calc(1.5rem-0.375rem)] p-6 sm:p-8 bg-white/95 dark:bg-[#11141A]/95 backdrop-blur-sm h-full flex flex-col justify-between transition-colors duration-200">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="block text-xs font-mono uppercase tracking-widest text-[#9CA3AF] dark:text-[#6B7280]">
                  {t.about.locationTitle}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#F2F4F7] dark:bg-[#181C24] text-[#1F2226] dark:text-[#F3F4F6] border border-[#EAECEF] dark:border-[#262B35]">
                  Portugal
                </span>
              </div>
              <p className="text-lg sm:text-xl font-semibold text-[#1F2226] dark:text-[#F3F4F6] leading-snug">
                {siteConfig.personal.location.city}, {siteConfig.personal.location.country}
              </p>
            </div>

            <div className="pt-4 border-t border-[#EAECEF] dark:border-[#262B35] mt-6 flex items-center justify-between text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF]">
              <span>Coordinates</span>
              <span className="text-[#1F2226] dark:text-[#F3F4F6] font-medium">{siteConfig.personal.location.coordinates}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Skills Showcase */}
      <div>
        <div data-sculpture-mask="about-skills" className="max-w-2xl mb-8 sm:mb-10">
          <h3 className="text-2xl sm:text-4xl font-semibold text-[#1F2226] dark:text-[#F3F4F6] tracking-tight mb-3 transition-colors duration-200">
            {t.about.skillsTitle}
          </h3>
          <p className="text-sm sm:text-base text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed transition-colors duration-200">
            {t.about.skillsSubtext}
          </p>
        </div>

        {/* 12-Column Symmetrical Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {skillCategories.map((category) => {
            const colSpan = 'md:col-span-6';

            return (
              <div key={category.id} className={`${colSpan} doppelrand-shell rounded-3xl p-2 sm:p-2.5 flex flex-col`}>
                <div className="doppelrand-core rounded-[calc(1.5rem-0.375rem)] p-6 sm:p-7 bg-white/95 dark:bg-[#11141A]/95 backdrop-blur-sm flex flex-col flex-1 justify-between transition-colors duration-200">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-lg sm:text-xl font-semibold text-[#1F2226] dark:text-[#F3F4F6] tracking-tight">
                        {category.name[lang]}
                      </h4>
                      <span className="text-xs font-mono text-[#9CA3AF] dark:text-[#6B7280]">
                        {category.skills.length} techs
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#9CA3AF] mb-5 leading-relaxed">
                      {category.description[lang]}
                    </p>
                  </div>

                  {/* Badges Container */}
                  <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-[#EAECEF] dark:border-[#262B35]">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="px-3 py-1.5 rounded-full text-xs font-mono bg-[#F9FAFB] dark:bg-[#181C24] text-[#374151] dark:text-[#E2E8F0] border border-[#EAECEF] dark:border-[#262B35] hover:border-[#1F2226] dark:hover:border-[#F3F4F6] transition-colors"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
