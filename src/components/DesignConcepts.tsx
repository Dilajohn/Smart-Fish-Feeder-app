import React from 'react';
import { CustomConfig } from '../types';
import { themeConfigs } from './SplashView';
import { 
  BookOpen, 
  Palette, 
  Type, 
  Smartphone, 
  CheckCircle,
  ExternalLink,
  Waves,
  Eye,
  Award
} from 'lucide-react';

interface DesignConceptsProps {
  config: CustomConfig;
}

export const DesignConcepts: React.FC<DesignConceptsProps> = ({ config }) => {
  const activeTheme = themeConfigs[config.themeId];
  const { colors } = activeTheme;

  // Use the exact file paths returned by tool actions earlier
  const appLogoMockupUrl = "/src/assets/images/app_logo_mockup_1781771874550.jpg";
  const vectorFishLogoUrl = "/src/assets/images/vector_fish_logo_1781771889128.jpg";

  return (
    <div className="flex flex-col gap-6 text-gray-700">

      {/* DESIGN RESEARCH BRIEF OUTLINE */}
      <section className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-3">
          <BookOpen className="w-4.5 h-4.5 text-emerald-600" />
          Ugandan Aquaculture Design Rationale
        </h3>
        
        <div className="text-xs leading-relaxed text-gray-500 space-y-3 font-medium">
          <p>
            The branding and asset collection of the <strong>Smart Fish Feeder</strong> is rooted in real-world agricultural conditions across tilapia ponds and independent farms in <strong>Uganda</strong>. 
          </p>
          <p>
            Traditional mobile applications focus either entirely on clinical telemetry or flat generic icons. Our theme targets operator confidence and professional presentation, combining natural elements with high-end machinery:
          </p>
          
          <ul className="space-y-2 pl-4 list-disc text-gray-600 mt-2">
            <li>
              <strong className="text-gray-800">Deep Forest Greens:</strong> Reflects the healthy algae-dense phytoplankton rich waters necessary for optimal Tilapia growth, fitting the lush ecology of central and western Uganda.
            </li>
            <li>
              <strong className="text-gray-800">Warm Harvest Gold/Orange:</strong> Symbolizes the sun rising over Lake Victoria, the golden skin sheen of ripe harvestable fish, and high-quality premium feed grains.
            </li>
            <li>
              <strong className="text-gray-800">Wireless Telemetry Beacons:</strong> Simple circular outer rings convey the closed-loop scheduler system (Schedule → Dispense → Confirm → Log).
            </li>
          </ul>
        </div>
      </section>

      {/* THEME SPECS COLOR BOARD */}
      <section className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-3">
          <Palette className="w-4.5 h-4.5 text-emerald-600" />
          Active Palette Specification
        </h3>
        <p className="text-[11px] text-gray-400 mb-4 font-medium">
          Captured directly from your customizer preset. Copy individual HEX strings for layout files.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100">
            <div className="h-8 rounded-lg mb-1.5 border border-black/5" style={{ backgroundColor: colors.primary }} />
            <span className="text-[10px] font-bold text-gray-800 block">Primary Base</span>
            <code className="text-[9px] font-mono text-gray-500 block select-all lowercase">{colors.primary}</code>
          </div>

          <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100">
            <div className="h-8 rounded-lg mb-1.5 border border-black/5" style={{ backgroundColor: colors.accent }} />
            <span className="text-[10px] font-bold text-gray-800 block">Accent Highlight</span>
            <code className="text-[9px] font-mono text-gray-500 block select-all lowercase">{colors.accent}</code>
          </div>

          <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100">
            <div className="h-8 rounded-lg mb-1.5 border border-black/5" style={{ backgroundColor: colors.secondary }} />
            <span className="text-[10px] font-bold text-gray-800 block">Water / Layer</span>
            <code className="text-[9px] font-mono text-gray-500 block select-all lowercase">{colors.secondary}</code>
          </div>

          <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100">
            <div className="h-8 rounded-lg mb-1.5 border border-black/5" style={{ backgroundColor: colors.background }} />
            <span className="text-[10px] font-bold text-gray-800 block">Screen Surface</span>
            <code className="text-[9px] font-mono text-gray-500 block select-all lowercase">{colors.background}</code>
          </div>

          <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100">
            <div className="h-8 rounded-lg mb-1.5 border border-black/5" style={{ backgroundColor: colors.textMain }} />
            <span className="text-[10px] font-bold text-gray-800 block">Typography Main</span>
            <code className="text-[9px] font-mono text-gray-500 block select-all lowercase">{colors.textMain}</code>
          </div>

          <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100">
            <div className="h-8 rounded-lg mb-1.5 border border-black/5" style={{ backgroundColor: colors.textMuted }} />
            <span className="text-[10px] font-bold text-gray-800 block">Typography Muted</span>
            <code className="text-[9px] font-mono text-gray-500 block select-all lowercase">{colors.textMuted}</code>
          </div>
        </div>
      </section>

      {/* TYPOGRAPHY PAIRINGS */}
      <section className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-3">
          <Type className="w-4.5 h-4.5 text-emerald-600" />
          Mobile Font Guidelines
        </h3>
        
        <div className="space-y-3">
          <div className="p-3 bg-gray-50 rounded-xl border border-gray-150">
            <span className="text-[10px] font-bold text-gray-400 block mb-1 uppercase tracking-widest font-mono">Display Heading (18pt+)</span>
            <h2 className="text-base font-extrabold text-gray-800 tracking-tight">Space Grotesk / Inter Bold</h2>
            <p className="text-[10px] text-gray-400 mt-1">Excellent high-contrast readability, suitable for central splash title, stats dashboard values, and large alerts.</p>
          </div>

          <div className="p-3 bg-gray-50 rounded-xl border border-gray-150">
            <span className="text-[10px] font-bold text-gray-400 block mb-1 uppercase tracking-widest font-mono">Telemetry / Diagnostics (9pt)</span>
            <code className="text-xs font-mono text-gray-800 font-bold">JetBrains Mono / Fira Code</code>
            <p className="text-[10px] text-gray-400 mt-1">Industrial tech appearance. Applied on device connectivity indicators, timer lists, calibrations and build tags.</p>
          </div>
        </div>
      </section>

      {/* RENDERED VISUAL ARTIFACTS / HIGH-END MOCKUPS */}
      <section className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-1.5">
          <Award className="w-4.5 h-4.5 text-emerald-600" />
          High-Fidelity Project Mockups
        </h3>
        <p className="text-[11px] text-gray-400 mb-4 font-medium">
          Generated using professional model checkpoints to visualize your brand in realistic scenarios.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Card for App Logo Splash Mockup */}
          <div className="flex flex-col border border-gray-100 bg-gray-50 rounded-2xl overflow-hidden shadow-sm">
            <div className="relative aspect-[9/16] bg-slate-900 flex items-center justify-center overflow-hidden">
              <img 
                src={appLogoMockupUrl} 
                alt="App Logo on Smartphone Screen" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover select-none transition duration-500 hover:scale-105"
              />
              <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/60 rounded-lg text-[9px] text-white font-mono flex items-center gap-1 backdrop-blur-sm">
                <Smartphone className="w-3 h-3" />
                9:16 Smartphone Frame
              </div>
            </div>
            
            <div className="p-3.5">
              <span className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-widest block mb-1">Specimen A</span>
              <h4 className="text-xs font-bold text-gray-900 leading-tight">Splash Screen Active Mockup</h4>
              <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">
                Visualizes the golden fish crest centered against a forest green canvas on a glass screen phone shell.
              </p>
            </div>
          </div>

          {/* Card for Vector logo close up */}
          <div className="flex flex-col border border-gray-100 bg-gray-50 rounded-2xl overflow-hidden shadow-sm">
            <div className="relative aspect-square bg-slate-900 flex items-center justify-center overflow-hidden">
              <img 
                src={vectorFishLogoUrl} 
                alt="Premium stylized flat vector aquaculture logo" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover select-none transition duration-500 hover:scale-105"
              />
              <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/60 rounded-lg text-[9px] text-white font-mono flex items-center gap-1 backdrop-blur-sm">
                <Waves className="w-3 h-3" />
                1:1 Vector Profile
              </div>
            </div>

            <div className="p-3.5">
              <span className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-widest block mb-1">Specimen B</span>
              <h4 className="text-xs font-bold text-gray-900 leading-tight">Vector Logo Flat Close-up</h4>
              <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">
                Highlights precise curves, safe aquatic feed halos, and geometric water waves ideal for launcher icon export.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
