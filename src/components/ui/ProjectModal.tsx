import React from 'react';
import type { Project } from '../../content/projects';
import { useLanguage } from '../../i18n/LanguageContext';
import { Button } from './Button';
import { ArrowUpRight, GithubIcon, Sparkles, XIcon } from './Icons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { lang, t } = useLanguage();

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-[#1F2226]/30 dark:bg-black/60 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        data-lenis-prevent
        className="relative w-full max-w-2xl doppelrand-shell rounded-3xl p-2 sm:p-2.5 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
      >
        <div className="doppelrand-core rounded-[calc(1.5rem-0.375rem)] p-6 sm:p-8 bg-white dark:bg-[#11141A] transition-colors duration-200">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#EAECEF] dark:border-[#262B35]">
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#F2F4F7] dark:bg-[#181C24] text-[#1F2226] dark:text-[#F3F4F6] border border-[#EAECEF] dark:border-[#262B35]">
                <Sparkles size={12} className="text-[#6B7280] dark:text-[#9CA3AF]" />
                {project.category[lang]}
              </span>
              <span className="text-xs font-mono text-[#9CA3AF] dark:text-[#6B7280]">[{project.year}]</span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#1F2226] dark:hover:text-[#F3F4F6] hover:bg-[#F2F4F7] dark:hover:bg-[#181C24] transition-colors focus-visible:outline-2 focus-visible:outline-[#1F2226] dark:focus-visible:outline-[#F3F4F6]"
              aria-label={t.work.closeModal}
            >
              <XIcon size={18} />
            </button>
          </div>

          {/* Title & Description */}
          <div className="py-6">
            <h2
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-semibold text-[#1F2226] dark:text-[#F3F4F6] tracking-tight mb-3"
            >
              {project.title}
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-[#4B5563] dark:text-[#CBD5E1] mb-6">
              {project.shortDescription[lang]}
            </p>

            {/* Extended narrative if present */}
            {project.fullDescription && (
              <div className="space-y-4 text-sm leading-relaxed text-[#6B7280] dark:text-[#9CA3AF] mb-8 pb-6 border-b border-[#EAECEF] dark:border-[#262B35]">
                {project.fullDescription[lang].map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            )}

            {/* Technical Specifications */}
            {project.specDetails && (
              <div className="mb-8">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF] dark:text-[#6B7280] mb-3">
                  {t.work.keySpecs}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.specDetails[lang].map((spec, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-[#F9FAFB] dark:bg-[#161922] border border-[#EAECEF] dark:border-[#262B35] flex flex-col justify-center"
                    >
                      <span className="text-[10px] font-mono uppercase text-[#9CA3AF] dark:text-[#6B7280]">{spec.label}</span>
                      <span className="text-xs font-mono font-medium text-[#1F2226] dark:text-[#F3F4F6] mt-0.5">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technology tags */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF] dark:text-[#6B7280] mb-3">
                {t.work.technologies}
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-full text-xs font-mono bg-[#F2F4F7] dark:bg-[#181C24] text-[#1F2226] dark:text-[#F3F4F6] border border-[#EAECEF] dark:border-[#262B35]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Actions Footer */}
          <div className="pt-4 border-t border-[#EAECEF] dark:border-[#262B35] flex items-center justify-end">
            <div className="flex items-center space-x-2">
              {project.repoUrl && (
                <Button
                  variant="secondary"
                  as="a"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  icon={<GithubIcon size={14} />}
                  className="text-xs py-2 px-3.5"
                >
                  {t.work.sourceCode}
                </Button>
              )}

              {project.demoUrl && (
                <Button
                  variant="primary"
                  as="a"
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  icon={<ArrowUpRight size={14} />}
                  className="text-xs py-2 px-4"
                >
                  {t.work.liveDemo}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
