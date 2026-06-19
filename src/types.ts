export type ThemeId = 'dark-forest' | 'light-cream' | 'cyber-blue' | 'earth-sunset' | 'minimal-navy';

export type LogoStyleId = 'tilapia-emblem' | 'geometric-droplet' | 'aquatic-wave' | 'retro-badge' | 'logo-v1' | 'logo-v2' | 'logo-v3' | 'logo-v4' | 'logo-v5';

export type LoaderStyleId = 'progress' | 'pulse-dots' | 'accent-bar';

export interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  textMain: string;
  textMuted: string;
}

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  colors: ColorPalette;
  description: string;
}

export interface LogoConfig {
  id: LogoStyleId;
  name: string;
  description: string;
  designerNote: string;
}

export interface CustomConfig {
  brandTitle: string;
  brandSubtitle: string;
  brandTagline: string;
  appVersion: string;
  themeId: ThemeId;
  logoStyle: LogoStyleId;
  loaderStyle: LoaderStyleId;
  techChips: string[];
}
