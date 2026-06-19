import React, { useState } from 'react';
import { CustomConfig } from './types';
import { CustomizerPanel } from './components/CustomizerPanel';
import { SplashView } from './components/SplashView';
import { ExportPanel } from './components/ExportPanel';
import { DesignConcepts } from './components/DesignConcepts';
import { 
  Waves, 
  Settings, 
  Smartphone, 
  BookOpen, 
  FileCode, 
  Award,
  Globe,
  Clock,
  ExternalLink,
  Github
} from 'lucide-react';

export default function App() {
  const [config, setConfig] = useState<CustomConfig>({
    brandTitle: 'Smart fish feeder',
    brandSubtitle: 'with app scheduling',
    brandTagline: 'automated feeding for tilapia farms and fish ponds',
    appVersion: 'v1.0.0',
    themeId: 'dark-forest',
    logoStyle: 'logo-v2',
    loaderStyle: 'pulse-dots',
    techChips: ['Precision Feed', 'RTC Scheduler', 'Calibrated', 'Eco-Balanced'],
  });

  const [activeRightTab, setActiveRightTab] = useState<'exports' | 'specifications'>('exports');

  return (
    <div className="min-h-screen bg-[#fafaf6] text-slate-800 flex flex-col font-sans">
      
      {/* 1. TOP BRANDING NAV HEADER */}
      <header className="bg-white border-b border-gray-100 py-5 px-6 shrink-0 shadow-xs z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-600 rounded-2xl text-white shadow-md shadow-emerald-600/15">
              <Waves className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black text-gray-900 tracking-tight leading-none">
                  Smart Fish Feeder Design Lab
                </h1>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full capitalize">
                  Version 1.0 & 2.0 specs
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1.5 font-medium leading-none">
                Interactive Branding, Splash Screen Customizer & Multi-Platform Exporter
              </p>
            </div>
          </div>

          {/* Connected Context Parameters Bar */}
          <div className="flex flex-wrap items-center gap-3 md:gap-4 text-[11px] text-gray-400 font-semibold md:self-center">
            <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-150">
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              <span>Pond Cluster: Uganda Tilapia Pilot</span>
            </div>
            <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-150">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              <span>Local Target: UTC +3 Hours</span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. MAIN BENTO GRID LAYOUT */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 overflow-y-auto">
        
        {/* LEFT COLUMN: BRAND COCKPIT / FORM CONTROLS (lg:col-span-4) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-white px-5 py-3.5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
              <h2 className="text-xs font-black uppercase text-gray-400 tracking-widest leading-none">Config Workspace</h2>
              <span className="text-[11px] text-gray-500 font-medium block mt-1">Configure layout inputs</span>
            </div>
            <Settings className="w-4 h-4 text-gray-400 animate-spin" style={{ animationDuration: '6s' }} />
          </div>

          <div className="flex-1 overflow-y-auto max-h-[calc(100vh-250px)] pr-1">
            <CustomizerPanel 
              config={config} 
              onChange={setConfig} 
            />
          </div>
        </div>

        {/* CENTER COLUMN: INTERACTIVE DEVICE EMULATOR (lg:col-span-4) */}
        <div className="lg:col-span-4 flex flex-col items-center gap-4">
          <div className="bg-white px-5 py-3.5 rounded-2xl border border-gray-100 shadow-sm w-full flex items-center justify-between">
            <div>
              <h2 className="text-xs font-black uppercase text-gray-400 tracking-widest leading-none">High-Fi Emulator</h2>
              <span className="text-[11px] text-gray-500 font-medium block mt-1">Simulate interactive boots</span>
            </div>
            <Smartphone className="w-4 h-4 text-emerald-600" />
          </div>

          <div className="flex-1 flex items-center justify-center w-full min-h-[500px]">
            <SplashView 
              config={config} 
            />
          </div>
        </div>

        {/* RIGHT COLUMN: CODE EXPORTERS & DESIGN BOOKLET (lg:col-span-4) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          
          {/* Section Selector Tab Row */}
          <div className="bg-white p-1 rounded-2xl border border-gray-100 shadow-sm grid grid-cols-2 gap-1">
            <button
              onClick={() => setActiveRightTab('exports')}
              className={`py-2 px-3 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition ${
                activeRightTab === 'exports'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <FileCode className="w-4 h-4" />
              Code Exporters
            </button>

            <button
              onClick={() => setActiveRightTab('specifications')}
              className={`py-2 px-3 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition ${
                activeRightTab === 'specifications'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Design Concept Book
            </button>
          </div>

          {/* Dynamic Tab Body */}
          <div className="flex-1 overflow-y-auto max-h-[calc(100vh-250px)] pr-1">
            {activeRightTab === 'exports' ? (
              <ExportPanel 
                config={config} 
              />
            ) : (
              <DesignConcepts 
                config={config} 
              />
            )}
          </div>

        </div>

      </main>

      {/* 3. humble status footer */}
      <footer className="bg-white border-t border-gray-100 py-3.5 px-6 shrink-0 mt-auto text-center text-xs text-gray-400 font-semibold flex flex-col sm:flex-row items-center justify-between max-w-7xl w-full mx-auto">
        <span className="text-[11px]">
          Smart Fish Feeder Mobile Unit · Built for Ugandan Tilapia Aquaculture Farms
        </span>
        <span className="text-[10px] font-mono tracking-wider mt-1.5 sm:mt-0">
          Real-Time Clock (DS3231 RTC) + Secure REST backend + Mobile Client Sync
        </span>
      </footer>

    </div>
  );
}
