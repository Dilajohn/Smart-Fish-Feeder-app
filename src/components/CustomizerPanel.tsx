import React from 'react';
import { ThemeId, LogoStyleId, LoaderStyleId, CustomConfig } from '../types';
import { themeConfigs } from './SplashView';
import { logoDescriptions, LogoSvg } from './LogoVariants';
import { 
  Type, 
  Palette, 
  Sparkles, 
  Cpu, 
  Loader, 
  Check, 
  Layers
} from 'lucide-react';

interface CustomizerPanelProps {
  config: CustomConfig;
  onChange: (updater: (prev: CustomConfig) => CustomConfig) => void;
}

const PRESET_CHIPS = ['Precision Feed', 'RTC Scheduler', 'Calibrated', 'Eco-Balanced', 'Offline Cache', 'Multi-Device Sync', 'Aeration Alert', 'Telemetry Hub'];

export const CustomizerPanel: React.FC<CustomizerPanelProps> = ({ config, onChange }) => {
  const updateField = (field: keyof CustomConfig, value: any) => {
    onChange((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleChip = (chip: string) => {
    onChange((prev) => {
      const active = prev.techChips.includes(chip);
      const updated = active 
        ? prev.techChips.filter(c => c !== chip)
        : [...prev.techChips, chip];
      return { ...prev, techChips: updated };
    });
  };

  return (
    <div className="flex flex-col gap-6 p-1">
      {/* 1. BRAND TYPOGRAPHY */}
      <section className="bg-white p-4.5 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5 mb-4">
          <Type className="w-4.5 h-4.5 text-emerald-600" />
          Brand Messaging
        </h3>
        
        <div className="flex flex-col gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1.5">
              App Display Name
            </label>
            <input
              type="text"
              value={config.brandTitle}
              onChange={(e) => updateField('brandTitle', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-gray-800 transition"
              placeholder="e.g. Smart fish feeder"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1.5">
              App Subheading
            </label>
            <input
              type="text"
              value={config.brandSubtitle}
              onChange={(e) => updateField('brandSubtitle', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-gray-800 transition"
              placeholder="e.g. with app scheduling"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1.5">
              Tagline / Mission Bullet
            </label>
            <textarea
              value={config.brandTagline}
              onChange={(e) => updateField('brandTagline', e.target.value)}
              rows={2}
              className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-gray-800 transition resize-none leading-relaxed"
              placeholder="Describe the application mission..."
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1.5">
              Credits & Build info
            </label>
            <input
              type="text"
              value={config.appVersion}
              onChange={(e) => updateField('appVersion', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-gray-800 transition font-mono"
            />
          </div>
        </div>
      </section>

      {/* 2. LOGO SELECTION */}
      <section className="bg-white p-4.5 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5 mb-1">
          <Sparkles className="w-4.5 h-4.5 text-emerald-600" />
          Logo Vector Selection
        </h3>
        <p className="text-[11px] text-gray-400 mb-4 font-medium">
          Choose a vectorized concept that reflects the project’s technical aspects.
        </p>

        <div className="grid grid-cols-1 gap-3">
          {(Object.keys(logoDescriptions) as LogoStyleId[]).map((logoId) => {
            const logoInfo = logoDescriptions[logoId];
            const active = config.logoStyle === logoId;
            const curColors = themeConfigs[config.themeId].colors;

            return (
              <button
                key={logoId}
                onClick={() => updateField('logoStyle', logoId)}
                className={`p-3 rounded-xl border text-left flex items-start gap-3 transition-all duration-300 ${
                  active 
                    ? 'border-emerald-600 bg-emerald-50/20 shadow-sm ring-1 ring-emerald-500/10' 
                    : 'border-gray-100 bg-gray-50/30 hover:bg-gray-50 hover:border-gray-200'
                }`}
              >
                <div 
                  className="p-1.5 rounded-lg bg-white shadow-sm shrink-0 border border-gray-100"
                  style={{ backgroundColor: curColors.primary === '#FFFFFF' ? '#f8fafc' : '#ffffff' }}
                >
                  <LogoSvg 
                    styleId={logoId} 
                    primary={curColors.primary} 
                    secondary={curColors.secondary} 
                    accent={curColors.accent} 
                    size={38} 
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-gray-800 truncate block">
                      {logoInfo.name}
                    </span>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>}
                  </div>
                  <span className="text-[10px] text-gray-400 block mt-0.5 leading-normal">
                    {logoInfo.desc}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. THEME SELECTION */}
      <section className="bg-white p-4.5 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5 mb-1">
          <Palette className="w-4.5 h-4.5 text-emerald-600" />
          Color Aesthetics
        </h3>
        <p className="text-[11px] text-gray-400 mb-4 font-medium">
          Select customized presets representing natural resources or technical telemetry.
        </p>

        <div className="flex flex-col gap-2.5">
          {(Object.keys(themeConfigs) as ThemeId[]).map((thmId) => {
            const thm = themeConfigs[thmId];
            const active = config.themeId === thmId;

            return (
              <button
                key={thmId}
                onClick={() => updateField('themeId', thmId)}
                className={`p-3 rounded-xl border text-left flex justify-between items-center transition-all ${
                  active 
                    ? 'border-emerald-600 bg-emerald-50/10 ring-1 ring-emerald-500/10' 
                    : 'border-gray-100 hover:bg-gray-50 hover:border-gray-200'
                }`}
              >
                <div>
                  <span className="text-[11px] font-bold text-gray-800 block">
                    {thm.name}
                  </span>
                  <span className="text-[9.5px] text-gray-400 block mt-0.5 max-w-[170px] truncate">
                    {thm.description}
                  </span>
                </div>

                {/* Color swatches */}
                <div className="flex gap-1 shrink-0 bg-gray-50 border border-gray-200 p-1.5 rounded-lg">
                  <div className="w-3.5 h-3.5 rounded-full border border-black/5" style={{ backgroundColor: thm.colors.primary }} title="Primary" />
                  <div className="w-3.5 h-3.5 rounded-full border border-black/5" style={{ backgroundColor: thm.colors.accent }} title="Accent" />
                  <div className="w-3.5 h-3.5 rounded-full border border-black/5" style={{ backgroundColor: thm.colors.background }} title="Background" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. TECH CHIPS CONFIG */}
      <section className="bg-white p-4.5 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5 mb-1">
          <Cpu className="w-4.5 h-4.5 text-emerald-600" />
          Active Capabilities
        </h3>
        <p className="text-[11px] text-gray-400 mb-3.5 font-medium">
          Choose which product capabilities are highlighted during initial power-up.
        </p>

        <div className="flex flex-wrap gap-1.5">
          {PRESET_CHIPS.map((chip) => {
            const isSelected = config.techChips.includes(chip);
            return (
              <button
                key={chip}
                onClick={() => toggleChip(chip)}
                className={`text-[10px] px-2.5 py-1 rounded-lg border font-semibold uppercase tracking-wider transition ${
                  isSelected 
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm-button' 
                    : 'border-gray-100 bg-gray-50 hover:bg-gray-100 hover:border-gray-300 text-gray-500'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. LOADER DISPLAY */}
      <section className="bg-white p-4.5 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5 mb-3.5">
          <Loader className="w-4.5 h-4.5 text-emerald-600" />
          Splash loader mechanism
        </h3>

        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'progress', label: 'Progress bar' },
            { id: 'pulse-dots', label: 'Bouncing dots' },
            { id: 'accent-bar', label: 'Version only' }
          ].map((ld) => {
            const active = config.loaderStyle === ld.id;
            return (
              <button
                key={ld.id}
                onClick={() => updateField('loaderStyle', ld.id as LoaderStyleId)}
                className={`py-2 px-1 text-center rounded-xl border text-[10px] font-bold block truncate transition-all ${
                  active 
                    ? 'border-emerald-600 bg-emerald-50/10 text-emerald-700 font-extrabold' 
                    : 'border-gray-100 hover:bg-gray-50 text-gray-500'
                }`}
              >
                {ld.label}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
