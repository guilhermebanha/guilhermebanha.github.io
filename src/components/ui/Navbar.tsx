import React, { useState } from 'react';
import { siteConfig } from '../../config/site';
import { useLanguage } from '../../i18n/LanguageContext';
import { useTheme } from '../../theme/ThemeContext';
import { Button } from './Button';
import { FileText, MenuIcon, MoonIcon, SunIcon, XIcon } from './Icons';

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#work', label: t.nav.work },
    { href: '#experiments', label: t.nav.experiments },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
  ];

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 sm:pt-5 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto max-w-5xl mx-auto flex items-center justify-between px-3.5 sm:px-5 py-2.5 rounded-full bg-white/85 dark:bg-[#0A0B0E]/85 backdrop-blur-xl border border-[#EAECEF]/95 dark:border-[#262B35]/95 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.3)] transition-all duration-300"
      >
        {/* Wordmark */}
        <a
          href="#hero"
          className="flex items-center gap-2 group text-xs sm:text-sm font-semibold tracking-wider text-[#1F2226] dark:text-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-[#1F2226] dark:focus-visible:outline-[#F3F4F6] rounded-full px-2 py-1"
        >
          <span className="w-2 h-2 rounded-full bg-[#1F2226] dark:bg-[#F3F4F6] transition-transform duration-300 group-hover:scale-125" />
          <span className="font-mono text-xs sm:text-sm tracking-tight">{siteConfig.personal.wordmark}</span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 text-xs font-medium text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#1F2226] dark:hover:text-[#F3F4F6] hover:bg-[#F2F4F7] dark:hover:bg-[#181C24] rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1F2226] dark:focus-visible:outline-[#F3F4F6]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Section: Language switcher, Theme toggle & CV Download */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-1.5 sm:p-2 rounded-full border border-[#EAECEF] dark:border-[#262B35] bg-[#F2F4F7] dark:bg-[#161922] text-[#4B5563] dark:text-[#CBD5E1] hover:text-[#1F2226] dark:hover:text-[#F3F4F6] hover:bg-white dark:hover:bg-[#1E232F] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1F2226] dark:focus-visible:outline-[#F3F4F6]"
            title={t.nav.themeToggle}
            aria-label={t.nav.themeToggle}
          >
            {theme === 'light' ? (
              <MoonIcon size={14} className="text-[#4B5563]" />
            ) : (
              <SunIcon size={14} className="text-[#F3F4F6]" />
            )}
          </button>

          {/* Language Switcher Pill */}
          <div
            role="group"
            aria-label="Language selection"
            className="flex items-center p-0.5 rounded-full bg-[#F2F4F7] dark:bg-[#161922] border border-[#EAECEF] dark:border-[#262B35] text-[11px] font-mono"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-full transition-all duration-200 cursor-pointer ${
                lang === 'en'
                  ? 'bg-white dark:bg-[#252B37] text-[#1F2226] dark:text-[#F3F4F6] font-semibold shadow-xs'
                  : 'text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#1F2226] dark:hover:text-[#F3F4F6]'
              }`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('pt')}
              className={`px-2.5 py-1 rounded-full transition-all duration-200 cursor-pointer ${
                lang === 'pt'
                  ? 'bg-white dark:bg-[#252B37] text-[#1F2226] dark:text-[#F3F4F6] font-semibold shadow-xs'
                  : 'text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#1F2226] dark:hover:text-[#F3F4F6]'
              }`}
              aria-pressed={lang === 'pt'}
            >
              PT
            </button>
          </div>

          {/* Download CV Button - Always visible on desktop */}
          <div className="hidden sm:block">
            <Button
              variant="secondary"
              as="a"
              href={siteConfig.cv.filePath}
              download={siteConfig.cv.downloadFileName}
              icon={<FileText size={14} />}
              className="text-xs py-1.5 px-3.5"
            >
              {t.nav.cvButton}
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#1F2226] dark:hover:text-[#F3F4F6] hover:bg-[#F2F4F7] dark:hover:bg-[#181C24] transition-colors focus-visible:outline-2 focus-visible:outline-[#1F2226] dark:focus-visible:outline-[#F3F4F6]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
          >
            {mobileMenuOpen ? <XIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Modal Expansion Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden pointer-events-auto fixed inset-x-3 top-16 z-50 p-4 rounded-3xl bg-white/95 dark:bg-[#0E1015]/95 backdrop-blur-2xl border border-[#EAECEF] dark:border-[#262B35] shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-2 py-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className="px-4 py-3 text-sm font-medium text-[#1F2226] dark:text-[#F3F4F6] hover:bg-[#F2F4F7] dark:hover:bg-[#181C24] rounded-2xl transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-3 border-t border-[#EAECEF] dark:border-[#262B35] flex flex-col gap-2.5">
              <Button
                variant="primary"
                as="a"
                href={siteConfig.cv.filePath}
                download={siteConfig.cv.downloadFileName}
                onClick={closeMobileMenu}
                icon={<FileText size={14} />}
                className="w-full text-xs py-2.5 justify-center"
              >
                {t.nav.cvButton}
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
