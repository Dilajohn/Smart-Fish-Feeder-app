// TS source code packager using Vite raw loaders and dynamic JSZip
import JSZip from 'jszip';

// 1. Root configuration files
import packageJson from '../../package.json?raw';
import tsConfig from '../../tsconfig.json?raw';
import viteConfig from '../../vite.config.ts?raw';
import indexHtml from '../../index.html?raw';
import envExample from '../../.env.example?raw';
import gitIgnore from '../../.gitignore?raw';

// 2. Src folder config & entrypoints
import mainTsx from '../main.tsx?raw';
import indexCss from '../index.css?raw';
import typesTs from '../types.ts?raw';
import appTsx from '../App.tsx?raw';

// 3. Components
import splashView from '../components/SplashView.tsx?raw';
import extraScreens from '../components/ExtraScreens.tsx?raw';
import logoVariants from '../components/LogoVariants.tsx?raw';
import customizerPanel from '../components/CustomizerPanel.tsx?raw';
import designConcepts from '../components/DesignConcepts.tsx?raw';
import exportPanel from '../components/ExportPanel.tsx?raw';

export const handleDownloadProjectZip = async (onProgress?: (msg: string) => void) => {
  try {
    if (onProgress) onProgress('Preparing ZIP engine...');
    const zip = new JSZip();

    // Add root files
    zip.file('package.json', packageJson);
    zip.file('tsconfig.json', tsConfig);
    zip.file('vite.config.ts', viteConfig);
    zip.file('index.html', indexHtml);
    zip.file('.env.example', envExample);
    zip.file('.gitignore', gitIgnore);

    // Add src directory files
    const srcFolder = zip.folder('src');
    if (srcFolder) {
      srcFolder.file('main.tsx', mainTsx);
      srcFolder.file('index.css', indexCss);
      srcFolder.file('types.ts', typesTs);
      srcFolder.file('App.tsx', appTsx);

      // Add src/components files
      const componentsFolder = srcFolder.folder('components');
      if (componentsFolder) {
        componentsFolder.file('SplashView.tsx', splashView);
        componentsFolder.file('ExtraScreens.tsx', extraScreens);
        componentsFolder.file('LogoVariants.tsx', logoVariants);
        componentsFolder.file('CustomizerPanel.tsx', customizerPanel);
        componentsFolder.file('DesignConcepts.tsx', designConcepts);
        componentsFolder.file('ExportPanel.tsx', exportPanel);
      }
    }

    if (onProgress) onProgress('Compiling files in archive...');
    const content = await zip.generateAsync({ type: 'blob' }, (metadata) => {
      if (onProgress) onProgress(`Zipping: ${Math.round(metadata.percent)}%`);
    });

    if (onProgress) onProgress('Downloader triggered...');
    
    // Create elements to download trigger
    const url = window.URL.createObjectURL(content);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ugandan_smart_fish_feeder_app.zip';
    document.body.appendChild(link);
    link.click();
    
    // Clean-up
    setTimeout(() => {
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    }, 100);

    return true;
  } catch (error) {
    console.error('Failed to export full project zip', error);
    throw error;
  }
};
