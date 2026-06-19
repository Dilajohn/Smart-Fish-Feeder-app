import React, { useState } from 'react';
import { CustomConfig, ThemeId } from '../types';
import { themeConfigs } from './SplashView';
import { getLogoSvgString } from './LogoVariants';
import { handleDownloadProjectZip } from '../utils/sourceExporter';
import { 
  Clipboard, 
  Check, 
  FileCode, 
  Download, 
  Terminal, 
  Info,
  ExternalLink,
  Layers,
  Archive,
  RefreshCw
} from 'lucide-react';

interface ExportPanelProps {
  config: CustomConfig;
}

export const ExportPanel: React.FC<ExportPanelProps> = ({ config }) => {
  const [copyStatus, setCopyStatus] = useState<Record<string, boolean>>({});
  const [zipStatus, setZipStatus] = useState<'idle' | 'zipping' | 'done' | 'error'>('idle');
  const [zipProgressMsg, setZipProgressMsg] = useState('');
  
  const activeTheme = themeConfigs[config.themeId];
  const { colors } = activeTheme;

  const onDownloadZip = async () => {
    try {
      setZipStatus('zipping');
      setZipProgressMsg('Initializing zip packer...');
      await handleDownloadProjectZip((msg) => setZipProgressMsg(msg));
      setZipStatus('done');
      setTimeout(() => {
        setZipStatus('idle');
        setZipProgressMsg('');
      }, 4000);
    } catch (err) {
      console.error(err);
      setZipStatus('error');
      setZipProgressMsg('An error occurred during packing.');
      setTimeout(() => {
        setZipStatus('idle');
        setZipProgressMsg('');
      }, 4000);
    }
  };

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopyStatus((prev) => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setCopyStatus((prev) => ({ ...prev, [key]: false }));
    }, 2000);
  };

  const selectedLogoSvgString = getLogoSvgString(
    config.logoStyle,
    colors.primary,
    colors.secondary,
    colors.accent
  );

  // Dart code for Mobile app
  const flutterCode = `import 'package:flutter/material.dart';
import 'dart:async';

class SmartFishFeederSplash extends StatefulWidget {
  const SmartFishFeederSplash({Key? key}) : super(key: key);

  @override
  State<SmartFishFeederSplash> createState() => _SmartFishFeederSplashState();
}

class _SmartFishFeederSplashState extends State<SmartFishFeederSplash> with SingleTickerProviderStateMixin {
  double _loadProgress = 0.0;
  late Timer _progressTimer;

  @override
  void initState() {
    super.override = true;
    _startBootSequence();
  }

  void _startBootSequence() {
    const duration = Duration(milliseconds: 2500);
    const tick = Duration(milliseconds: 50);
    double step = 0.02;

    _progressTimer = Timer.periodic(tick, (timer) {
      if (mounted) {
        setState(() {
          _loadProgress = (_loadProgress + step).clamp(0.0, 1.0);
        });
        if (_loadProgress >= 1.0) {
          _progressTimer.cancel();
          _navigateToDashboard();
        }
      }
    });
  }

  void _navigateToDashboard() {
    // Replace with actual API authentication / pairing validation
    // Navigator.pushReplacementNamed(context, '/dashboard');
  }

  @override
  void dispose() {
    _progressTimer.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(${colors.primary.replace('#', '0xFF')}),
      body: Stack(
        children: [
          // Ambient Glow Background Circles
          Positioned(
            top: -50,
            left: -50,
            child: Container(
              width: 250,
              height: 250,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: const Color(${colors.accent.replace('#', '0xFF')}).withOpacity(0.08),
              ),
            ),
          ),
          
          Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                // Logo Container
                Container(
                  padding: const EdgeInsets.all(20),
                  decoration: BoxDecoration(
                    color: Colors.white.withOpacity(0.05),
                    shape: BoxShape.circle,
                  ),
                  child: const SizedBox(
                    width: 120,
                    height: 120,
                    // Load optimized vector or SVG asset here
                    child: Icon(Icons.waves, color: Color(${colors.accent.replace('#', '0xFF')}), size: 50),
                  ),
                ),
                const SizedBox(height: 24),
                Text(
                  '${config.brandTitle}',
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 24,
                    fontWeight: FontWeight.bold,
                    letterSpacing: -0.5,
                  ),
                ),
                const SizedBox(height: 6),
                Text(
                  '${config.brandSubtitle.toUpperCase()}',
                  style: const TextStyle(
                    color: Color(${colors.accent.replace('#', '0xFF')}),
                    fontSize: 11,
                    fontWeight: FontWeight.w800,
                    letterSpacing: 2.0,
                  ),
                ),
                const SizedBox(height: 16),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 40),
                  child: Text(
                    '${config.brandTagline}',
                    textAlign: TextAlign.center,
                    style: const TextStyle(
                      color: Color(${colors.textMuted.replace('#', '0xFF')}),
                      fontSize: 10,
                      height: 1.5,
                    ),
                  ),
                ),
                const SizedBox(height: 20),
                // Tech Chips list
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    ${config.techChips.map(chip => `_buildTechChip('${chip}')`).join(',\n                    ')}
                  ],
                ),
              ],
            ),
          ),
          
          // Bottom loading and branding
          Positioned(
            bottom: 40,
            left: 0,
            right: 0,
            child: Column(
              children: [
                SizedBox(
                  width: 120,
                  height: 3,
                  child: LinearProgressIndicator(
                    value: _loadProgress,
                    backgroundColor: Colors.white.withOpacity(0.1),
                    valueColor: const AlwaysStoppedAnimation<Color>(Color(${colors.accent.replace('#', '0xFF')})),
                  ),
                ),
                const SizedBox(height: 12),
                const Text(
                  '${config.appVersion} · UGANDA COLLABORATIVE AGRI-FEED',
                  style: TextStyle(
                    color: Colors.white30,
                    fontSize: 8,
                    letterSpacing: 1.0,
                    fontFamily: 'monospace',
                  ),
                )
              ],
            ),
          )
        ],
      ),
    );
  }

  Widget _buildTechChip(String label) {
    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 4),
      padding: const EdgeInsets.symmetric(horizontal: 10, py: 4),
      decoration: BoxDecoration(
        border: Border.all(color: const Color(${colors.accent.replace('#', '0xFF')}).withOpacity(0.4)),
        borderRadius: BorderRadius.circular(4),
      ),
      child: Text(
        label,
        style: const TextStyle(
          color: Color(${colors.accent.replace('#', '0xFF')}),
          fontSize: 8,
          fontWeight: FontWeight.bold,
        ),
      ),
    );
  }
}`;

  // Purified HTML/CSS for client distribution
  const htmlCssTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.brandTitle} — Splash</title>
  <style>
    :root {
      --primary-color: ${colors.primary};
      --secondary-color: ${colors.secondary};
      --accent-color: ${colors.accent};
      --bg-color: ${colors.background};
      --text-main: ${colors.textMain};
      --text-muted: ${colors.textMuted};
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: var(--bg-color);
      color: var(--text-main);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      position: relative;
    }
    
    /* Ambient backdrop layout */
    .glow-circle {
      position: absolute;
      border-radius: 50%;
      background: var(--accent-color);
      opacity: 0.08;
      filter: blur(80px);
      z-index: 0;
    }
    
    /* Interactive rising water bubbles */
    .bubble {
      position: absolute;
      background: var(--accent-color);
      border-radius: 50%;
      opacity: 0.12;
      animation: rise 6s infinite ease-in;
    }
    
    @keyframes rise {
      0% { transform: translateY(100vh) scale(0.6); opacity: 0; }
      50% { opacity: 0.15; }
      100% { transform: translateY(-100px) scale(1.2); opacity: 0; }
    }
    
    .frame {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      z-index: 2;
      max-width: 320px;
      padding: 24px;
    }
    
    .logo-container {
      width: 140px;
      height: 140px;
      border-radius: 50%;
      background: rgba(255,255,255,0.04);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 28px;
      border: 1px solid rgba(255, 255, 255, 0.05);
      box-shadow: 0 16px 40px -10px rgba(0,0,0,0.4);
    }
    
    .logo-container svg {
      width: 90px;
      height: 90px;
    }
    
    h1 {
      font-size: 24px;
      font-weight: 800;
      letter-spacing: -0.02em;
      margin-bottom: 6px;
      color: var(--text-main);
    }
    
    .subtitle {
      font-size: 11px;
      font-weight: 800;
      color: var(--accent-color);
      letter-spacing: 0.2em;
      text-transform: uppercase;
      margin-bottom: 16px;
    }
    
    .tagline {
      font-size: 11.5px;
      color: var(--text-muted);
      line-height: 1.6;
      margin-bottom: 20px;
      opacity: 0.8;
    }
    
    .chips {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      justify-content: center;
      margin-bottom: 36px;
    }
    
    .chip {
      font-size: 9px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 4px;
      text-transform: uppercase;
      border: 1.5px solid rgba(201,168,76, 0.4);
      color: var(--accent-color);
    }
    
    .progress-bar {
      width: 140px;
      height: 3px;
      background: rgba(255,255,255,0.1);
      border-radius: 2px;
      overflow: hidden;
      margin-bottom: 12px;
    }
    
    .progress-fill {
      height: 100%;
      background: var(--accent-color);
      width: 65%;
      border-radius: 2px;
      animation: fill-up 3s infinite alternate;
    }
    
    @keyframes fill-up {
      0% { width: 5%; }
      100% { width: 100%; }
    }
    
    .build-slug {
      font-size: 8px;
      font-family: monospace;
      color: var(--text-muted);
      opacity: 0.4;
      letter-spacing: 0.15em;
    }
  </style>
</head>
<body>

  <!-- Background decorative dots & circles -->
  <div class="glow-circle" style="width: 320px; height: 320px; top: -100px; left: -100px;"></div>
  
  <div class="bubble" style="width: 8px; height: 8px; left: 15%; animation-delay: 0s;"></div>
  <div class="bubble" style="width: 12px; height: 12px; left: 45%; animation-delay: 2s;"></div>
  <div class="bubble" style="width: 6px; height: 6px; left: 80%; animation-delay: 4.5s;"></div>

  <div class="frame">
    <div class="logo-container">
      <!-- Insert selected logo design SVG -->
      ${selectedLogoSvgString}
    </div>
    
    <h1>${config.brandTitle}</h1>
    <div class="subtitle">${config.brandSubtitle}</div>
    <p class="tagline">${config.brandTagline}</p>
    
    <div class="chips">
      ${config.techChips.map(c => `<span class="chip">${c}</span>`).join('\n      ')}
    </div>
    
    <div class="progress-bar">
      <div class="progress-fill"></div>
    </div>
    <div class="build-slug">${config.appVersion} · UGANDA AQUA-FEED</div>
  </div>

</body>
</html>`;

  // React tsx snippet
  const reactCodeValue = `import React from 'react';

export const SplashView: React.FC = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[${colors.primary}] text-white">
      {/* Background radial soft light */}
      <div className="absolute top-[-100px] left-[-100px] w-80 h-80 rounded-full blur-[100px] opacity-[0.08] bg-[${colors.accent}] pointer-events-none" />
      
      {/* Container card */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-sm px-6">
        
        {/* Logo Shield */}
        <div className="p-4.5 rounded-full border border-white/5 bg-white/[0.03] shadow-xl mb-6">
          {/* SVG representation goes here */}
        </div>

        <h1 className="text-2xl font-black tracking-tight text-white mb-1.5">
          ${config.brandTitle}
        </h1>
        <p className="text-[10px] uppercase font-extrabold tracking-[0.2em] text-[${colors.accent}] mb-4">
          ${config.brandSubtitle}
        </p>
        <p className="text-[11.5px] leading-relaxed text-[${colors.textMuted}] max-w-[240px] mb-6">
          ${config.brandTagline}
        </p>

        {/* Component Tag Chips */}
        <div className="flex flex-wrap justify-center gap-1.5 mb-8">
          ${config.techChips.map(c => `
          <span className="text-[9px] font-bold px-2.5 py-0.5 rounded border border-[${colors.accent}]/30 text-[${colors.accent}] uppercase shrink-0">
            ${c}
          </span>`).join('')}
        </div>

        {/* Load indicators */}
        <div className="w-32 h-0.5 rounded-full bg-white/10 overflow-hidden mb-3">
          <div className="h-full rounded-full bg-[${colors.accent}] animate-pulse" style={{ width: '60%' }} />
        </div>
        
        <span className="text-[8px] font-mono tracking-widest text-[${colors.textMuted}]/40 uppercase">
          ${config.appVersion} · MULTI-DEVICE EDGE CONTROL
        </span>
      </div>
    </div>
  );
};`;

  return (
    <div className="flex flex-col gap-6">

      {/* 🚀 DOWNLOAD COMPLETE SOURCE CODE ZIP CARD */}
      <div 
        id="download-full-project-zip-card"
        className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 p-5 rounded-2xl text-white shadow-md relative overflow-hidden group border border-emerald-500/20"
      >
        <div className="absolute right-0 bottom-0 w-32 h-32 bg-white opacity-[0.06] rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-all duration-700" />
        <div className="absolute left-10 top-2 w-20 h-20 bg-teal-400 opacity-[0.08] rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1">
            <span className="text-[9px] font-bold uppercase tracking-widest bg-white/20 px-2.5 py-0.5 rounded-full border border-white/10 text-white select-none">
              Complete Project Zip Package
            </span>
            <h2 className="text-sm md:text-base font-black tracking-tight mt-2.5 mb-1 text-white leading-snug">
              Download Full Source Code
            </h2>
            <p className="text-[11px] text-emerald-100 opacity-90 leading-relaxed max-w-xl">
              Get the entire fully-configured React + Vite SPA codebase, TypeScript schemas, beautiful extra screens, theme libraries, configurations, and vector styles bundled into a single offline-friendly ZIP archive.
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-stretch md:items-end gap-1.5 min-w-[140px]">
            <button
              onClick={onDownloadZip}
              disabled={zipStatus === 'zipping'}
              className="w-full md:w-auto py-2 px-4 rounded-xl text-[10px] font-extrabold flex items-center justify-center gap-1.5 shadow-md bg-white hover:bg-slate-50 text-emerald-850 cursor-pointer transition active:scale-95 disabled:opacity-75 disabled:pointer-events-none"
              style={{ color: '#1b4332' }}
            >
              {zipStatus === 'zipping' ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Archive className="w-3.5 h-3.5" />
              )}
              {zipStatus === 'zipping' ? 'Packing Code...' : zipStatus === 'done' ? 'Downloaded!' : 'Download ZIP'}
            </button>
            {zipProgressMsg && (
              <span className="text-[9px] font-mono font-medium text-emerald-250 text-center md:text-right block animate-pulse">
                {zipProgressMsg}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* RAW SVG OPTION */}
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-amber-500" />
            Optimized Brand SVG
          </h3>
          <button
            onClick={() => handleCopy('svg', selectedLogoSvgString)}
            className="px-2.5 py-1 text-[10px] font-bold bg-gray-50 border border-gray-200 hover:bg-gray-100 text-gray-700 rounded-lg flex items-center gap-1 transition"
          >
            {copyStatus['svg'] ? (
              <>
                <Check className="w-3 h-3 text-emerald-600" />
                Copied XML
              </>
            ) : (
              <>
                <Clipboard className="w-3 h-3 text-gray-500" />
                Copy SVG Code
              </>
            )}
          </button>
        </div>
        <p className="text-[11px] text-gray-400 mb-4 leading-normal">
          This vector element is optimized dynamically with your brand colors ({colors.primary} and {colors.accent}) for direct import into design software like Adobe Illustrator or Figma.
        </p>

        <div className="bg-gray-900 rounded-xl p-3 max-h-40 overflow-y-auto border border-gray-800">
          <pre className="text-[9.5px] font-mono text-gray-300 leading-normal select-all">
            {selectedLogoSvgString}
          </pre>
        </div>
      </div>

      {/* MOBILE ENGINE WIDGET */}
      <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-sm relative">
        <div className="absolute top-4 right-4 text-[9px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100 font-bold uppercase">
          Mobile Widget (Dart)
        </div>

        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5 mb-2">
          <FileCode className="w-4.5 h-4.5 text-blue-600" />
          Dart Native Code
        </h3>
        <p className="text-[11px] text-gray-400 mb-4 leading-normal">
          Complete, self-contained Dart StatefulWidget matching the exact specifications of Version 1.0 mobile frameworks. Includes automatic simulated connection boot states.
        </p>

        <div className="bg-gray-900 rounded-xl p-3.5 relative border border-gray-800">
          <button
            onClick={() => handleCopy('dart', flutterCode)}
            className="absolute top-3 right-3 p-1.5 bg-gray-800 hover:bg-gray-750 text-gray-300 border border-gray-700 rounded-lg flex items-center gap-1 text-[9.5px] transition"
          >
            {copyStatus['dart'] ? (
              <Check className="w-3 h-3 text-green-400" />
            ) : (
              <Clipboard className="w-3 h-3" />
            )}
            {copyStatus['dart'] ? 'Copied Widget' : 'Copy'}
          </button>
          
          <div className="max-h-52 overflow-y-auto">
            <pre className="text-[9.5px] font-mono text-gray-300 leading-normal select-all">
              {flutterCode}
            </pre>
          </div>
        </div>
      </div>

      {/* WEB STANDARD HTML TEMPLATE */}
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
            <Layers className="w-4.5 h-4.5 text-indigo-600" />
            Pure HTML & CSS Distribution
          </h3>
          <button
            onClick={() => handleCopy('html', htmlCssTemplate)}
            className="px-2.5 py-1 text-[10px] font-bold bg-indigo-50 border border-indigo-100/50 hover:bg-indigo-100 text-indigo-700 rounded-lg flex items-center gap-1 transition"
          >
            {copyStatus['html'] ? (
              <Check className="w-3 h-3 text-indigo-600 animate-pulse" />
            ) : (
              <Clipboard className="w-3 h-3" />
            )}
            {copyStatus['html'] ? 'Copied Overlay' : 'Copy Template'}
          </button>
        </div>
        <p className="text-[11px] text-gray-400 mb-4 leading-normal">
          A single-file HTML & CSS representation inspired by the exact style you like, embedding active background bubbling animations and custom responsive SVG elements.
        </p>

        <div className="bg-gray-900 rounded-xl p-3 max-h-48 overflow-y-auto border border-gray-800">
          <pre className="text-[9.5px] font-mono text-gray-300 leading-normal select-all">
            {htmlCssTemplate}
          </pre>
        </div>
      </div>

      {/* REACT TSX COMPONENT */}
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
            <FileCode className="w-4.5 h-4.5 text-emerald-600" />
            React TSX component
          </h3>
          <button
            onClick={() => handleCopy('react', reactCodeValue)}
            className="px-2.5 py-1 text-[10px] font-bold bg-emerald-50 border border-emerald-100 hover:bg-emerald-100 text-emerald-700 rounded-lg flex items-center gap-1 transition"
          >
            {copyStatus['react'] ? (
              <Check className="w-3 h-3 text-emerald-600" />
            ) : (
              <Clipboard className="w-3 h-3" />
            )}
            {copyStatus['react'] ? 'Copied JSX' : 'Copy React'}
          </button>
        </div>
        <p className="text-[11px] text-gray-400 mb-4 leading-normal">
          A modular, production-ready React typescript component styled with standard Tailwind utility classes, ready to use on web sidecars or promotional pages.
        </p>

        <div className="bg-gray-900 rounded-xl p-3 max-h-48 overflow-y-auto border border-gray-800">
          <pre className="text-[9.5px] font-mono text-gray-300 leading-normal">
            {reactCodeValue}
          </pre>
        </div>
      </div>

      {/* INSTRUCTION FOOTNOTE */}
      <div className="bg-emerald-50/40 p-4.5 rounded-2xl border border-emerald-100 flex items-start gap-3">
        <Info className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
        <div className="text-[11px] text-emerald-800 leading-relaxed font-medium">
          <strong>Integration Tip:</strong> The Dart code references standard colors using hexadecimal values extracted directly from your current active selection. To download additional PNG assets, you can right-click the generated illustrations located in the Design Concepts tab.
        </div>
      </div>

    </div>
  );
};
