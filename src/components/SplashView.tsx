import React, { useState, useEffect } from 'react';
import { 
  Wifi, 
  Clock, 
  Calendar, 
  RotateCw, 
  TrendingUp, 
  Sliders, 
  AlertCircle, 
  Sparkles,
  CheckCircle,
  Smartphone,
  ChevronRight,
  Droplet,
  Thermometer,
  Shield,
  Activity,
  Check,
  Download,
  Lock,
  Unlock,
  QrCode,
  FileText,
  RefreshCw,
  AlertTriangle,
  Plus,
  Home,
  Settings,
  Info,
  Database,
  Server,
  Signal
} from 'lucide-react';
import { ThemeConfig, CustomConfig, ThemeId } from '../types';
import { LogoSvg } from './LogoVariants';
import {
  DeviceHealthScreen,
  RefillPredictionScreen,
  CooldownLockScreen,
  SyncStatusScreen,
  OnboardingScreen,
  QrPairScreen,
  ExportLogScreen,
  MultiPondScreen,
  MenuScreen,
  BottomNavBar
} from './ExtraScreens';

export const themeConfigs: Record<ThemeId, ThemeConfig> = {
  'dark-forest': {
    id: 'dark-forest',
    name: 'Forest Abundance (Dark)',
    colors: {
      primary: '#1B4332',
      secondary: '#2D6A4F',
      accent: '#C9A84C',
      background: '#1B4332',
      textMain: '#FFFFFF',
      textMuted: '#D8F3DC',
    },
    description: 'Inspired by pristine tilapia ponds and Uganda forestry. Deep pine greens with royal gold accents.',
  },
  'light-cream': {
    id: 'light-cream',
    name: 'Eco-Clean Pure (Light)',
    colors: {
      primary: '#1B4332',
      secondary: '#D8F3DC',
      accent: '#C9A84C',
      background: '#FDFBF4',
      textMain: '#1B4332',
      textMuted: '#5F8A6E',
    },
    description: 'Crisp, clean agricultural linen theme. Emphasizes organic wellness, fresh water, and aeration.',
  },
  'cyber-blue': {
    id: 'cyber-blue',
    name: 'Telematic Ocean (Dark)',
    colors: {
      primary: '#0B132B',
      secondary: '#1C2541',
      accent: '#38BDF8',
      background: '#0B132B',
      textMain: '#FFFFFF',
      textMuted: '#94A3B8',
    },
    description: 'Modern electrical engineering feel. Highlights wireless sensor telemetry and automatic scheduling.',
  },
  'earth-sunset': {
    id: 'earth-sunset',
    name: 'Sunset Harvest (Warm)',
    colors: {
      primary: '#7F4F24',
      secondary: '#EDE0D4',
      accent: '#E65F2B',
      background: '#FCF8F2',
      textMain: '#4A2810',
      textMuted: '#8F6A50',
    },
    description: 'Earthy, dry soils and warm sunset orange of rural Uganda aquaculture clusters.',
  },
  'minimal-navy': {
    id: 'minimal-navy',
    name: 'Sovereign Navy (Modern)',
    colors: {
      primary: '#0F172A',
      secondary: '#1E293B',
      accent: '#F59E0B',
      background: '#0F172A',
      textMain: '#FFFFFF',
      textMuted: '#94A3B8',
    },
    description: 'Sophisticated grid-lined corporate tech style with minimal, high-contrast gold guidelines.',
  },
};

interface SplashViewProps {
  config: CustomConfig;
}

export const SplashView: React.FC<SplashViewProps> = ({ config }) => {
  const [bootProgress, setBootProgress] = useState(0);
  const [isBooting, setIsBooting] = useState(false);
  const [isBooted, setIsBooted] = useState(false);
  const [bubbles, setBubbles] = useState<{ id: number; left: number; delay: number; size: number }[]>([]);
  const [activeTab, setActiveTab] = useState<'splash' | 'dashboard' | 'device-health' | 'refill-prediction' | 'cooldown-lock' | 'sync-status' | 'onboarding' | 'qr-pair' | 'export-log' | 'multi-pond' | 'menu'>('splash');
  
  // Extra interactive mock states for selected screens:
  const [firmwareState, setFirmwareState] = useState<'idle' | 'updating' | 'updated'>('idle');
  const [refillReminderSet, setRefillReminderSet] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState(167);
  const [exportState, setExportState] = useState<'idle' | 'generating' | 'downloading' | 'completed'>('idle');
  const [selectedFormat, setSelectedFormat] = useState<'CSV' | 'PDF' | 'Excel'>('CSV');
  const [includeFeeds, setIncludeFeeds] = useState(true);
  const [includeTelemetry, setIncludeTelemetry] = useState(true);
  const [includeWater, setIncludeWater] = useState(true);
  const [includeOffline, setIncludeOffline] = useState(true);
  const [includeLogs, setIncludeLogs] = useState(false);
  const [customPondName, setCustomPondName] = useState('Pond C feeder');
  const [isClaimed, setIsClaimed] = useState(false);
  
  const [customPondsList, setCustomPondsList] = useState([
    { id: 1, name: 'Pond A', feeder: 'Feeder #001', food: '67%', nextFeed: '12 PM', temp: '24°C', status: 'online' as const },
    { id: 2, name: 'Pond B', feeder: 'Feeder #002', food: '—', nextFeed: 'Last: 8h', temp: '—', status: 'offline' as const },
    { id: 3, name: 'Pond C', feeder: 'Feeder #003', food: '19%', nextFeed: '5 PM', temp: '23°C', status: 'online' as const },
  ]);

  // Keep a ticking cooldown countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setCooldownSeconds(prev => {
        if (prev <= 1) return 167; // loop back to feel realistic
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  const [mockFeeds, setMockFeeds] = useState([
    { id: 1, time: '08:00 AM', portion: '15g (Medium)', days: 'Mon, Wed, Fri', enabled: true },
    { id: 2, time: '12:30 PM', portion: '20g (Large)', days: 'Daily', enabled: true },
    { id: 3, time: '05:30 PM', portion: '10g (Small)', days: 'Daily', enabled: false },
  ]);
  const [foodLevel, setFoodLevel] = useState(78);
  const [lastFeedLog, setLastFeedLog] = useState<{ time: string; source: string; status: string }[]>([
    { time: 'Today, 08:00 AM', source: 'Scheduled Sync', status: 'Success (15g)' },
    { time: 'Yesterday, 05:30 PM', source: 'Manual Override', status: 'Success (10g)' },
    { time: 'Yesterday, 12:30 PM', source: 'Scheduled Sync', status: 'Success (20g)' },
  ]);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState('');

  const activeTheme = themeConfigs[config.themeId];
  const { colors } = activeTheme;

  // Generate random bubble configurations
  useEffect(() => {
    const list = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 4,
      size: Math.random() * 5 + 3,
    }));
    setBubbles(list);
  }, [config.themeId]);

  // Handle simulated machine boot
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isBooting) {
      setBootProgress(0);
      setIsBooted(false);
      const startTime = Date.now();
      const duration = 2500; // 2.5 seconds boot

      const updateProgress = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min((elapsed / duration) * 100, 100);
        setBootProgress(Math.round(progress));

        if (progress < 100) {
          timer = setTimeout(updateProgress, 30);
        } else {
          setIsBooting(false);
          setIsBooted(true);
          // Auto switch to mobile dashboard screen
          setTimeout(() => {
            setActiveTab('dashboard');
          }, 400);
        }
      };
      timer = setTimeout(updateProgress, 30);
    }
    return () => clearTimeout(timer);
  }, [isBooting]);

  const triggerBootSequence = () => {
    setActiveTab('splash');
    setIsBooting(true);
  };

  const handleFeedNow = () => {
    // Show manual feed animation
    setNotificationMsg('⚡ Command Sent: Dispensing 15g feed now...');
    setShowNotification(true);
    setTimeout(() => {
      setFoodLevel(prev => Math.max(prev - 2, 4));
      setLastFeedLog(prev => [
        { time: 'Just Now', source: 'Feed Now Button', status: 'Dispensed (15g)' },
        ...prev
      ]);
      setNotificationMsg('✅ Feed Successful. Cooldown safety lock active.');
      setTimeout(() => setShowNotification(false), 2500);
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center">
      {/* Simulation Controls above emulator */}
      <div className="mb-4 flex flex-col gap-2 justify-center z-10 w-full max-w-sm">
        <div className="flex gap-2">
          <button
            onClick={triggerBootSequence}
            disabled={isBooting}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg shadow-sm transition disabled:opacity-50"
            id="btn-simulate-boot"
          >
            <RotateCw className={`w-3.5 h-3.5 ${isBooting ? 'animate-spin' : ''}`} />
            {isBooting ? `Splash Booting (${bootProgress}%)` : 'Play Splash Sequence'}
          </button>
        </div>

        <div className="w-full relative">
          <select
            id="emulator-screen-select"
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value as any)}
            className="w-full px-3 py-1.5 text-xs font-bold bg-slate-800 hover:bg-slate-750 border border-slate-700 text-white rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
          >
            <optgroup label="Branding & Core Splash">
              <option value="splash">⚡ Splash Screen (Default - Logo {config.logoStyle})</option>
              <option value="dashboard">📱 Primary Feed Dashboard</option>
            </optgroup>
            <optgroup label="New High-Fidelity Flutter Screens">
              <option value="device-health">🏥 1. Device Health Report</option>
              <option value="refill-prediction">⚖️ 2. Refill Prediction & Level</option>
              <option value="cooldown-lock">🔒 3. Cooldown Safety Lock</option>
              <option value="sync-status">🔄 4. Live Sync Status / Layers</option>
              <option value="onboarding">👋 5. Onboarding Welcome Screen</option>
              <option value="qr-pair">📷 6. QR Device Pairing / Claim</option>
              <option value="export-log">📄 7. Feed Log Export Panel</option>
              <option value="multi-pond">🐟 8. Multi-Pond Live Overview</option>
            </optgroup>
          </select>
        </div>
      </div>

      {/* Sleek Mobile Device Container */}
      <div 
        className="relative w-[280px] h-[580px] rounded-[48px] bg-slate-900 shadow-2xl p-3 border-[6px] border-slate-800 transition-all duration-300"
        style={{
          boxShadow: `0 25px 50px -12px ${colors.primary}40, 0 0 0 1px ${colors.accent}20`
        }}
      >
        {/* Phone Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-50 flex items-center justify-center">
          <div className="w-12 h-1 bg-slate-900 rounded-full mb-1"></div>
          <div className="w-2.5 h-2.5 bg-slate-900 rounded-full mb-1 ml-2"></div>
        </div>

        {/* Screen Content Wrapper */}
        <div className="relative w-full h-full rounded-[38px] overflow-hidden select-none flex flex-col font-sans transition-colors duration-500 bg-white">
          
          {/* Custom Status Bar */}
          <div 
            className="h-7 px-5 pt-1.5 flex justify-between items-center z-50 text-[10px] font-bold shrink-0"
            style={{ 
              color: (activeTab === 'splash' || activeTab === 'onboarding') ? colors.textMuted : '#334155',
              backgroundColor: (activeTab === 'splash' || activeTab === 'onboarding') ? colors.background : '#f8fafc',
              transition: 'all 0.5s'
            }}
          >
            <span>08:14 UTC</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] tracking-wider opacity-90">LTE</span>
              <Wifi className="w-3 h-3" />
            </div>
          </div>

          {/* ACTIVE SCREEN: SPLASH */}
          {activeTab === 'splash' && (
            <div 
              className="absolute inset-0 pt-7 flex flex-col items-center justify-between z-10 transition-all duration-500"
              style={{ backgroundColor: colors.background }}
            >
              {/* Dynamic rising water bubbles (Water reservoir ecosystem vibe) */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                {bubbles.map((bub) => (
                  <div
                    key={bub.id}
                    className="absolute rounded-full opacity-10 animate-float"
                    style={{
                      left: `${bub.left}%`,
                      width: `${bub.size}px`,
                      height: `${bub.size}px`,
                      backgroundColor: colors.accent,
                      bottom: '-10px',
                      animationDelay: `${bub.delay}s`,
                      animationDuration: `${5 + bub.size}s`,
                      animationIterationCount: 'infinite'
                    }}
                  />
                ))}
              </div>

              {/* Decorative Background Circles */}
              <div 
                className="absolute w-48 h-48 rounded-full blur-2xl z-0 pointer-events-none brightness-110 opacity-15"
                style={{ 
                  backgroundColor: colors.accent,
                  top: '15%',
                  left: '-10%'
                }}
              />
              <div 
                className="absolute w-36 h-36 rounded-full blur-2xl z-0 pointer-events-none brightness-110 opacity-10"
                style={{ 
                  backgroundColor: colors.secondary,
                  bottom: '30%',
                  right: '-10%'
                }}
              />

              {/* Grid line layer representing telemetry mapping (for modern navy/cyber styles) */}
              {(config.themeId === 'minimal-navy' || config.themeId === 'cyber-blue') && (
                <div className="absolute inset-0 opacity-[0.03] z-0 pointer-events-none bg-grid" />
              )}

              {/* TOP ZONE: Subtitle badge */}
              <div className="mt-8 z-10 text-center flex flex-col items-center">
                <div 
                  className="px-2.5 py-0.5 rounded-full text-[9px] font-semibold tracking-wider font-mono uppercase bg-opacity-10 border border-opacity-20"
                  style={{ 
                    backgroundColor: colors.accent, 
                    color: colors.accent,
                    borderColor: colors.accent
                  }}
                >
                  Aquaculture Feeder System
                </div>
              </div>

              {/* MIDDLE ZONE: Logo & Central Branding */}
              <div className="z-10 flex flex-col items-center justify-center px-4 text-center">
                
                {/* Simulated custom logo */}
                <div 
                  className="p-4 rounded-full transition-transform duration-700 flex items-center justify-center bg-opacity-5"
                  style={{ 
                    backgroundColor: colors.accent,
                    boxShadow: `0 10px 25px -5px ${colors.primary}60, 0 0 0 1px ${colors.accent}15`
                  }}
                >
                  <LogoSvg 
                    styleId={config.logoStyle} 
                    primary={colors.primary} 
                    secondary={colors.secondary} 
                    accent={colors.accent} 
                    size={80} 
                  />
                </div>

                {/* Primary Brand Typography */}
                <h1 
                  className="mt-6 text-xl tracking-tight leading-none text-balance font-extrabold"
                  style={{ color: colors.textMain }}
                >
                  {config.brandTitle || 'Smart fish feeder'}
                </h1>

                <p 
                  className="mt-1.5 text-[10px] font-bold tracking-widest uppercase opacity-90"
                  style={{ color: colors.accent }}
                >
                  {config.brandSubtitle || 'with app scheduling'}
                </p>

                <p 
                  className="mt-4 text-[10px] leading-relaxed max-w-[200px] font-medium"
                  style={{ color: colors.textMuted }}
                >
                  {config.brandTagline || 'automated feeding for tilapia farms and fish ponds'}
                </p>

                {/* Tech specifications chips */}
                <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {config.techChips.map((chip) => (
                    <span 
                      key={chip}
                      className="text-[8px] px-2 py-0.5 rounded font-bold uppercase transition"
                      style={{ 
                        border: `1.5px solid ${colors.accent}40`,
                        color: colors.accent,
                        backgroundColor: `${colors.background}35`
                      }}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              {/* BOTTOM ZONE: Water levels, Loading status, credentials */}
              <div className="w-full relative z-10 flex flex-col items-center">
                
                {/* Optional Water layout effect */}
                {config.themeId !== 'minimal-navy' && (
                  <div className="w-full h-20 relative overflow-hidden pointer-events-none select-none opacity-80 mt-[-20px] mb-2">
                    {/* Double stacked vector waves */}
                    <svg className="absolute bottom-0 w-full h-16" viewBox="0 0 280 60" preserveAspectRatio="none">
                      <path 
                        d="M0 30 Q70 15 140 30 T280 30 L280 60 L0 60 Z" 
                        fill={colors.accent} 
                        opacity="0.15" 
                        className="animate-wave-slow"
                      />
                      <path 
                        d="M0 35 Q70 20 140 35 T280 35 L280 60 L0 60 Z" 
                        fill={colors.accent} 
                        opacity="0.25"
                        className="animate-wave-fast"
                      />
                    </svg>

                    {/* Fish silhouettes floating gracefully deep down */}
                    <div className="absolute inset-0 flex justify-around items-end pb-3">
                      <svg width="24" height="12" viewBox="0 0 24 12" className="animate-swim opacity-40" style={{ animationDelay: '0s' }}>
                        <ellipse cx="12" cy="6" rx="8" ry="3" fill={colors.accent} />
                        <path d="M4 6 L0 3 L0 9 Z" fill={colors.accent} />
                      </svg>
                      <svg width="18" height="9" viewBox="0 0 18 9" className="animate-swim opacity-35" style={{ animationDelay: '1.5.s' }}>
                        <ellipse cx="9" cy="4.5" rx="6" ry="2" fill={colors.accent} />
                        <path d="M3 4.5 L0 2 L0 7 Z" fill={colors.accent} />
                      </svg>
                    </div>
                  </div>
                )}

                {/* Real interactive Loader */}
                <div className="w-full px-8 pb-8 flex flex-col items-center">
                  {config.loaderStyle === 'progress' && (
                    <div className="w-full flex flex-col items-center gap-1.5">
                      <div className="w-2/3 h-1 bg-opacity-20 rounded-full overflow-hidden" style={{ backgroundColor: colors.textMuted }}>
                        <div 
                          className="h-full rounded-full transition-all duration-300" 
                          style={{
                            backgroundColor: colors.accent,
                            width: isBooting ? `${bootProgress}%` : '55%'
                          }}
                        />
                      </div>
                      <span className="text-[8px] font-bold tracking-widest uppercase" style={{ color: colors.textMuted }}>
                        {isBooting ? `Synchronizing schedule ${bootProgress}%` : 'Feeder ready'}
                      </span>
                    </div>
                  )}

                  {config.loaderStyle === 'pulse-dots' && (
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="flex gap-1.5 justify-center py-2">
                        <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: colors.accent, animationDelay: '0ms' }} />
                        <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: colors.accent, animationDelay: '150ms' }} />
                        <div className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: colors.accent, animationDelay: '300ms' }} />
                      </div>
                      <span className="text-[8px] font-mono tracking-widest opacity-60" style={{ color: colors.textMuted }}>
                        SYSTEM CONTROLLER ACTIVE
                      </span>
                    </div>
                  )}

                  {config.loaderStyle === 'accent-bar' && (
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-8 h-0.5 rounded-full" style={{ backgroundColor: colors.accent }} />
                      <span className="text-[9px] tracking-wide" style={{ color: colors.textMuted }}>
                        {config.appVersion}
                      </span>
                    </div>
                  )}

                  {/* Copyright and signature */}
                  <div className="mt-4 text-[7px] font-mono tracking-widest opacity-40 uppercase" style={{ color: colors.textMuted }}>
                    {config.appVersion} · AGRI-INTEGRATION NODE
                  </div>
                </div>

              </div>

            </div>
          )}


          {/* ACTIVE SCREEN: FUNCTIONAL DEVICE DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="absolute inset-0 pt-7 flex flex-col bg-slate-50 text-slate-800 z-15 overflow-hidden">
              <div className="flex-1 overflow-y-auto">
              
              {/* Internal In-App Notification Toast */}
              {showNotification && (
                <div className="absolute top-8 left-3 right-3 p-2.5 rounded-xl bg-slate-900 text-white text-[9px] font-semibold flex items-center gap-2 z-50 animate-bounce shadow-xl border border-slate-700">
                  <span className="text-amber-400">⚡</span>
                  <div>{notificationMsg}</div>
                </div>
              )}

              {/* Header */}
              <div className="bg-white border-b border-slate-100 px-4 py-3 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-2">
                  <div className="p-1 pb-1 rounded-lg" style={{ backgroundColor: `${colors.primary}12` }}>
                    <LogoSvg 
                      styleId={config.logoStyle} 
                      primary={colors.primary} 
                      secondary={colors.secondary} 
                      accent={colors.accent} 
                      size={20} 
                    />
                  </div>
                  <div>
                    <h3 className="text-[11px] font-bold tracking-tight text-slate-900 leading-none">Feeder Main Node</h3>
                    <span className="text-[8px] font-mono text-emerald-600 font-bold flex items-center gap-1.5 mt-0.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                      ONLINE · CALIBRATOR SYNC
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-1 text-[8px] text-slate-400 font-bold bg-slate-100 px-2 py-0.5 rounded-full">
                  <span>94% Wi-Fi</span>
                </div>
              </div>

              {/* Feed Status Summary */}
              <div className="p-3 grid grid-cols-2 gap-2">
                
                <div className="bg-white p-2.5 rounded-xl border border-slate-100 flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <Droplet className="w-4 h-4 text-indigo-500" />
                  </div>
                  <div>
                    <span className="text-[8px] text-slate-400 font-bold block leading-none">Hopper food</span>
                    <span className="text-xs font-extrabold text-slate-800 leading-none mt-1 block">{foodLevel}%</span>
                    <span className="text-[7px] text-slate-400 font-medium">~7 days remaining</span>
                  </div>
                </div>

                <div className="bg-white p-2.5 rounded-xl border border-slate-100 flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                    <Thermometer className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div>
                    <span className="text-[8px] text-slate-400 font-bold block leading-none">Fish Temp</span>
                    <span className="text-xs font-extrabold text-slate-800 leading-none mt-1 block">26.4°C</span>
                    <span className="text-[7px] text-emerald-600 font-bold">Optimal Range</span>
                  </div>
                </div>

              </div>

              {/* QUICK FEED CTA BOX */}
              <div className="mx-3 mb-3 p-3 rounded-xl text-white flex flex-col justify-between" style={{ backgroundColor: colors.primary }}>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-wider opacity-80 font-bold">Autonomous Control</h4>
                    <p className="text-xs font-extrabold mt-0.5">Instant Feed Trigger</p>
                  </div>
                  <div className="p-1 rounded bg-white bg-opacity-20 text-white text-[8px] font-mono">
                    DS3231 RTC
                  </div>
                </div>
                
                <p className="text-[8.5px] opacity-75 mt-2 leading-relaxed">
                  Taps trigger the micro-servo rotational motor. Portion sizes map directly to pre-stored calibration curves.
                </p>

                <div className="mt-3 flex gap-2">
                  <button 
                    onClick={handleFeedNow}
                    className="flex-1 py-1.5 rounded-lg text-[9px] font-bold flex items-center justify-center gap-1 shadow-sm transition hover:scale-[1.02] active:scale-[0.98]"
                    style={{ backgroundColor: colors.accent, color: colors.primary }}
                  >
                    <Sliders className="w-3 h-3" />
                    Feed Now 15g
                  </button>
                </div>
              </div>

              {/* FEED SCHEDULES SETTING SECTION */}
              <div className="px-3">
                <div className="flex justify-between items-center mb-1.5 px-0.5">
                  <h4 className="text-[9px] uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    Feed Schedules
                  </h4>
                  <span className="text-[8px] font-bold text-amber-600">Local Cache: Active</span>
                </div>

                <div className="flex flex-col gap-1.5">
                  {mockFeeds.map((feed) => (
                    <div key={feed.id} className="bg-white p-2 rounded-xl border border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-1.5 h-1.5 rounded-full" 
                          style={{ backgroundColor: feed.enabled ? colors.accent : '#94a3b8' }}
                        />
                        <div>
                          <p className="text-[9.5px] font-black text-slate-800">{feed.time}</p>
                          <span className="text-[7.5px] text-slate-400 font-bold block mt-0.5">{feed.days} · {feed.portion}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1.5">
                        <button 
                          onClick={() => {
                            setMockFeeds(prev => prev.map(f => f.id === feed.id ? { ...f, enabled: !f.enabled } : f));
                          }}
                          className={`w-7 h-4 rounded-full p-0.5 transition-colors duration-300 ${feed.enabled ? 'bg-emerald-500' : 'bg-slate-200'}`}
                        >
                          <div className={`w-3 h-3 rounded-full bg-white transition-transform duration-300 ${feed.enabled ? 'translate-x-3' : 'translate-x-0'}`} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RECENT FEED LOGS */}
              <div className="p-3">
                <h4 className="text-[9px] uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1 mb-1.5">
                  <Activity className="w-3 h-3 text-slate-400" />
                  Recent Dispense History
                </h4>
                
                <div className="bg-white rounded-xl border border-slate-100 overflow-hidden divide-y divide-slate-50">
                  {lastFeedLog.map((log, index) => (
                    <div key={index} className="p-2 flex items-center justify-between text-[8px]">
                      <div>
                        <span className="font-bold text-slate-800 text-[8.5px]">{log.source}</span>
                        <span className="text-slate-400 block mt-0.5 font-medium">{log.time}</span>
                      </div>
                      <span className="font-mono font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                        {log.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Telemetry alert locks */}
              <div className="px-3 pb-6 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-indigo-500" />
                <span className="text-[7.5px] font-semibold text-slate-400">
                  Anti-doublefeeding cooldown safety lock validated
                </span>
              </div>

              </div>
              <BottomNavBar active="home" setActiveTab={setActiveTab} />
            </div>
          )}

          {activeTab === 'menu' && <MenuScreen colors={colors} config={config} setActiveTab={setActiveTab} />}

          {activeTab === 'device-health' && <DeviceHealthScreen colors={colors} config={config} setActiveTab={setActiveTab} />}
          {activeTab === 'refill-prediction' && <RefillPredictionScreen colors={colors} config={config} setActiveTab={setActiveTab} />}
          {activeTab === 'cooldown-lock' && <CooldownLockScreen colors={colors} config={config} setActiveTab={setActiveTab} />}
          {activeTab === 'sync-status' && <SyncStatusScreen colors={colors} config={config} setActiveTab={setActiveTab} />}
          {activeTab === 'onboarding' && <OnboardingScreen colors={colors} config={config} setActiveTab={setActiveTab} />}
          {activeTab === 'qr-pair' && <QrPairScreen colors={colors} config={config} setActiveTab={setActiveTab} />}
          {activeTab === 'export-log' && <ExportLogScreen colors={colors} config={config} setActiveTab={setActiveTab} />}
          {activeTab === 'multi-pond' && <MultiPondScreen colors={colors} config={config} setActiveTab={setActiveTab} />}

        </div>
      </div>
    </div>
  );
};
