import React, { useState, useEffect } from 'react';
import { 
  Home, 
  FileText, 
  Droplet, 
  Settings, 
  Check, 
  Download, 
  Lock, 
  Database, 
  Server, 
  Signal, 
  AlertCircle, 
  QrCode, 
  Calendar, 
  Wifi, 
  Thermometer, 
  Activity, 
  Info,
  AlertTriangle,
  Sliders,
  Menu
} from 'lucide-react';
import { ThemeConfig, CustomConfig } from '../types';
import { LogoSvg } from './LogoVariants';

interface ScreenProps {
  colors: ThemeConfig['colors'];
  config: CustomConfig;
  setActiveTab: (tab: any) => void;
}

// Bottom Navigation Bar Helper (Shared across all simulation layouts)
export const BottomNavBar: React.FC<{ active: string; setActiveTab: (tab: any) => void }> = ({ active, setActiveTab }) => {
  return (
    <div className="mt-auto bg-white border-t border-slate-100 flex justify-around py-1 px-0.5 shrink-0 z-20">
      <button 
        id="nav-btn-home"
        onClick={() => setActiveTab('dashboard')} 
        className={`flex flex-col items-center gap-0.5 text-[8.5px] font-bold py-1 flex-1 ${active === 'home' ? 'text-emerald-800' : 'text-slate-400 hover:text-slate-600'}`}
      >
        <Home className={`w-3.5 h-3.5 ${active === 'home' ? 'text-emerald-700' : ''}`} />
        <span>Home</span>
      </button>

      <button 
        id="nav-btn-ponds"
        onClick={() => setActiveTab('multi-pond')} 
        className={`flex flex-col items-center gap-0.5 text-[8.5px] font-bold py-1 flex-1 ${active === 'ponds' ? 'text-emerald-800' : 'text-slate-400'}`}
      >
        <Droplet className={`w-3.5 h-3.5 ${active === 'ponds' ? 'text-emerald-700' : ''}`} />
        <span>Ponds</span>
      </button>

      <button 
        id="nav-btn-refill"
        onClick={() => setActiveTab('refill-prediction')} 
        className={`flex flex-col items-center gap-0.5 text-[8.5px] font-bold py-1 flex-1 ${active === 'refill' ? 'text-emerald-800' : 'text-slate-400'}`}
      >
        <Activity className={`w-3.5 h-3.5 ${active === 'refill' ? 'text-emerald-700' : ''}`} />
        <span>Refill</span>
      </button>

      <button 
        id="nav-btn-config"
        onClick={() => setActiveTab('device-health')} 
        className={`flex flex-col items-center gap-0.5 text-[8.5px] font-bold py-1 flex-1 ${active === 'config' ? 'text-emerald-800' : 'text-slate-400'}`}
      >
        <Settings className={`w-3.5 h-3.5 ${active === 'config' ? 'text-emerald-700' : ''}`} />
        <span>Config</span>
      </button>

      <button 
        id="nav-btn-menu"
        onClick={() => setActiveTab('menu')} 
        className={`flex flex-col items-center gap-0.5 text-[8.5px] font-bold py-1 flex-1 ${active === 'menu' ? 'text-emerald-800' : 'text-slate-400'}`}
      >
        <Menu className={`w-3.5 h-3.5 ${active === 'menu' ? 'text-emerald-700' : ''}`} />
        <span>Screens</span>
      </button>
    </div>
  );
};

// 1. DEVICE HEALTH SCREEN
export const DeviceHealthScreen: React.FC<ScreenProps> = ({ colors, config, setActiveTab }) => {
  const [firmwareState, setFirmwareState] = useState<'idle' | 'updating' | 'updated'>('idle');

  return (
    <div className="absolute inset-0 pt-7 flex flex-col bg-slate-50 text-slate-800 z-15 overflow-y-auto">
      <div className="bg-white border-b border-slate-100 px-4 py-3 shrink-0 flex items-center justify-between">
        <div>
          <span className="text-[7.5px] font-bold text-slate-400 block uppercase tracking-widest font-mono">Feeder #001 · Pond A</span>
          <h3 className="text-xs font-black tracking-tight text-slate-900 leading-none mt-0.5">Device Health</h3>
        </div>
        <span className="text-[7.5px] text-slate-400 font-bold bg-slate-100 px-2 py-0.5 rounded-full">v1.2.4</span>
      </div>

      {firmwareState === 'updating' ? (
        <div className="mx-3 mt-3 p-2 rounded-xl bg-amber-50 text-amber-800 text-[8.5px] font-bold border border-amber-250/60 flex items-center gap-1.5 animate-pulse">
          <RefreshCwHelper className="w-3.5 h-3.5 text-amber-600 animate-spin shrink-0" />
          <span>Flashing firmware specs... 45%</span>
        </div>
      ) : firmwareState === 'updated' ? (
        <div className="mx-3 mt-3 p-2 rounded-xl bg-emerald-50 text-emerald-800 text-[8.5px] font-bold border border-emerald-250/60 flex items-center gap-1.5 animate-bounce">
          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>Firmware up to date (v1.3.0 stable)</span>
        </div>
      ) : (
        <div className="mx-3 mt-3 p-2 rounded-xl bg-emerald-50 text-emerald-800 text-[8.5px] font-bold border border-emerald-250/60 flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>All hardware systems operational</span>
        </div>
      )}

      <div className="px-3 pt-3 flex-1 overflow-y-auto pb-4">
        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 font-mono">Hardware Diagnostics</span>
        <div className="bg-white rounded-xl border border-slate-100 overflow-hidden divide-y divide-slate-50 text-[8.5px] mb-3">
          <div className="p-2 flex justify-between font-medium"><span className="text-slate-600">Servo Feed Motor</span><span className="bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded text-[7px]">OK</span></div>
          <div className="p-2 flex justify-between font-medium"><span className="text-slate-600">Ultrasonic Depth Sensor</span><span className="bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded text-[7px]">OK</span></div>
          <div className="p-2 flex justify-between font-medium"><span className="text-slate-600">DS3231 RTC Clock</span><span className="bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded text-[7px]">Synced</span></div>
          <div className="p-2 flex justify-between font-medium"><span className="text-slate-600">EEPROM Memory Log</span><span className="bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded text-[7px]">Written</span></div>
          <div className="p-2 flex justify-between font-medium"><span className="text-slate-600">ESP8266 WiFi Antennas</span><span className="bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded text-[7px]">Connected</span></div>
        </div>

        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 font-mono">Connectivity Telemetry</span>
        <div className="bg-white rounded-xl border border-slate-100 overflow-hidden divide-y divide-slate-50 text-[8.5px]">
          <div className="p-2 flex justify-between font-medium"><span className="text-slate-500">WiFi RSSI Strength</span><span className="text-slate-700 font-bold">-61 dBm · Excellent</span></div>
          <div className="p-2 flex justify-between font-medium"><span className="text-slate-500">Gateway Ping Time</span><span className="text-slate-700 font-mono font-bold">142 ms</span></div>
          <div className="p-2 flex justify-between font-medium"><span className="text-slate-500">Last heartbeat</span><span className="text-slate-755 font-bold">30s ago</span></div>
          <div className="p-2 flex justify-between font-medium"><span className="text-slate-500">Continuous Uptime</span><span className="text-slate-700 font-bold">3d 14h 22m</span></div>
        </div>

        <div className="bg-blue-50 p-2.5 rounded-xl border border-blue-100 text-[8.5px] text-blue-800 leading-normal mt-3">
          <p className="font-bold">Firmware v1.3.0 is Available:</p>
          <p className="mt-0.5">Increases hardware clock synchronization rates across Lake Victoria clusters.</p>
        </div>

        <div className="mt-3.5">
          <button
            onClick={() => {
              if (firmwareState === 'idle') {
                setFirmwareState('updating');
                setTimeout(() => {
                  setFirmwareState('updated');
                }, 3000);
              }
            }}
            disabled={firmwareState !== 'idle'}
            className="w-full text-center text-white font-bold py-1.5 rounded-xl text-[9.5px] transition-all hover:opacity-95 disabled:opacity-60"
            style={{ backgroundColor: colors.primary }}
          >
            {firmwareState === 'updating' ? 'Flashing firmware...' : firmwareState === 'updated' ? '✓ System Fully Patched' : 'Update Firmware Now'}
          </button>
        </div>
      </div>

      <BottomNavBar active="config" setActiveTab={setActiveTab} />
    </div>
  );
};

// 2. REFILL PREDICTION SCREEN
export const RefillPredictionScreen: React.FC<ScreenProps> = ({ colors, config, setActiveTab }) => {
  const [level, setLevel] = useState(67);
  const [reminder, setReminder] = useState(false);

  return (
    <div className="absolute inset-0 pt-7 flex flex-col bg-slate-50 text-slate-800 z-15 overflow-y-auto">
      <div className="bg-white border-b border-slate-100 px-4 py-3 shrink-0 flex items-center justify-between">
        <div>
          <span className="text-[7.5px] font-bold text-slate-400 block uppercase tracking-widest font-mono">Food Management</span>
          <h3 className="text-xs font-black tracking-tight text-slate-900 leading-none mt-0.5">Refill Prediction</h3>
        </div>
        <span className="text-[7.5px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">Active</span>
      </div>

      <div className="p-3 flex-1 overflow-y-auto pb-4">
        {/* Ring Gauge display */}
        <div className="bg-white rounded-xl border border-slate-100 p-2.5 text-center flex flex-col items-center shadow-xs">
          <span className="text-[8px] text-slate-400 font-bold block mb-1 font-mono uppercase">Interactive Food Quantity</span>
          <div className="relative w-16 h-16 my-1">
            <svg width="64" height="64" viewBox="0 0 64 64" className="mx-auto">
              <circle cx="32" cy="32" r="28" fill="none" stroke="#E2E8F0" strokeWidth="5"></circle>
              <circle cx="32" cy="32" r="28" fill="none" stroke={colors.primary} strokeWidth="5"
                strokeDasharray="176"
                strokeDashoffset={176 - (176 * level) / 100}
                strokeLinecap="round"
                className="transition-all duration-500"
              ></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center font-bold">
              <span className="text-sm font-black text-slate-800">{level}%</span>
            </div>
          </div>
          <input 
            type="range" 
            min="1" 
            max="100" 
            value={level} 
            onChange={(e) => setLevel(Number(e.target.value))}
            className="w-2/3 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 mt-1" 
          />
          <span className="text-[8.5px] text-slate-500 font-semibold block mt-1 select-none">~{(level * 0.035).toFixed(1)} kg remains in hopper</span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-2 mt-3 text-[8.5px]">
          <div className="bg-white p-2 rounded-xl border border-slate-150">
            <span className="text-[7.5px] text-slate-400 font-bold block uppercase tracking-wider font-mono">Days Left</span>
            <span className="text-xs font-black text-slate-800 block mt-0.5">{Math.max(1, Math.round(level * 0.14))} Days</span>
            <span className="text-[7px] text-slate-400">until starvation</span>
          </div>
          <div className="bg-white p-2 rounded-xl border border-slate-150">
            <span className="text-[7.5px] text-slate-400 font-bold block uppercase tracking-wider font-mono">Daily intake</span>
            <span className="text-xs font-black text-slate-800 block mt-0.5">268g</span>
            <span className="text-[7px] text-slate-400">daily mean use</span>
          </div>
          <div className="bg-white p-2 rounded-xl border border-slate-150">
            <span className="text-[7.5px] text-slate-400 font-bold block uppercase tracking-wider font-mono">Refill Date</span>
            <span className="text-xs font-black text-slate-800 block mt-0.5">{level < 15 ? 'Refill Now!' : 'Jun 27'}</span>
            <span className="text-[7px] text-slate-400">predicted window</span>
          </div>
          <div className="bg-white p-2 rounded-xl border border-slate-150">
            <span className="text-[7.5px] text-slate-400 font-bold block uppercase tracking-wider font-mono">Last Refill</span>
            <span className="text-xs font-black text-slate-800 block mt-0.5">Jun 8</span>
            <span className="text-[7px] text-slate-400">19 days ago</span>
          </div>
        </div>

        {/* Vertical/Horizontal bar charts */}
        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block mt-3 mb-1.5 font-mono">Consumption Trend (7 Days)</span>
        <div className="bg-white p-2 rounded-xl border border-slate-100 flex flex-col gap-1 text-[8px] font-semibold text-slate-600">
          <div className="flex items-center gap-1.5"><span>Mon</span><div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-emerald-600 rounded" style={{ width: '78%' }}></div></div><span className="w-8 text-right font-bold">268g</span></div>
          <div className="flex items-center gap-1.5"><span>Tue</span><div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-emerald-600 rounded" style={{ width: '70%' }}></div></div><span className="w-8 text-right font-bold">240g</span></div>
          <div className="flex items-center gap-1.5"><span>Wed</span><div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-emerald-600 rounded" style={{ width: '82%' }}></div></div><span className="w-8 text-right font-bold">283g</span></div>
          <div className="flex items-center gap-1.5"><span>Thu</span><div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-emerald-600 rounded" style={{ width: '75%' }}></div></div><span className="w-8 text-right font-bold">258g</span></div>
          <div className="flex items-center gap-1.5"><span>Fri</span><div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-emerald-600 rounded" style={{ width: '80%' }}></div></div><span className="w-8 text-right font-bold">275g</span></div>
        </div>

        <div className="mt-3.5">
          <button
            onClick={() => setReminder(!reminder)}
            className="w-full text-center text-slate-700 bg-white border border-slate-200 font-bold py-1.5 rounded-xl text-[9px] flex items-center justify-center gap-1.5 hover:bg-slate-50"
          >
            <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
            {reminder ? '✓ Reminder Armed (2 Days Left)' : 'Set Predictive Low-Food Alert'}
          </button>
        </div>
      </div>

      <BottomNavBar active="home" setActiveTab={setActiveTab} />
    </div>
  );
};

// 3. COOLDOWN SAFETY LOCK SCREEN
export const CooldownLockScreen: React.FC<ScreenProps> = ({ colors, config, setActiveTab }) => {
  const [cooldown, setCooldown] = useState(167);

  useEffect(() => {
    const timer = setInterval(() => {
      setCooldown(prev => (prev <= 1 ? 167 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 pt-7 flex flex-col bg-slate-50 text-slate-800 z-15 overflow-y-auto">
      <div className="bg-amber-800 text-white px-4 py-3 shrink-0">
        <span className="text-[7.5px] font-bold text-amber-250 block uppercase tracking-widest font-mono">Safety System Protection</span>
        <h3 className="text-xs font-black tracking-tight leading-none mt-0.5">Feed Safety Lock</h3>
      </div>

      <div className="p-4 flex-1 overflow-y-auto pb-4 flex flex-col">
        <div className="bg-white rounded-xl border border-slate-100 p-4 text-center flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-red-50 border-2 border-red-500 flex items-center justify-center mb-2">
            <Lock className="w-5 h-5 text-red-650 animate-pulse" />
          </div>
          <h4 className="text-lg font-black text-red-700 tracking-tight leading-none">
            {Math.floor(cooldown / 60)}:{String(cooldown % 60).padStart(2, '0')}
          </h4>
          <span className="text-[9px] text-slate-500 font-bold mt-1 select-none">minutes before manual override unlocks</span>
          
          <div className="w-2/3 h-1 bg-slate-200 rounded-full overflow-hidden mt-3.5">
            <div className="h-full bg-red-500 transition-all duration-1000" style={{ width: `${(cooldown / 300) * 100}%` }}></div>
          </div>
          <span className="text-[7px] text-slate-400 mt-1 font-mono">5-minute protection buffer</span>
        </div>

        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block mt-3.5 mb-1.5 font-mono">Last Feed Event</span>
        <div className="bg-white rounded-xl border border-slate-100 overflow-hidden divide-y divide-slate-50 text-[8.5px] font-semibold text-slate-700 mb-3.5">
          <div className="p-2 flex justify-between"><span className="text-slate-400">Time executed</span><span>9:38 AM (12 min ago)</span></div>
          <div className="p-2 flex justify-between"><span className="text-slate-400">Trigger standard</span><span>Manual app trigger</span></div>
          <div className="p-2 flex justify-between"><span className="text-slate-400">Amount dispensed</span><span>8.0 grams</span></div>
          <div className="p-2 flex justify-between"><span className="text-slate-400">Status</span><span className="text-emerald-600 font-bold">Success</span></div>
        </div>

        <div className="bg-white p-2.5 rounded-xl border border-slate-150 text-[8px] leading-relaxed text-slate-550 mb-3.5">
          <p className="font-bold text-slate-850">Protecting Water Quality:</p>
          <p className="mt-0.5">Frequent manual override triggers produce high organic waste loads, rapidly dropping DO and risking shock. The cooldown lock prevents accidental double-tapping.</p>
        </div>

        <button
          onClick={() => {
            setCooldown(0);
            alert("Emergency reset executed successfully. Lock cleared!");
          }}
          className="w-full text-center text-slate-500 bg-slate-150 border border-slate-200 font-bold py-1 text-[8.5px] rounded-xl hover:bg-slate-200 transition mt-auto"
        >
          Force Emergency Reset
        </button>
      </div>

      <BottomNavBar active="home" setActiveTab={setActiveTab} />
    </div>
  );
};

// 4. SYNC STATUS SCREEN
export const SyncStatusScreen: React.FC<ScreenProps> = ({ colors, config, setActiveTab }) => {
  return (
    <div className="absolute inset-0 pt-7 flex flex-col bg-slate-50 text-slate-800 z-15 overflow-y-auto">
      <div className="bg-white border-b border-slate-100 px-4 py-3 shrink-0 flex items-center justify-between">
        <div>
          <span className="text-[7.5px] font-bold text-slate-400 block uppercase tracking-widest font-mono">Data sync layer</span>
          <h3 className="text-xs font-black text-slate-900 mt-0.5 leading-none">Sync Status</h3>
        </div>
        <span className="text-[7.5px] font-bold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-full font-mono">Matched</span>
      </div>

      <div className="mx-3 mt-3 p-2 rounded-xl bg-emerald-50 text-emerald-800 text-[8.5px] font-bold border border-emerald-250 flex items-center gap-1.5 shrink-0">
        <Check className="w-3.5 h-3.5 text-emerald-600" />
        <span>Cloud matched · last synced 2m ago</span>
      </div>

      <div className="px-3 pt-3 flex-1 overflow-y-auto pb-4">
        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block mb-2 font-mono">Synchronization Tree</span>
        
        <div className="flex flex-col gap-2">
          <div className="bg-white p-2.5 rounded-xl border border-slate-100 flex items-start gap-2 text-[8.5px]">
            <Database className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="flex justify-between font-bold text-slate-800"><span>EEPROM Timer Sync</span><span className="text-emerald-700">Synced</span></div>
              <p className="text-[7.5px] text-slate-400 font-medium mt-0.5">4 schedules exported successfully to microcontroller chip memory.</p>
            </div>
          </div>

          <div className="bg-white p-2.5 rounded-xl border border-slate-100 flex items-start gap-2 text-[8.5px]">
            <Server className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="flex justify-between font-bold text-slate-800"><span>Telemetry Transmit</span><span className="text-emerald-700">Synced</span></div>
              <p className="text-[7.5px] text-slate-400 font-medium mt-0.5">12 sensor updates uploaded directly to telemetry servers today.</p>
            </div>
          </div>

          <div className="bg-white p-2.5 rounded-xl border border-slate-100 flex items-start gap-2 text-[8.5px]">
            <Signal className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="flex justify-between font-bold text-slate-800"><span>Message Callback queue</span><span className="text-amber-700 font-bold">1 Pending</span></div>
              <p className="text-[7.5px] text-slate-400 font-medium mt-0.5">1 manual feeder configuration block awaiting receiver handshake.</p>
            </div>
          </div>
        </div>

        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block mt-3.5 mb-1.5 font-mono">Local Buffers</span>
        <div className="bg-white rounded-xl border border-slate-100 p-2.5 text-[8.5px] font-semibold divide-y divide-slate-50 text-slate-600">
          <div className="pb-1.5 flex justify-between"><span>Offline Data Packets</span><span className="text-emerald-600">0 buffered</span></div>
          <div className="py-1.5 flex justify-between"><span>Last Offline Period</span><span>Yesterday, 11:15 PM</span></div>
          <div className="pt-1.5 flex justify-between"><span>Recovered Events</span><span>2 uploaded</span></div>
        </div>

        <div className="mt-4">
          <button
            onClick={() => alert("Databases validated! Device states have been hard synced.")}
            className="w-full text-center text-white font-bold py-1.5 rounded-xl text-[9px] flex items-center justify-center gap-1.5 hover:opacity-95"
            style={{ backgroundColor: colors.primary }}
          >
            <RefreshCwHelper className="w-3.5 h-3.5" />
            Force Hardware Re-sync
          </button>
        </div>
      </div>

      <BottomNavBar active="config" setActiveTab={setActiveTab} />
    </div>
  );
};

// 5. ONBOARDING WELCOME SCREEN
export const OnboardingScreen: React.FC<ScreenProps> = ({ colors, config, setActiveTab }) => {
  return (
    <div 
      className="absolute inset-0 pt-7 flex flex-col justify-between text-white z-15"
      style={{ backgroundColor: colors.background }}
    >
      <div className="p-4 text-center mt-3 z-10">
        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-2 border border-white/15 backdrop-blur-md text-white">
          <LogoSvg styleId={config.logoStyle} primary="#FFFFFF" secondary="#FFFFFF" accent={colors.accent} size={36} />
        </div>
        <h3 className="text-xs font-black tracking-tight leading-none mt-1">Smart Fish Feeder</h3>
        <p className="text-[9px] font-mono font-bold uppercase mt-1" style={{ color: colors.accent }}>Ugandan Aquaculture Platform</p>
        <p className="text-[8px] opacity-70 leading-normal max-w-[210px] mx-auto mt-2 select-none">
          Automated feeding for tilapia farms and fish ponds across Uganda. Maintain optimal pond ecosystems easily.
        </p>
      </div>

      {/* Highlights */}
      <div className="px-3 flex flex-col gap-2 max-h-[220px] overflow-y-auto shrink-0 z-10 select-none">
        <div className="bg-white/5 border border-white/10 p-2 rounded-xl flex gap-2 items-start text-[8.5px] leading-relaxed">
          <div className="p-1 rounded bg-white/10 text-white shrink-0 mt-0.5"><Calendar className="w-3.5 h-3.5" /></div>
          <div>
            <h4 className="font-bold text-white leading-tight">Remote scheduling</h4>
            <span className="opacity-75 block text-[7.5px]">Configure trigger durations, portions sizes, and times from anywhere.</span>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 p-2 rounded-xl flex gap-2 items-start text-[8.5px] leading-relaxed">
          <div className="p-1 rounded bg-white/10 text-white shrink-0 mt-0.5"><Wifi className="w-3.5 h-3.5" /></div>
          <div>
            <h4 className="font-bold text-white leading-tight">Works without internet</h4>
            <span className="opacity-75 block text-[7.5px]">Local RTC clock triggers feeding sequences even during cellular blackouts.</span>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 p-2 rounded-xl flex gap-2 items-start text-[8.5px] leading-relaxed">
          <div className="p-1 rounded bg-white/10 text-white shrink-0 mt-0.5"><AlertCircle className="w-3.5 h-3.5" /></div>
          <div>
            <h4 className="font-bold text-white leading-tight">Smart notifications</h4>
            <span className="opacity-75 block text-[7.5px]">Get notified about critical low fuel metrics, battery updates, and temperature.</span>
          </div>
        </div>
      </div>

      <div className="p-3 bg-gradient-to-t from-black/25 via-transparent to-transparent flex flex-col items-center gap-1.5 mt-auto z-10 shrink-0">
        <button
          onClick={() => setActiveTab('qr-pair')}
          className="w-full py-2 font-bold rounded-xl text-[10px] shadow-md hover:opacity-95 transition"
          style={{ backgroundColor: colors.accent, color: colors.primary }}
        >
          Configure First Feeder Node
        </button>
        <span className="text-[7.5px] opacity-40 font-mono">builtbyokuja · v1.0.0</span>
      </div>
    </div>
  );
};

// 6. QR DEVICE PAIRING SCREEN (CONFIRM DEVICE)
export const QrPairScreen: React.FC<ScreenProps> = ({ colors, config, setActiveTab }) => {
  const [claimed, setClaimed] = useState(false);
  const [nameInput, setNameInput] = useState('Pond C feeder');

  return (
    <div className="absolute inset-0 pt-7 flex flex-col bg-slate-50 text-slate-800 z-15 overflow-y-auto">
      <div className="bg-white border-b border-slate-100 px-4 py-3 shrink-0 flex items-center justify-between">
        <div>
          <span className="text-[7.5px] font-bold text-slate-400 block uppercase tracking-widest font-mono">Pairing · Step 2 of 3</span>
          <h3 className="text-xs font-black text-slate-900 mt-0.5 leading-none">Confirm Device</h3>
        </div>
        <span className="text-[7.5px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded-full font-mono">Success</span>
      </div>

      {claimed ? (
        <div className="mx-3 mt-3 p-2.5 rounded-xl bg-emerald-50 text-emerald-800 text-[8.5px] font-bold border border-emerald-250 flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4 text-emerald-700 shrink-0" />
          <div>
            <p>✓ Feeder Node Claimed!</p>
            <p className="text-[7.5px] font-medium opacity-85">Adding {nameInput} to multi-pond view...</p>
          </div>
        </div>
      ) : (
        <div className="mx-3 mt-3 p-2 rounded-xl bg-emerald-50 text-emerald-800 text-[8.5px] font-bold border border-emerald-250 flex items-center gap-1.5 shrink-0">
          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>Sticker QR Code acknowledged & validated with server</span>
        </div>
      )}

      <div className="p-3 flex-1 overflow-y-auto pb-4">
        <div className="bg-white rounded-xl border border-slate-150 p-3 text-center flex flex-col items-center">
          <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mb-1">
            <QrCode className="w-4.5 h-4.5" />
          </div>
          <h4 className="text-[10px] font-black text-slate-800 leading-none">Feeder Node #003</h4>
          <span className="text-[7px] text-slate-400 mt-0.5 font-mono block">SFF-003-KLA</span>

          <div className="w-full border-t border-slate-50 mt-2.5 pt-2 text-[8px] font-semibold text-slate-700 flex flex-col gap-1.5">
            <div className="flex justify-between"><span>Motherboard Specs</span><span>Uno + ESP8266 Node</span></div>
            <div className="flex justify-between"><span>Micro-Code Version</span><span>v1.2.4 Standard</span></div>
            <div className="flex justify-between"><span>Network Status</span><span className="bg-amber-100 text-amber-800 text-[6.5px] px-1 font-bold rounded">Unclaimed</span></div>
            <div className="flex justify-between"><span>Device Registered</span><span>June 18, 2026</span></div>
          </div>
        </div>

        <div className="mt-3.5">
          <label className="text-[8px] font-bold text-slate-400 uppercase tracking-wider font-mono block mb-1">Rename/Assign Pond Nickname</label>
          <input 
            type="text" 
            value={nameInput} 
            onChange={(e) => setNameInput(e.target.value)}
            className="w-full px-3 py-1.5 text-[9px] font-bold bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800" 
          />
        </div>
      </div>

      <div className="p-3 bg-white border-t border-slate-100 flex flex-col gap-1 shrink-0">
        <button
          onClick={() => {
            setClaimed(true);
            setTimeout(() => {
              setActiveTab('multi-pond');
            }, 1800);
          }}
          className="w-full text-center text-white font-bold py-1.5 rounded-xl text-[9.5px]"
          style={{ backgroundColor: colors.primary }}
        >
          {claimed ? 'Registering Feeder Node...' : 'Confirm & Claim Device'}
        </button>
        <button
          onClick={() => setActiveTab('dashboard')}
          className="w-full text-[8px] text-slate-500 font-bold bg-white hover:bg-slate-50 py-1 rounded"
        >
          Scan a different device sticker
        </button>
      </div>

      <BottomNavBar active="ponds" setActiveTab={setActiveTab} />
    </div>
  );
};

// 7. EXPORT LOG SCREEN
export const ExportLogScreen: React.FC<ScreenProps> = ({ colors, config, setActiveTab }) => {
  const [format, setFormat] = useState<'CSV' | 'PDF' | 'Excel'>('CSV');
  const [busy, setBusy] = useState(false);

  return (
    <div className="absolute inset-0 pt-7 flex flex-col bg-slate-50 text-slate-800 z-15 overflow-y-auto">
      <div className="bg-white border-b border-slate-100 px-4 py-3 shrink-0 flex items-center justify-between">
        <div>
          <span className="text-[7.5px] font-bold text-slate-400 block uppercase tracking-widest font-mono">Data Export Panel</span>
          <h3 className="text-xs font-black text-slate-900 mt-0.5 leading-none">Export Feed Log</h3>
        </div>
        <span className="text-[7.5px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded font-mono">Format choice</span>
      </div>

      <div className="p-3 flex-1 overflow-y-auto pb-4">
        {/* Date Ranges */}
        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 font-mono">Select Interval</span>
        <div className="grid grid-cols-2 gap-2 mb-3.5 text-[8.5px]">
          <div className="bg-white p-2 border border-slate-150 rounded-xl">
            <span className="text-[6.5px] font-bold text-slate-400 block font-mono">From</span>
            <span className="font-bold text-slate-700 block mt-0.5">Jun 01, 2026</span>
          </div>
          <div className="bg-white p-2 border border-slate-150 rounded-xl">
            <span className="text-[6.5px] font-bold text-slate-400 block font-mono">To</span>
            <span className="font-bold text-slate-700 block mt-0.5">Jun 18, 2026</span>
          </div>
        </div>

        {/* Dynamic toggles */}
        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 font-mono">Segments to Export</span>
        <div className="bg-white rounded-xl border border-slate-100 divide-y divide-slate-50 text-[8px] font-semibold text-slate-700 mb-3.5">
          <div className="p-2 flex items-center justify-between"><span>Feed Event Logs</span><div className="w-5 h-3 bg-emerald-600 rounded-full flex justify-end p-0.5"><div className="w-2 h-2 rounded-full bg-white"></div></div></div>
          <div className="p-2 flex items-center justify-between"><span>Telemetry Sensor Readings</span><div className="w-5 h-3 bg-emerald-600 rounded-full flex justify-end p-0.5"><div className="w-2 h-2 rounded-full bg-white"></div></div></div>
          <div className="p-2 flex items-center justify-between"><span>Water Quality Telemetry</span><div className="w-5 h-3 bg-emerald-600 rounded-full flex justify-end p-0.5"><div className="w-2 h-2 rounded-full bg-white"></div></div></div>
          <div className="p-2 flex items-center justify-between text-slate-400"><span>Firmware status reports</span><div className="w-5 h-3 bg-slate-200 rounded-full flex justify-start p-0.5"><div className="w-2 h-2 rounded-full bg-white"></div></div></div>
          <div className="p-2 flex items-center justify-between"><span>Unsynced Offline events</span><div className="w-5 h-3 bg-emerald-600 rounded-full flex justify-end p-0.5"><div className="w-2 h-2 rounded-full bg-white"></div></div></div>
        </div>

        {/* Choice tiles */}
        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 font-mono">Distribute Formats</span>
        <div className="grid grid-cols-3 gap-2 text-[8px] font-bold">
          <div onClick={() => setFormat('CSV')} className={`p-2 border rounded-xl text-center cursor-pointer transition ${format === 'CSV' ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-slate-150 text-slate-500 hover:bg-slate-50'}`}>CSV format</div>
          <div onClick={() => setFormat('PDF')} className={`p-2 border rounded-xl text-center cursor-pointer transition ${format === 'PDF' ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-slate-150 text-slate-500 hover:bg-slate-50'}`}>PDF Document</div>
          <div onClick={() => setFormat('Excel')} className={`p-2 border rounded-xl text-center cursor-pointer transition ${format === 'Excel' ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-slate-150 text-slate-500 hover:bg-slate-50'}`}>Excel Sheet</div>
        </div>

        <div className="bg-indigo-50 border border-indigo-150 rounded-xl text-indigo-700 mt-4 p-2 text-[7.5px] leading-relaxed flex items-center gap-1">
          <Info className="w-3.5 h-3.5 text-indigo-650" />
          <span>Export includes 18 days · 378 logs · ~42 KB size threshold</span>
        </div>
      </div>

      <div className="p-3 bg-white border-t border-slate-100 shrink-0">
        <button
          onClick={() => {
            setBusy(true);
            setTimeout(() => {
              setBusy(false);
              alert(`Report successfully downloadable as ${format}! Check your smartphone files folder.`);
            }, 1500);
          }}
          className="w-full text-center text-white font-bold py-1.5 rounded-xl text-[9px] flex items-center justify-center gap-1"
          style={{ backgroundColor: colors.primary }}
        >
          <Download className="w-3.5 h-3.5" />
          {busy ? 'Compiling export sheets...' : `Compile & Export Log as ${format}`}
        </button>
      </div>

      <BottomNavBar active="export" setActiveTab={setActiveTab} />
    </div>
  );
};

// 8. MULTI-POND LIVE OVERVIEW SCREEN (ALL PONDS)
export const MultiPondScreen: React.FC<ScreenProps> = ({ colors, config, setActiveTab }) => {
  const [ponds, setPonds] = useState([
    { id: 1, name: 'Pond A', feeder: 'Feeder #001', food: '67%', nextFeed: '12 PM', temp: '24°C', status: 'online' },
    { id: 2, name: 'Pond B', feeder: 'Feeder #002', food: '—', nextFeed: 'Offline', temp: '—', status: 'offline' },
    { id: 3, name: 'Pond C', feeder: 'Feeder #003', food: '19%', nextFeed: '5 PM', temp: '23°C', status: 'online' },
  ]);

  return (
    <div className="absolute inset-0 pt-7 flex flex-col bg-slate-50 text-slate-800 z-15 overflow-y-auto">
      <div className="bg-white border-b border-slate-100 px-4 py-3 shrink-0 flex items-center justify-between font-bold">
        <div>
          <span className="text-[7px] text-slate-400 block tracking-widest font-mono uppercase leading-none">Farm Dashboard</span>
          <h3 className="text-xs font-black text-slate-900 mt-1 leading-none">All Ugandan Ponds</h3>
        </div>
        <span className="text-[7.5px] bg-slate-100 text-slate-500 px-2.5 py-0.5 rounded-full">{ponds.length} Feeders</span>
      </div>

      {ponds.some(p => p.status === 'offline') && (
        <div className="mx-3 mt-3 p-2 rounded-xl bg-orange-50 border border-orange-200 text-orange-800 text-[8.5px] font-bold flex items-center gap-1.5 shrink-0 select-none">
          <AlertTriangle className="w-3.5 h-3.5 text-orange-600 animate-bounce" />
          <span>Warning: Pond B feeder is offline! last ping: 8h ago.</span>
        </div>
      )}

      <div className="p-3 flex-1 overflow-y-auto pb-4 flex flex-col gap-2.5">
        {ponds.map((p) => (
          <div 
            key={p.id} 
            className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs relative"
          >
            <div className="px-3 py-1.5 bg-slate-50/50 border-b border-slate-100 flex justify-between items-center text-[9px] font-black">
              <div className="flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${p.status === 'online' ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                <span>{p.name}</span>
                <span className="text-[7px] text-slate-400 font-mono font-bold">({p.feeder})</span>
              </div>
              <span className={`text-[6.5px] font-bold uppercase px-1.5 py-0.5 rounded ${p.status === 'online' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                {p.status}
              </span>
            </div>

            <div className="grid grid-cols-3 divide-x divide-slate-100 py-1.5 text-center text-[8px] font-bold text-slate-700">
              <div>
                <span className="text-slate-400 text-[6px] uppercase font-mono block select-none">Hopper food</span>
                <span className={`text-[9.5px] ${p.food === '19%' ? 'text-red-500 animate-pulse' : 'text-slate-800'}`}>{p.food}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[6px] uppercase font-mono block select-none">Next feed</span>
                <span className="text-[9.5px] text-slate-800">{p.nextFeed}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[6px] uppercase font-mono block select-none">Water temp</span>
                <span className="text-[9.5px] text-slate-800">{p.temp}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 bg-white border-t border-slate-100 flex gap-1.5 shrink-0">
        <button
          onClick={() => {
            const nextId = ponds.length + 1;
            setPonds(prev => [
              ...prev,
              { id: nextId, name: `Pond D Pilot`, feeder: `Feeder #00${nextId}`, food: '100%', nextFeed: '12 PM', temp: '24.9°C', status: 'online' }
            ]);
          }}
          className="flex-1 text-center text-white font-bold py-1.5 rounded-xl text-[9px]"
          style={{ backgroundColor: colors.primary }}
        >
          + Add New Pond Node
        </button>
        <button
          onClick={() => setActiveTab('qr-pair')}
          className="p-1 px-2.5 border border-slate-200 text-slate-600 bg-slate-50 font-bold py-1 text-[9px] rounded-xl flex items-center justify-center gap-1 hover:bg-slate-100"
        >
          <QrCode className="w-4 h-4" />
        </button>
      </div>

      <BottomNavBar active="ponds" setActiveTab={setActiveTab} />
    </div>
  );
};

// Internal icon helpers to keep it pure and safe
const RefreshCwHelper: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path><path d="M3 21v-5h5"></path></svg>
);

// 9. MENU SCREEN (PAGE DIRECTORY)
export const MenuScreen: React.FC<ScreenProps> = ({ colors, config, setActiveTab }) => {
  const screens = [
    { id: 'splash', name: '⚡ 1. Boot & Splash', desc: 'Hardware boot & synchronization loader sequence', category: 'General' },
    { id: 'onboarding', name: '👋 2. Onboarding Welcome', desc: 'Platform welcome screen & initial intro slides', category: 'General' },
    { id: 'qr-pair', name: '📷 3. QR Pairing Device', desc: 'Match physical node QR stickers to ponds', category: 'Provisioning' },
    { id: 'dashboard', name: '📱 4. Feeder Main Dashboard', desc: 'Active schedules, live feed triggers, and telemetry logs', category: 'Schedules & Control' },
    { id: 'multi-pond', name: '🐟 5. Multi-Pond Live Space', desc: 'Overview scorecards of all active feed ponds in Uganda', category: 'Schedules & Control' },
    { id: 'refill-prediction', name: '⚖️ 6. Refill Prediction', desc: 'Predictive analytics for hopper feed capacity level gauge', category: 'Analytics' },
    { id: 'device-health', name: '🏥 7. Hardware Diagnostics', desc: 'WIFI RSSI strength, ping rates, servo & RTC DS3231 States', category: 'Diagnostics' },
    { id: 'cooldown-lock', name: '🔒 8. Cooldown Safety Lock', desc: 'Prevents water quality pollution from frequent overrides', category: 'Diagnostics' },
    { id: 'sync-status', name: '🔄 9. Data Sync Status', desc: 'Real-time EEPROM memory registers & server transaction handshakes', category: 'Provisioning' },
    { id: 'export-log', name: '📄 10. Feed Log CSV Export', desc: 'Compile & download high-fidelity feeding history summaries', category: 'Analytics' }
  ];

  return (
    <div className="absolute inset-0 pt-7 flex flex-col bg-slate-900 text-slate-100 z-15 overflow-y-auto">
      <div className="bg-slate-950 px-4 py-3 shrink-0 flex items-center justify-between border-b border-slate-800">
        <div>
          <span className="text-[7.5px] font-bold text-emerald-400 block uppercase tracking-widest font-mono leading-none">Ugandan Agri-Feeder Node</span>
          <h3 className="text-xs font-black text-white mt-1 leading-none">Screens Directory</h3>
        </div>
        <span className="text-[7px] text-emerald-400 font-mono font-bold bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-900/30">10 Screens Available</span>
      </div>

      <div className="p-3 flex-1 overflow-y-auto pb-4">
        {/* Interactivity Helper bar */}
        <div className="bg-slate-800/40 border border-slate-700/40 p-2.5 rounded-xl mb-3 text-[8px] text-slate-350 leading-relaxed font-semibold">
          ✨ <span className="text-white">Seamless navigation active:</span> select any screen below to instantly render it inside the mobile mock frame representation.
        </div>

        <div className="flex flex-col gap-3">
          {['General', 'Provisioning', 'Schedules & Control', 'Diagnostics', 'Analytics'].map(category => {
            const categoryScreens = screens.filter(s => s.category === category);
            return (
              <div key={category} className="flex flex-col gap-1.5">
                <span className="text-[7.5px] font-mono font-black tracking-widest text-[var(--accent-color,#34d399)] uppercase opacity-80 block px-1" style={{ color: colors.accent }}>
                  // {category.toUpperCase()}
                </span>
                <div className="grid grid-cols-1 gap-1.5">
                  {categoryScreens.map(screen => (
                    <button
                      key={screen.id}
                      onClick={() => setActiveTab(screen.id)}
                      className="text-left p-2 rounded-xl bg-slate-800/80 hover:bg-slate-750 border border-slate-700/50 hover:border-slate-500 transition-all flex items-center justify-between group cursor-pointer"
                    >
                      <div className="flex-1">
                        <span className="text-[9px] font-bold text-white group-hover:text-amber-300 transition-colors">{screen.name}</span>
                        <p className="text-[7.5px] text-slate-400 mt-0.5 line-clamp-1 leading-tight">{screen.desc}</p>
                      </div>
                      <span className="text-[9px] text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all pl-2">➔</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-2.5 bg-slate-950 border-t border-slate-800 flex flex-col shrink-0">
        <button
          onClick={() => setActiveTab('dashboard')}
          className="w-full text-center text-white bg-emerald-600 hover:bg-emerald-500 font-bold py-1.5 rounded-xl text-[9px] cursor-pointer"
        >
          Return to Dashboard
        </button>
      </div>
    </div>
  );
};
