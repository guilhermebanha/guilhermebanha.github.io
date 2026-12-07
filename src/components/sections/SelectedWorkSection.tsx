import React from 'react';
import type { Project } from '../../content/projects';
import { projects } from '../../content/projects';
import { useLanguage } from '../../i18n/LanguageContext';
import { ArrowUpRight, GithubIcon } from '../ui/Icons';

interface SelectedWorkSectionProps {
  onSelectProject: (project: Project) => void;
}

const SHOW_PROJECTS_PLACEHOLDER = true;

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({ onSelectProject }) => {
  const { lang, t } = useLanguage();

  return (
    <section
      id="work"
      aria-label="Selected projects and technical work"
      className="relative pt-6 sm:pt-10 pb-24 sm:pb-36 px-4 sm:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Section Header */}
      <div data-sculpture-mask="work-header" className="max-w-2xl mb-12 sm:mb-16">
        <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#1F2226] dark:text-[#F3F4F6] leading-tight mb-4 transition-colors duration-200">
          {t.work.headline}
        </h2>
        <p className="text-base sm:text-lg text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed transition-colors duration-200">
          {t.work.subheadline}
        </p>
      </div>

      {SHOW_PROJECTS_PLACEHOLDER ? (
        <div className="doppelrand-shell rounded-3xl p-2 sm:p-2.5">
          <div className="doppelrand-core rounded-[calc(1.5rem-0.375rem)] px-6 py-16 sm:py-24 bg-white/95 dark:bg-[#11141A]/95 backdrop-blur-sm flex flex-col items-center justify-center text-center transition-colors duration-200">
            <h3 className="text-xl sm:text-3xl font-mono font-semibold tracking-widest uppercase text-[#1F2226] dark:text-[#F3F4F6] mb-3">
              {t.work.placeholderTitle}
            </h3>
            <p className="text-sm sm:text-base text-[#6B7280] dark:text-[#9CA3AF] max-w-md leading-relaxed">
              {t.work.placeholderSubtitle}
            </p>
          </div>
        </div>
      ) : (
        /* Projects Grid: Asymmetric Bento Architecture */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {projects.map((project, index) => {
          const isPrimary = project.isGenuine;
          const colSpan = isPrimary ? 'lg:col-span-8' : 'lg:col-span-4';

          return (
            <div
              key={project.id}
              className={`${colSpan} group relative doppelrand-shell rounded-3xl p-2 sm:p-2.5 transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}
            >
              <div className="doppelrand-core rounded-[calc(1.5rem-0.375rem)] p-6 sm:p-8 h-full flex flex-col justify-between bg-white dark:bg-[#11141A] relative overflow-hidden transition-colors duration-200">
                {/* Visual subtle geometric watermarks for cards */}
                <div className="absolute top-0 right-0 p-6 pointer-events-none opacity-5 dark:opacity-10 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity">
                  <span className="text-8xl font-mono font-bold text-[#1F2226] dark:text-white">0{index + 1}</span>
                </div>

                {/* Top Info */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#F2F4F7] dark:bg-[#181C24] text-[#6B7280] dark:text-[#9CA3AF] border border-[#EAECEF] dark:border-[#262B35]">
                      {project.category[lang]}
                    </span>
                    <span className="text-xs font-mono text-[#9CA3AF] dark:text-[#6B7280]">
                      [{project.year}]
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#1F2226] dark:text-[#F3F4F6] tracking-tight mb-3 group-hover:text-black dark:group-hover:text-white transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed mb-6">
                    {project.shortDescription[lang]}
                  </p>
                </div>

                {/* Bottom Metadata & Actions */}
                <div className="pt-6 border-t border-[#EAECEF] dark:border-[#262B35]">
                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#F9FAFB] dark:bg-[#161920] text-[#4B5563] dark:text-[#CBD5E1] border border-[#EAECEF] dark:border-[#262B35]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-end gap-2">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-full border border-[#EAECEF] dark:border-[#262B35] hover:border-[#1F2226] dark:hover:border-[#F3F4F6] hover:bg-[#F2F4F7] dark:hover:bg-[#181C24] flex items-center justify-center text-[#1F2226] dark:text-[#F3F4F6] transition-all cursor-pointer"
                        aria-label={t.work.sourceCode}
                      >
                        <GithubIcon size={16} />
                      </a>
                    )}

                    <button
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-[#1F2226] dark:bg-[#F3F4F6] text-white dark:text-[#11141A] hover:bg-[#33383F] dark:hover:bg-white transition-all cursor-pointer shadow-xs active:scale-95"
                    >
                      <span>{t.work.viewDetails}</span>
                      <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      )}
    </section>
  );
};
