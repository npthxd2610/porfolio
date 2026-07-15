'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface ProjectConfig {
  name: string;
  desc: string;
  iconType: string;
  href: string;
}

export interface TechStackConfig {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface SocialConfig {
  id: string;
  platform: string;
  url: string;
  iconType: string;
}

export interface CustomCardConfig {
  id: string;
  title: string;
  content: string;
  iconType: string;
}

export interface TrackConfig {
  id: string;
  name: string;
  url: string;
  albumArtUrl?: string;
}
export interface CardLayout {
  id: string;
  colSpan: number;
  rowSpan: number;
}

export interface ConfigData {
  theme: {
    primaryColor: string;
    syncWithSpotify: boolean;
    fontFamily: string;
    backgroundUrl: string;
    backgroundOverlay: string;
    backgroundStyle: 'blobs' | 'particles' | 'matrix' | 'none';
    cursorStyle: 'glow' | 'trail' | 'none';
    cardStyle: 'solid' | 'glass' | 'neon';
    nameAnimation: 'fade' | 'glitch' | 'typewriter' | 'glow';
    
    // New Colors
    descriptionColor?: string;
    displayNameColor?: string;
    iconColor?: string;
    audioControlColor?: string;
    backgroundEffectColor?: string;
    backgroundColor?: string;
    cardBackgroundColor?: string;
    
    // New Settings
    cardOpacity?: number;
    cardBlur?: number;
    cardAlignment?: 'left' | 'center' | 'right';
    infoAlignment?: 'row' | 'col';
  };
  layout: {
    showProfile: boolean;
    showDiscord: boolean;
    showProjects: boolean;
    showPlaylist: boolean;
    showClickToEnter: boolean;
    showThemeToggle: boolean;
    showTechStack: boolean;
    cardOrder?: string[];
    cardLayouts?: CardLayout[];
  };
  profile: {
    name: string;
    displayName: string;
    avatarUrl: string;
    discordId: string;
    badgeText: string;
    bio1: string;
    bio2: string;
    location?: string;
    enterPageText?: string;
  };
  toggles?: {
    expandBio?: boolean;
    likeSystem?: boolean;
    monochromeIcons?: boolean;
    largeLinks?: boolean;
    titleEffect?: boolean;
    volumeControl?: boolean;
    descriptionWave?: boolean;
    glowName?: boolean;
    glowIcon?: boolean;
  };
  socials: SocialConfig[];
  techStack: TechStackConfig[];
  projects: ProjectConfig[];
  customCards: CustomCardConfig[];
  playlist: TrackConfig[];
}

interface ConfigContextType {
  config: ConfigData | null;
  refreshConfig: () => Promise<void>;
}

const ConfigContext = createContext<ConfigContextType>({
  config: null,
  refreshConfig: async () => {},
});

export function ConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<ConfigData | null>(null);

  const fetchConfig = async () => {
    try {
      const res = await fetch('/api/config');
      if (res.ok) {
        const data = await res.json();
        setConfig(data);
      }
    } catch (err) {
      console.error('Failed to fetch config:', err);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchConfig();
  }, []);

  // Compute dynamic styles based on theme config
  const dynamicStyles = config ? `
    @import url('https://fonts.googleapis.com/css2?family=${config.theme.fontFamily.replace(' ', '+')}:wght@400;500;600;700&display=swap');
    
    :root {
      --m3-primary: ${config.theme.primaryColor};
      --m3-surface-tint: ${config.theme.primaryColor};
      --font-family: '${config.theme.fontFamily}', sans-serif;
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --m3-primary: ${config.theme.primaryColor};
        --m3-surface-tint: ${config.theme.primaryColor};
      }
    }
  ` : '';

  return (
    <ConfigContext.Provider value={{ config, refreshConfig: fetchConfig }}>
      {config && (
        <style dangerouslySetInnerHTML={{ __html: dynamicStyles }} />
      )}
      {/* Render children even if config is null initially, components will handle loading state */}
      {children}
    </ConfigContext.Provider>
  );
}

export const useConfig = () => useContext(ConfigContext);
