import React, { useState } from 'react';
import { siteConfig } from '../../config/site';
import { useLanguage } from '../../i18n/LanguageContext';
import { Button } from '../ui/Button';
import { ArrowUpRight, CheckIcon, CopyIcon, GithubIcon, LinkedinIcon, Mail } from '../ui/Icons';

export const ContactSection: React.FC = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact and communication channels"
      className="relative py-24 sm:py-36 px-4 sm:px-8 max-w-7xl mx-auto z-10"
    >
      <div className="max-w-3xl">
        {/* Headline & Supporting Copy */}
        <div data-sculpture-mask="contact-header" className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] text-[#1F2226] dark:text-[#F3F4F6] leading-tight mb-6 transition-colors duration-200">
            {t.contact.headline}
          </h2>

          <p className="text-base sm:text-xl text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed transition-colors duration-200">
            {t.contact.subheadline}
          </p>
        </div>

        {/* Contact Bento Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {/* Direct Email Card */}
          <div className="doppelrand-shell rounded-2xl p-2">
            <div className="doppelrand-core rounded-[calc(1rem-0.375rem)] p-6 bg-white dark:bg-[#11141A] h-full flex flex-col justify-between transition-colors duration-200">
              <div>
                <span className="block text-xs font-mono uppercase tracking-widest text-[#9CA3AF] dark:text-[#6B7280] mb-2">
                  {t.contact.emailLabel}
                </span>
                <a
                  href={`mailto:${siteConfig.personal.email}`}
                  className="text-base sm:text-lg font-semibold text-[#1F2226] dark:text-[#F3F4F6] hover:underline break-all"
                >
                  {siteConfig.personal.email}
                </a>
              </div>

              <div className="flex items-center gap-2 mt-6 pt-4 border-t border-[#EAECEF] dark:border-[#262B35]">
                <Button
                  variant="primary"
                  as="a"
                  href={`mailto:${siteConfig.personal.email}`}
                  icon={<Mail size={14} />}
                  className="text-xs py-2 px-4"
                >
                  {t.contact.sendEmailBtn}
                </Button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-full border border-[#EAECEF] dark:border-[#262B35] hover:border-[#1F2226] dark:hover:border-[#F3F4F6] hover:bg-[#F2F4F7] dark:hover:bg-[#181C24] text-[#4B5563] dark:text-[#CBD5E1] transition-all cursor-pointer"
                  title={copied ? t.contact.copiedBtn : t.contact.copyBtn}
                  aria-label={copied ? t.contact.copiedBtn : t.contact.copyBtn}
                >
                  {copied ? <CheckIcon size={16} className="text-emerald-600 dark:text-emerald-400" /> : <CopyIcon size={16} />}
                </button>
              </div>
            </div>
          </div>

          {/* Social Links Card */}
          <div className="doppelrand-shell rounded-2xl p-2">
            <div className="doppelrand-core rounded-[calc(1rem-0.375rem)] p-6 bg-white dark:bg-[#11141A] h-full flex flex-col justify-between transition-colors duration-200">
              <div>
                <span className="block text-xs font-mono uppercase tracking-widest text-[#9CA3AF] dark:text-[#6B7280] mb-2">
                  {t.contact.networkLabel}
                </span>
                <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">
                  Open repositories and professional networking channels.
                </p>
              </div>

              <div className="flex flex-col gap-2 mt-6 pt-4 border-t border-[#EAECEF] dark:border-[#262B35]">
                <a
                  href={siteConfig.personal.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-[#F2F4F7] dark:hover:bg-[#181C24] text-xs font-mono text-[#1F2226] dark:text-[#F3F4F6] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <GithubIcon size={14} />
                    <span>github.com/guilhermebanha</span>
                  </span>
                  <ArrowUpRight size={12} className="text-[#9CA3AF]" />
                </a>

                <a
                  href={siteConfig.personal.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-[#F2F4F7] dark:hover:bg-[#181C24] text-xs font-mono text-[#1F2226] dark:text-[#F3F4F6] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <LinkedinIcon size={14} />
                    <span>{`linkedin.com/in/${siteConfig.personal.linkedin.username}`}</span>
                  </span>
                  <ArrowUpRight size={12} className="text-[#9CA3AF]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
