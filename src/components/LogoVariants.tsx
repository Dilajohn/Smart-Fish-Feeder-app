import React from 'react';
import { LogoStyleId } from '../types';

export const logoDescriptions: Record<LogoStyleId, { name: string; desc: string; concept: string }> = {
  'tilapia-emblem': {
    name: 'Tilapia Circular Horizon',
    desc: 'An elegant circular crest depicting a tilapia swimming gracefully in synchronized concentric waves with precision node accents.',
    concept: 'The perfect marriage of nature and technology. The circles represent both ripples in the fish ponds and the automated feed cycles, framed by cloud sync nodes.',
  },
  'geometric-droplet': {
    name: 'Precision Aquaculture Droplet',
    desc: 'A modern, geometric drop shape where the interior negative space forms a clean fish profile and calibrated portions.',
    concept: 'Represents the water environment and precise portion calibration. Simple, high-contrast, scales down beautifully as a mobile launcher icon.',
  },
  'aquatic-wave': {
    name: 'Telemetry Signal & Sea Link',
    desc: 'Dynamic, flowing wave lines that seamlessly blend into a high-tech wireless signal with a fish silhouette swimming upwards.',
    concept: 'Stresses the real-time connectivity and wireless telemetry framework. Upward motion shows growth and productivity.',
  },
  'retro-badge': {
    name: 'Agri-Tech Sovereign Badge',
    desc: 'A premium, bold badge layout emphasizing the organic nature of tilapia farming combined with a star-spangled feeding ring.',
    concept: 'A trusted, premium seal-of-quality logo. Features safe feeding rings and classic agricultural design values to instill user confidence.',
  },
  'logo-v1': {
    name: 'Digital Waves (Option 1)',
    desc: 'Feeder base with integrated dynamic waves, food pellets, and dual-tone emerald tilapia with vibrant orange tail.',
    concept: 'Demonstrates physical feeder mechanics operating in precision harmony with wireless communication pulses.',
  },
  'logo-v2': {
    name: 'Vibrant Pellets (Option 2)',
    desc: 'An enhanced layout featuring circular feed pellets, a solid control housing, and a curved tilapia silhouette.',
    concept: 'Draws focus to calibrated distribution of nutrient-rich feedback cycles and device stability.',
  },
  'logo-v3': {
    name: 'Leaping Silhouette (Option 3)',
    desc: 'A side-profile perspective of the tilapia leaping above the main electronic feed unit.',
    concept: 'Symbolizes health, aquaculture vitality, and robust system performance under automatic schedules.',
  },
  'logo-v4': {
    name: 'SmartFish Wordmark (Option 4)',
    desc: 'A combined typographic brand badge featuring the dual-tone tilapia and custom-cut bold wordmark.',
    concept: 'Ideal for product decals, high-resolution physical stamps, and premium customer-facing layouts.',
  },
  'logo-v5': {
    name: 'Soft Ambient Badge (Option 5)',
    desc: 'A minimalist circular layout nesting the tilapia swim trail and the scheduler base within a subtle backing.',
    concept: 'Optimized as an ultra-clean application launcher emblem that radiates modern craft and quiet assurance.',
  },
};

// Render SVG elements dynamically
export const LogoSvg: React.FC<{
  styleId: LogoStyleId;
  primary: string;
  secondary: string;
  accent: string;
  size?: number;
  className?: string;
}> = ({ styleId, primary, secondary, accent, size = 100, className = '' }) => {
  switch (styleId) {
    case 'tilapia-emblem':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer sync ring */}
          <circle cx="50" cy="50" r="45" stroke={accent} strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
          <circle cx="50" cy="50" r="40" stroke={accent} strokeWidth="2" />
          
          {/* Precision Nodes */}
          <circle cx="50" cy="5" r="3" fill={accent} />
          <circle cx="95" cy="50" r="2.5" fill={accent} />
          <circle cx="5" cy="50" r="2.5" fill={accent} />
          <circle cx="50" cy="95" r="3" fill={accent} />

          {/* Internal ripple wave lines */}
          <path d="M22 62 C 35 55, 65 55, 78 62" stroke={secondary} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          <path d="M28 68 C 38 63, 62 63, 72 68" stroke={secondary} strokeWidth="1" strokeLinecap="round" opacity="0.4" />

          {/* Golden Tilapia Fish */}
          <path
            d="M25 50 C 35 38, 55 35, 68 45 C 72 41, 78 40, 83 42 C 80 47, 81 53, 83 58 C 78 60, 72 59, 68 55 C 55 65, 35 62, 25 50 Z"
            fill={accent}
          />
          {/* Fish Tail */}
          <path d="M26 50 L 14 38 L 17 50 L 14 62 Z" fill={accent} />
          {/* Fin Lines & Details */}
          <path d="M42 41 C 45 35, 55 35, 58 39" stroke={primary} strokeWidth="1" strokeLinecap="round" />
          <circle cx="72" cy="47" r="1.5" fill={primary} />
          
          {/* Decorative water bubble */}
          <circle cx="78" cy="34" r="1.5" fill={secondary} opacity="0.8" />
          <circle cx="82" cy="28" r="0.8" fill={secondary} opacity="0.5" />
        </svg>
      );

    case 'geometric-droplet':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Modern calibration droplet background */}
          <path
            d="M50 4 C 50 4, 15 45, 15 68 C 15 85.5, 30.5 100, 50 100 C 69.5 100, 85 85.5, 85 68 C 85 45, 50 4, 50 4 Z"
            fill={secondary}
            opacity="0.15"
          />
          
          <path
            d="M50 6 C 50 6, 18 46, 18 68 C 18 84, 32 97, 50 97 C 68 97, 82 84, 82 68 C 82 46, 50 6, 50 6 Z"
            stroke={accent}
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Calibration Marks (Feeder levels) */}
          <line x1="72" y1="50" x2="78" y2="50" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <line x1="74" y1="62" x2="78" y2="62" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <line x1="72" y1="74" x2="78" y2="74" stroke={accent} strokeWidth="2" strokeLinecap="round" />

          {/* Futuristic Fish swimming inside */}
          <g transform="translate(5, 5)">
            <path
              d="M20 58 C 28 46, 53 46, 61 58 C 53 70, 28 71, 20 58 Z"
              fill={accent}
            />
            {/* Tail */}
            <path
              d="M21 58 L 8 48 L 12 58 L 8 68 Z"
              fill={accent}
            />
            {/* Eye */}
            <circle cx="53" cy="58" r="2" fill={secondary} />
            {/* Precision crosshair center representing autonomous feed point */}
            <circle cx="45" cy="58" r="9" stroke={primary} strokeWidth="1.5" strokeDasharray="2 2" />
          </g>
        </svg>
      );

    case 'aquatic-wave':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Signal / wifi curves echoing natural waves */}
          <path d="M20 30 A 45 45 0 0 1 80 30" stroke={secondary} strokeWidth="3" strokeLinecap="round" opacity="0.3" />
          <path d="M30 42 A 30 30 0 0 1 70 42" stroke={accent} strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          <path d="M40 54 A 15 15 0 0 1 60 54" stroke={secondary} strokeWidth="3.5" strokeLinecap="round" />

          {/* Centered transmission node */}
          <circle cx="50" cy="54" r="4.5" fill={accent} />

          {/* Fish leaping out, completing the loop */}
          <path
            d="M32 75 C 38 60, 62 60, 68 75 C 65 77, 50 82, 32 75 Z"
            fill={accent}
            transform="rotate(-23, 50, 75)"
          />
          {/* Ribbon Tail */}
          <path
            d="M33 77 L 23 85 L 29 76 L 22 71 Z"
            fill={accent}
            transform="rotate(-23, 50, 75)"
          />
          <circle cx="61" cy="73" r="1" fill={primary} transform="rotate(-23, 50, 75)" />

          {/* Dynamic Telemetry Spark */}
          <line x1="50" y1="54" x2="50" y2="90" stroke={accent} strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="50" cy="90" r="3" fill={accent} />
        </svg>
      );

    case 'retro-badge':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Octagonal/Retro background with safety rings */}
          <rect x="10" y="10" width="80" height="80" rx="40" stroke={accent} strokeWidth="3" />
          <rect x="15" y="15" width="70" height="70" rx="35" stroke={accent} strokeWidth="1" strokeDasharray="6 2" opacity="0.7" />
          
          {/* Four golden corner diamonds indicating agricultural roots */}
          <rect x="47" y="4" width="6" height="6" fill={accent} transform="rotate(45, 50, 7)" />
          <rect x="91" y="47" width="6" height="6" fill={accent} transform="rotate(45, 94, 50)" />
          <rect x="47" y="90" width="6" height="6" fill={accent} transform="rotate(45, 50, 93)" />
          <rect x="4" y="47" width="6" height="6" fill={accent} transform="rotate(45, 7, 50)" />

          {/* Center Fish & Star */}
          <path
            d="M30 50 C 40 40, 60 40, 70 50 C 60 60, 40 60, 30 50 Z"
            fill={accent}
          />
          {/* Geometric Tail */}
          <path d="M30 50 L 20 42 L 20 58 Z" fill={accent} />
          
          {/* North Star represent timing / scheduling (RTC clock) */}
          <path d="M50 20 L 52 26 L 58 28 L 52 30 L 50 36 L 48 30 L 42 28 L 48 26 Z" fill={accent} />
          
          {/* Calibrated feeding pellets */}
          <circle cx="36" cy="33" r="2.5" fill={secondary} />
          <circle cx="64" cy="33" r="2.5" fill={secondary} />
          <circle cx="36" cy="67" r="2.5" fill={secondary} />
          <circle cx="64" cy="67" r="2.5" fill={secondary} />
        </svg>
      );

    case 'logo-v1':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 200 200"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Custom user representation 1 with theme palette mapping */}
          <rect x="50" y="130" width="100" height="35" rx="8" fill={primary} />
          <rect x="65" y="105" width="70" height="35" rx="5" fill={secondary} />
          {/* WiFi symbol */}
          <circle cx="100" cy="118" r="4" fill={accent} />
          <path d="M85 125 Q100 110 115 125" stroke={accent} strokeWidth="3" fill="none" />
          {/* Food */}
          <ellipse cx="75" cy="155" rx="8" ry="5" fill="#FF6B00" />
          <ellipse cx="90" cy="152" rx="7" ry="6" fill="#FF9A00" />
          <ellipse cx="105" cy="154" rx="8" ry="4" fill="#FF6B00" />
          {/* Fish */}
          <path d="M45 70 Q80 40 130 65 Q145 85 120 110 Q80 95 45 70" fill={primary} />
          <path d="M50 68 Q82 42 125 68 Q140 80 118 105 Q75 92 50 68" fill={accent} />
          {/* Tail */}
          <path d="M40 75 L15 55 L25 80 Z" fill="#FF6B00" />
          {/* Eye */}
          <circle cx="115" cy="72" r="8" fill="white" />
          <circle cx="117" cy="72" r="4" fill={primary} />
        </svg>
      );

    case 'logo-v2':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 200 200"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Custom user representation 2 with theme palette mapping */}
          <rect x="48" y="135" width="104" height="38" rx="10" fill={primary} />
          <rect x="62" y="112" width="76" height="32" rx="6" fill={secondary} />
          {/* WiFi */}
          <circle cx="100" cy="123" r="5" fill={accent} />
          <path d="M80 130 Q100 115 120 130" stroke={accent} strokeWidth="4" fill="none" />
          {/* Food pellets */}
          <circle cx="72" cy="157" r="7" fill="#FF8A00" />
          <circle cx="88" cy="154" r="8" fill="#FF6B00" />
          <circle cx="105" cy="157" r="6" fill="#FF9A00" />
          {/* Fish */}
          <path d="M35 75 Q75 40 135 68 Q150 85 125 115 Q80 100 35 75" fill={primary} />
          <path d="M40 73 Q78 45 130 70 Q145 82 122 108 Q82 95 40 73" fill={accent} />
          {/* Tail */}
          <path d="M32 78 L12 48 L22 88 Z" fill="#FF6B00" />
          {/* Eye */}
          <circle cx="118" cy="70" r="9" fill="#FFFFFF" />
          <circle cx="120" cy="70" r="5" fill={primary} />
        </svg>
      );

    case 'logo-v3':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 200 200"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Custom user representation 3 with theme palette mapping */}
          <rect x="45" y="140" width="110" height="35" rx="8" fill={primary} />
          <rect x="60" y="115" width="80" height="35" rx="6" fill={secondary} />
          <circle cx="100" cy="125" r="6" fill={accent} />
          {/* Fish (side view - leaping) */}
          <path d="M30 80 Q70 45 125 55 Q160 75 145 105 Q100 115 55 95 Z" fill={primary} />
          <path d="M35 78 Q72 48 122 58 Q155 73 142 100 Q95 110 55 93 Z" fill={accent} />
          {/* Tail */}
          <path d="M28 82 L8 55 L18 95 Z" fill="#FF6B00" />
          {/* Eye */}
          <circle cx="125" cy="68" r="8" fill="white" />
          <circle cx="127" cy="67" r="4" fill={primary} />
        </svg>
      );

    case 'logo-v4':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 200 220"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Custom user representation 4 with theme palette mapping */}
          <rect x="48" y="135" width="104" height="38" rx="10" fill={primary} />
          <rect x="62" y="112" width="76" height="32" rx="6" fill={secondary} />
          <circle cx="100" cy="123" r="5" fill={accent} />
          {/* Fish */}
          <path d="M35 75 Q75 40 135 68 Q150 85 125 115 Q80 100 35 75" fill={primary} />
          <path d="M40 73 Q78 45 130 70 Q145 82 122 108 Q82 95 40 73" fill={accent} />
          <path d="M32 78 L12 48 L22 88 Z" fill="#FF6B00" />
          {/* Text */}
          <text x="100" y="195" textAnchor="middle" fill={primary} fontFamily="Inter, sans-serif" fontSize="20" fontWeight="bold" letterSpacing="0.05em">SMARTFISH</text>
        </svg>
      );

    case 'logo-v5':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 200 200"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Custom user representation 5 with theme palette mapping */}
          <circle cx="100" cy="100" r="95" fill={primary} fillOpacity="0.1" />
          {/* Feeder */}
          <rect x="55" y="125" width="90" height="32" rx="8" fill={primary} />
          <rect x="67" y="108" width="66" height="25" rx="5" fill={secondary} />
          {/* Fish */}
          <path d="M45 75 Q80 45 130 70 Q145 88 120 115 Q75 100 45 75" fill={accent} />
          <path d="M38 78 L18 52 L28 88 Z" fill="#FF6B00" />
        </svg>
      );
  }
};

// Generates stringified SVG XML source code for seamless download/copy
export const getLogoSvgString = (
  styleId: LogoStyleId,
  primary: string,
  secondary: string,
  accent: string
): string => {
  const styles: Record<LogoStyleId, string> = {
    'tilapia-emblem': `<svg width="512" height="512" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="45" stroke="${accent}" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.6" />
  <circle cx="50" cy="50" r="40" stroke="${accent}" stroke-width="2" />
  <circle cx="50" cy="5" r="3" fill="${accent}" />
  <circle cx="95" cy="50" r="2.5" fill="${accent}" />
  <circle cx="5" cy="50" r="2.5" fill="${accent}" />
  <circle cx="50" cy="95" r="3" fill="${accent}" />
  <path d="M22 62 C 35 55, 65 55, 78 62" stroke="${secondary}" stroke-width="1.5" stroke-linecap="round" opacity="0.6" />
  <path d="M28 68 C 38 63, 62 63, 72 68" stroke="${secondary}" stroke-width="1" stroke-linecap="round" opacity="0.4" />
  <path d="M25 50 C 35 38, 55 35, 68 45 C 72 41, 78 40, 83 42 C 80 47, 81 53, 83 58 C 78 60, 72 59, 68 55 C 55 65, 35 62, 25 50 Z" fill="${accent}" />
  <path d="M26 50 L 14 38 L 17 50 L 14 62 Z" fill="${accent}" />
  <path d="M42 41 C 45 35, 55 35, 58 39" stroke="${primary}" stroke-width="1" stroke-linecap="round" />
  <circle cx="72" cy="47" r="1.5" fill="${primary}" />
  <circle cx="78" cy="34" r="1.5" fill="${secondary}" opacity="0.8" />
  <circle cx="82" cy="28" r="0.8" fill="${secondary}" opacity="0.5" />
</svg>`,
    'geometric-droplet': `<svg width="512" height="512" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M50 4 C 50 4, 15 45, 15 68 C 15 85.5, 30.5 100, 50 100 C 69.5 100, 85 85.5, 85 68 C 85 45, 50 4, 50 4 Z" fill="${secondary}" opacity="0.15" />
  <path d="M50 6 C 50 6, 18 46, 18 68 C 18 84, 32 97, 50 97 C 68 97, 82 84, 82 68 C 82 46, 50 6, 50 6 Z" stroke="${accent}" stroke-width="3" stroke-linejoin="round" />
  <line x1="72" y1="50" x2="78" y2="50" stroke="${accent}" stroke-width="2" stroke-linecap="round" />
  <line x1="74" y1="62" x2="78" y2="62" stroke="${accent}" stroke-width="2" stroke-linecap="round" />
  <line x1="72" y1="74" x2="78" y2="74" stroke="${accent}" stroke-width="2" stroke-linecap="round" />
  <g transform="translate(5, 5)">
    <path d="M20 58 C 28 46, 53 46, 61 58 C 53 70, 28 71, 20 58 Z" fill="${accent}" />
    <path d="M21 58 L 8 48 L 12 58 L 8 68 Z" fill="${accent}" />
    <circle cx="53" cy="58" r="2" fill="${secondary}" />
    <circle cx="45" cy="58" r="9" stroke="${primary}" stroke-width="1.5" stroke-dasharray="2 2" />
  </g>
</svg>`,
    'aquatic-wave': `<svg width="512" height="512" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M20 30 A 45 45 0 0 1 80 30" stroke="${secondary}" stroke-width="3" stroke-linecap="round" opacity="0.3" />
  <path d="M30 42 A 30 30 0 0 1 70 42" stroke="${accent}" stroke-width="3" stroke-linecap="round" opacity="0.6" />
  <path d="M40 54 A 15 15 0 0 1 60 54" stroke="${secondary}" stroke-width="3.5" stroke-linecap="round" />
  <circle cx="50" cy="54" r="4.5" fill="${accent}" />
  <path d="M32 75 C 38 60, 62 60, 68 75 C 65 77, 50 82, 32 75 Z" fill="${accent}" transform="rotate(-23, 50, 75)" />
  <path d="M33 77 L 23 85 L 29 76 L 22 71 Z" fill="${accent}" transform="rotate(-23, 50, 75)" />
  <circle cx="61" cy="73" r="1" fill="${primary}" transform="rotate(-23, 50, 75)" />
  <line x1="50" y1="54" x2="50" y2="90" stroke="${accent}" stroke-width="1.5" stroke-dasharray="3 3" />
  <circle cx="50" cy="90" r="3" fill="${accent}" />
</svg>`,
    'retro-badge': `<svg width="512" height="512" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="80" height="80" rx="40" stroke="${accent}" stroke-width="3" />
  <rect x="15" y="15" width="70" height="70" rx="35" stroke="${accent}" stroke-width="1" stroke-dasharray="6 2" opacity="0.7" />
  <rect x="47" y="4" width="6" height="6" fill="${accent}" transform="rotate(45, 50, 7)" />
  <rect x="91" y="47" width="6" height="6" fill="${accent}" transform="rotate(45, 94, 50)" />
  <rect x="47" y="90" width="6" height="6" fill="${accent}" transform="rotate(45, 50, 93)" />
  <rect x="4" y="47" width="6" height="6" fill="${accent}" transform="rotate(45, 7, 50)" />
  <path d="M30 50 C 40 40, 60 40, 70 50 C 60 60, 40 60, 30 50 Z" fill="${accent}" />
  <path d="M30 50 L 20 42 L 20 58 Z" fill="${accent}" />
  <path d="M50 20 L 52 26 L 58 28 L 52 30 L 50 36 L 48 30 L 42 28 L 48 26 Z" fill="${accent}" />
  <circle cx="36" cy="33" r="2.5" fill="${secondary}" />
  <circle cx="64" cy="33" r="2.5" fill="${secondary}" />
  <circle cx="36" cy="67" r="2.5" fill="${secondary}" />
  <circle cx="64" cy="67" r="2.5" fill="${secondary}" />
</svg>`,
    'logo-v1': `<svg width="512" height="512" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="50" y="130" width="100" height="35" rx="8" fill="${primary}" />
  <rect x="65" y="105" width="70" height="35" rx="5" fill="${secondary}" />
  <circle cx="100" cy="118" r="4" fill="${accent}" />
  <path d="M85 125 Q100 110 115 125" stroke="${accent}" stroke-width="3" fill="none" />
  <ellipse cx="75" cy="155" rx="8" ry="5" fill="#FF6B00" />
  <ellipse cx="90" cy="152" rx="7" ry="6" fill="#FF9A00" />
  <ellipse cx="105" cy="154" rx="8" ry="4" fill="#FF6B00" />
  <path d="M45 70 Q80 40 130 65 Q145 85 120 110 Q80 95 45 70" fill="${primary}" />
  <path d="M50 68 Q82 42 125 68 Q140 80 118 105 Q75 92 50 68" fill="${accent}" />
  <path d="M40 75 L15 55 L25 80 Z" fill="#FF6B00" />
  <circle cx="115" cy="72" r="8" fill="white" />
  <circle cx="117" cy="72" r="4" fill="${primary}" />
</svg>`,
    'logo-v2': `<svg width="512" height="512" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="48" y="135" width="104" height="38" rx="10" fill="${primary}" />
  <rect x="62" y="112" width="76" height="32" rx="6" fill="${secondary}" />
  <circle cx="100" cy="123" r="5" fill="${accent}" />
  <path d="M80 130 Q100 115 120 130" stroke="${accent}" stroke-width="4" fill="none" />
  <circle cx="72" cy="157" r="7" fill="#FF8A00" />
  <circle cx="88" cy="154" r="8" fill="#FF6B00" />
  <circle cx="105" cy="157" r="6" fill="#FF9A00" />
  <path d="M35 75 Q75 40 135 68 Q150 85 125 115 Q80 100 35 75" fill="${primary}" />
  <path d="M40 73 Q78 45 130 70 Q145 82 122 108 Q82 95 40 73" fill="${accent}" />
  <path d="M32 78 L12 48 L22 88 Z" fill="#FF6B00" />
  <circle cx="118" cy="70" r="9" fill="#FFFFFF" />
  <circle cx="120" cy="70" r="5" fill="${primary}" />
</svg>`,
    'logo-v3': `<svg width="512" height="512" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="45" y="140" width="110" height="35" rx="8" fill="${primary}" />
  <rect x="60" y="115" width="80" height="35" rx="6" fill="${secondary}" />
  <circle cx="100" cy="125" r="6" fill="${accent}" />
  <path d="M30 80 Q70 45 125 55 Q160 75 145 105 Q100 115 55 95 Z" fill="${primary}" />
  <path d="M35 78 Q72 48 122 58 Q155 73 142 100 Q95 110 55 93 Z" fill="${accent}" />
  <path d="M28 82 L8 55 L18 95 Z" fill="#FF6B00" />
  <circle cx="125" cy="68" r="8" fill="white" />
  <circle cx="127" cy="67" r="4" fill="${primary}" />
</svg>`,
    'logo-v4': `<svg width="512" height="512" viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="48" y="135" width="104" height="38" rx="10" fill="${primary}" />
  <rect x="62" y="112" width="76" height="32" rx="6" fill="${secondary}" />
  <circle cx="100" cy="123" r="5" fill="${accent}" />
  <path d="M35 75 Q75 40 135 68 Q150 85 125 115 Q80 100 35 75" fill="${primary}" />
  <path d="M40 73 Q78 45 130 70 Q145 82 122 108 Q82 95 40 73" fill="${accent}" />
  <path d="M32 78 L12 48 L22 88 Z" fill="#FF6B00" />
  <text x="100" y="195" text-anchor="middle" fill="${primary}" font-family="Inter, sans-serif" font-size="20" font-weight="bold" letter-spacing="0.05em">SMARTFISH</text>
</svg>`,
    'logo-v5': `<svg width="512" height="512" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="100" cy="100" r="95" fill="${primary}" fill-opacity="0.1" />
  <rect x="55" y="125" width="90" height="32" rx="8" fill="${primary}" />
  <rect x="67" y="108" width="66" height="25" rx="5" fill="${secondary}" />
  <path d="M45 75 Q80 45 130 70 Q145 88 120 115 Q75 100 45 75" fill="${accent}" />
  <path d="M38 78 L18 52 L28 88 Z" fill="#FF6B00" />
</svg>`,
  };
  return styles[styleId];
};

