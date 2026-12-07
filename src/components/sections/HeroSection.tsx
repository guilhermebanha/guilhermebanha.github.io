import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Button } from '../ui/Button';
import { ArrowUpRight, Mail } from '../ui/Icons';

interface HeroSectionProps {
  onExploreClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick }) => {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      aria-label="Introduction and personal statement"
      className="relative min-h-[75dvh] sm:min-h-[80dvh] w-full flex flex-col justify-center pt-28 sm:pt-36 pb-8 sm:pb-12 px-4 sm:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Top / Center Editorial Typography Block */}
      <div data-sculpture-mask="hero-text" className="max-w-2xl lg:max-w-3xl flex flex-col items-start">
        {/* Main Editorial Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.035em] text-[#1F2226] dark:text-[#F3F4F6] leading-[1.08] mb-6 sm:mb-8 transition-colors duration-200">
          {t.hero.headline}
        </h1>

        {/* Supporting Copy */}
        <p className="text-base sm:text-lg lg:text-xl text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed max-w-xl mb-8 sm:mb-10 font-normal transition-colors duration-200">
          {t.hero.supporting}
        </p>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <Button
            variant="primary"
            onClick={onExploreClick}
            icon={<ArrowUpRight size={15} />}
            className="text-sm px-6 py-3"
          >
            {t.hero.primaryCta}
          </Button>

          <Button
            variant="secondary"
            as="a"
            href="#contact"
            icon={<Mail size={15} />}
            className="text-sm px-6 py-3"
          >
            {t.hero.secondaryCta}
          </Button>
        </div>
      </div>
    </section>
  );
};
