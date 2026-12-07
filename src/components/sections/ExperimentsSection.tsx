import React, { useState } from 'react';
import type { SculptureParameters } from '../../config/site';
import { siteConfig } from '../../config/site';
import { useLanguage } from '../../i18n/LanguageContext';
import { RotateCcw, Sparkles } from '../ui/Icons';

interface ExperimentsSectionProps {
  parameters: SculptureParameters;
  onChangeParameters: (newParams: SculptureParameters) => void;
}

export const ExperimentsSection: React.FC<ExperimentsSectionProps> = ({
  parameters,
  onChangeParameters,
}) => {
  const { t } = useLanguage();
  const [activePreset, setActivePreset] = useState<string>('ethereal');

  const applyPreset = (presetName: 'ethereal' | 'flow' | 'stillness') => {
    setActivePreset(presetName);
    onChangeParameters(siteConfig.sculpturePresets[presetName]);
  };

  const handleSliderChange = (key: keyof SculptureParameters, value: number) => {
    setActivePreset('custom');
    onChangeParameters({
      ...parameters,
      [key]: value,
    });
  };

  const handleReset = () => {
    applyPreset('ethereal');
  };

  return (
    <section
      id="experiments"
      aria-label="Generative fluid sculpture laboratory and controls"
      className="relative py-24 sm:py-36 px-4 sm:px-8 max-w-7xl mx-auto z-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Context & Technical Statement */}
        <div data-sculpture-mask="experiments-header" className="lg:col-span-5 max-w-xl">
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#1F2226] dark:text-[#F3F4F6] leading-tight mb-4 transition-colors duration-200">
            {t.experiments.title}
          </h2>

          <p className="text-base sm:text-lg text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed mb-6 transition-colors duration-200">
            {t.experiments.description}
          </p>
        </div>

        {/* Right Column: Studio Control Console */}
        <div className="lg:col-span-7">
          <div className="doppelrand-shell rounded-3xl p-2 sm:p-2.5 shadow-xl">
            <div className="doppelrand-core rounded-[calc(1.5rem-0.375rem)] p-6 sm:p-8 bg-white dark:bg-[#11141A] transition-colors duration-200">
              {/* Console Header */}
              <div className="flex items-center justify-end pb-5 border-b border-[#EAECEF] dark:border-[#262B35]">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#1F2226] dark:hover:text-[#F3F4F6] hover:bg-[#F2F4F7] dark:hover:bg-[#181C24] transition-all cursor-pointer border border-[#EAECEF] dark:border-[#262B35]"
                  title={t.experiments.resetButton}
                >
                  <RotateCcw size={12} />
                  <span>{t.experiments.resetButton}</span>
                </button>
              </div>

              {/* Presets Row */}
              <div className="py-6 border-b border-[#EAECEF] dark:border-[#262B35]">
                <span className="block text-[11px] font-mono uppercase tracking-wider text-[#9CA3AF] dark:text-[#6B7280] mb-3">
                  {t.experiments.presetsTitle}
                </span>

                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {(['ethereal', 'flow', 'stillness'] as const).map((presetKey) => {
                    const isActive = activePreset === presetKey;
                    const labels = {
                      ethereal: t.experiments.presetEthereal,
                      flow: t.experiments.presetFlow,
                      stillness: t.experiments.presetStillness,
                    };

                    return (
                      <button
                        key={presetKey}
                        type="button"
                        onClick={() => applyPreset(presetKey)}
                        className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-medium transition-all duration-150 cursor-pointer ${
                          isActive
                            ? 'bg-[#1F2226] dark:bg-[#F3F4F6] text-white dark:text-[#11141A] shadow-xs'
                            : 'bg-[#F9FAFB] dark:bg-[#161922] text-[#4B5563] dark:text-[#CBD5E1] border border-[#EAECEF] dark:border-[#262B35] hover:border-[#1F2226] dark:hover:border-[#F3F4F6]'
                        }`}
                      >
                        <Sparkles size={12} className={isActive ? 'text-white/80 dark:text-[#11141A]/80' : 'text-[#9CA3AF]'} />
                        <span className="truncate">{labels[presetKey]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sliders Grid */}
              <div className="py-6 space-y-6">
                {/* 1. Wave Intensity */}
                <div>
                  <div className="flex justify-between items-center text-xs font-mono mb-2">
                    <span className="text-[#4B5563] dark:text-[#CBD5E1] font-medium">{t.experiments.waveIntensity}</span>
                    <span className="text-[#1F2226] dark:text-[#F3F4F6] font-semibold">{parameters.waveIntensity.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1.5"
                    step="0.05"
                    value={parameters.waveIntensity}
                    onChange={(e) => handleSliderChange('waveIntensity', parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-[#EAECEF] dark:bg-[#262B35] rounded-lg appearance-none cursor-pointer accent-[#1F2226] dark:accent-[#F3F4F6]"
                    aria-label={t.experiments.waveIntensity}
                  />
                </div>

                {/* 2. Deformation Amplitude */}
                <div>
                  <div className="flex justify-between items-center text-xs font-mono mb-2">
                    <span className="text-[#4B5563] dark:text-[#CBD5E1] font-medium">{t.experiments.deformationAmplitude}</span>
                    <span className="text-[#1F2226] dark:text-[#F3F4F6] font-semibold">{parameters.deformationAmplitude.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1.2"
                    step="0.05"
                    value={parameters.deformationAmplitude}
                    onChange={(e) => handleSliderChange('deformationAmplitude', parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-[#EAECEF] dark:bg-[#262B35] rounded-lg appearance-none cursor-pointer accent-[#1F2226] dark:accent-[#F3F4F6]"
                    aria-label={t.experiments.deformationAmplitude}
                  />
                </div>

                {/* 3. Light Intensity */}
                <div>
                  <div className="flex justify-between items-center text-xs font-mono mb-2">
                    <span className="text-[#4B5563] dark:text-[#CBD5E1] font-medium">{t.experiments.lightIntensity}</span>
                    <span className="text-[#1F2226] dark:text-[#F3F4F6] font-semibold">{parameters.lightIntensity.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.4"
                    max="2.0"
                    step="0.05"
                    value={parameters.lightIntensity}
                    onChange={(e) => handleSliderChange('lightIntensity', parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-[#EAECEF] dark:bg-[#262B35] rounded-lg appearance-none cursor-pointer accent-[#1F2226] dark:accent-[#F3F4F6]"
                    aria-label={t.experiments.lightIntensity}
                  />
                </div>

                {/* 4. Animation Speed */}
                <div>
                  <div className="flex justify-between items-center text-xs font-mono mb-2">
                    <span className="text-[#4B5563] dark:text-[#CBD5E1] font-medium">{t.experiments.animationSpeed}</span>
                    <span className="text-[#1F2226] dark:text-[#F3F4F6] font-semibold">{parameters.animationSpeed.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.05"
                    max="1.5"
                    step="0.05"
                    value={parameters.animationSpeed}
                    onChange={(e) => handleSliderChange('animationSpeed', parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-[#EAECEF] dark:bg-[#262B35] rounded-lg appearance-none cursor-pointer accent-[#1F2226] dark:accent-[#F3F4F6]"
                    aria-label={t.experiments.animationSpeed}
                  />
                </div>
              </div>

              {/* Console Footer */}
              <div className="pt-4 border-t border-[#EAECEF] dark:border-[#262B35] flex items-center text-[11px] font-mono text-[#9CA3AF] dark:text-[#6B7280]">
                <span>{t.experiments.touchHint}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
