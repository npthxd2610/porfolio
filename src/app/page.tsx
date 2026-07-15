'use client';

import { useState, useEffect } from 'react';
import { Background } from '@/components/Background';
import { ClickToEnter } from '@/components/ClickToEnter';
import { ProfileCard } from '@/components/ProfileCard';
import { ProjectsCard } from '@/components/ProjectsCard';
import { PlaylistCard } from '@/components/PlaylistCard';
import { CursorEffect } from '@/components/CursorEffect';
import { useConfig } from '@/components/ConfigProvider';
import { GenericCard } from '@/components/GenericCard';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const DiscordCard = dynamic(() => import('@/components/DiscordCard').then(mod => mod.DiscordCard), { ssr: false });

export default function Home() {
  const { config } = useConfig();
  const [hasEntered, setHasEntered] = useState(false);
  const [timeString, setTimeString] = useState('');

  useEffect(() => {
    if (config && config.layout?.showClickToEnter === false) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHasEntered(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config?.layout?.showClickToEnter]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (config?.toggles?.titleEffect) {
      const originalTitle = config?.profile?.displayName || config?.profile?.name || 'Portfolio';
      let scrollTitle = originalTitle + " | " + originalTitle + " | ";
      const interval = setInterval(() => {
        scrollTitle = scrollTitle.substring(1) + scrollTitle[0];
        document.title = scrollTitle;
      }, 300);
      return () => {
        clearInterval(interval);
        document.title = originalTitle;
      };
    } else if (config) {
      document.title = config?.profile?.displayName || config?.profile?.name || 'Portfolio';
    }
  }, [config?.toggles?.titleEffect, config?.profile?.displayName, config?.profile?.name]);

  const showProfile = config?.layout?.showProfile !== false;
  const showDiscord = config?.layout?.showDiscord !== false;
  const showProjects = config?.layout?.showProjects !== false;
  const showPlaylist = config?.layout?.showPlaylist !== false;

  const defaultLayouts = [
    { id: 'profile', colSpan: 4, rowSpan: 2 },
    { id: 'discord', colSpan: 8, rowSpan: 1 },
    { id: 'projects', colSpan: 4, rowSpan: 1 },
    { id: 'playlist', colSpan: 4, rowSpan: 1 },
    { id: 'customCards', colSpan: 4, rowSpan: 1 }
  ];

  const cardLayouts = config?.layout?.cardLayouts || (config?.layout?.cardOrder ? config.layout.cardOrder.map(id => {
    // Migrate from cardOrder to cardLayouts
    return defaultLayouts.find(l => l.id === id) || { id, colSpan: 4, rowSpan: id === 'profile' ? 2 : 1 };
  }) : defaultLayouts);

  const renderCard = (layout: { id: string, colSpan: number, rowSpan: number }) => {
    const { id, colSpan, rowSpan } = layout;
    
    // Base inline style for all wrappers to apply grid span safely
    const style = {
      gridColumn: `span ${colSpan} / span ${colSpan}`,
      gridRow: `span ${rowSpan} / span ${rowSpan}`
    };

    switch(id) {
      case 'profile':
        if (!showProfile) return null;
        return (
          <div key="profile" className="w-full h-full" style={style}>
            <ProfileCard rowSpan={rowSpan} />
          </div>
        );
      case 'discord':
        if (!showDiscord) return null;
        return (
          <div key="discord" className="w-full h-full" style={style}>
            <DiscordCard />
          </div>
        );
      case 'projects':
        if (!showProjects) return null;
        return (
          <div key="projects" className="w-full h-full" style={style}>
            <ProjectsCard />
          </div>
        );
      case 'playlist':
        if (!showPlaylist) return null;
        return (
          <div key="playlist" className="w-full h-full" style={style}>
            <PlaylistCard />
          </div>
        );
      case 'customCards':
        if (!config?.customCards || config.customCards.length === 0) return null;
        // If customCards is rendered as a group, map over them and give them the group's style
        return config.customCards.map((card, idx) => (
          <div key={`custom-${card.id}`} className="w-full h-full" style={style}>
            <GenericCard card={card} delay={0.8 + idx * 0.1} />
          </div>
        ));
      default:
        return null;
    }
  };

  return (
    <main className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden p-4 sm:p-8 transition-colors duration-500 text-[var(--m3-on-surface)]">

      <CursorEffect />
      <Background />
      
      {config?.layout?.showClickToEnter !== false && (
        <ClickToEnter hasEntered={hasEntered} onEnter={() => setHasEntered(true)} />
      )}
      
      {hasEntered && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
          className="w-full max-w-5xl max-h-[calc(100vh-120px)] grid grid-cols-1 md:grid-cols-12 grid-flow-row-dense gap-4 relative z-10 overflow-visible"
          style={{ gridAutoRows: '240px' }}
        >
          {cardLayouts.map(layout => renderCard(layout))}
        </motion.div>
      )}

      {/* Footer */}
      {hasEntered && (
        <motion.footer
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-6 left-0 right-0 z-10 w-full px-8 max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 m3-body-small"
          style={{ color: 'var(--m3-on-surface-variant)' }}
        >
          <div className="flex items-center gap-2 font-medium">
            Built with ♥ and Material You
          </div>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            {timeString && (
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/5 dark:bg-white/10">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--m3-primary)' }} />
                {timeString}
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/10">
              Next.js + Framer Motion
            </span>
          </div>
        </motion.footer>
      )}
    </main>
  );
}
