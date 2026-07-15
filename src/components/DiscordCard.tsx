'use client';

import { useEffect, useState, useRef } from 'react';
import { useLanyardWS } from 'use-lanyard';
import { FaDiscord, FaSpotify } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { CardWrapper } from './CardWrapper';
import { useConfig } from './ConfigProvider';

function formatTime(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function DiscordCard() {
  const { config } = useConfig();
  const discordId = (config?.profile?.discordId || '880749839007248464') as `${bigint}`;
  const data = useLanyardWS(discordId);
  const [secondaryColor, setSecondaryColor] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const [elapsedStr, setElapsedStr] = useState('0:00');
  const [durationStr, setDurationStr] = useState('0:00');

  // Spotify progress bar
  useEffect(() => {
    if (!data?.spotify?.timestamps) return;
    
    const update = () => {
      const { start, end } = data.spotify!.timestamps;
      const now = Date.now();
      const elapsed = Math.max(0, now - start);
      const duration = Math.max(1, end - start);
      
      setProgress(Math.min((elapsed / duration) * 100, 100));
      setElapsedStr(formatTime(elapsed));
      setDurationStr(formatTime(duration));
    };
    
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?.spotify?.timestamps]);

  useEffect(() => {
    if (!data?.spotify?.album_art_url || config?.theme?.syncWithSpotify === false) {
      document.documentElement.style.removeProperty('--m3-primary');
      document.documentElement.style.removeProperty('--m3-primary-container');
      return;
    }
    
    const img = new window.Image();
    img.crossOrigin = "Anonymous";
    img.src = data.spotify.album_art_url;
    
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;
      
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      
      try {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let r = 0, g = 0, b = 0;
        const skip = 4 * 10;
        let count = 0;
        
        for (let i = 0; i < imageData.length; i += skip) {
          r += imageData[i];
          g += imageData[i + 1];
          b += imageData[i + 2];
          count++;
        }
        
        r = Math.floor(r / count);
        g = Math.floor(g / count);
        b = Math.floor(b / count);
        
        const mainColor = `rgb(${r}, ${g}, ${b})`;
        const containerColor = `rgba(${r}, ${g}, ${b}, 0.3)`;
        setSecondaryColor(containerColor);
        
        document.documentElement.style.setProperty('--m3-primary', mainColor);
        document.documentElement.style.setProperty('--m3-primary-container', containerColor);
      } catch (e) {
        console.error("Could not extract color", e);
      }
    };
  }, [data?.spotify?.album_art_url, config?.theme?.syncWithSpotify]);

  if (!data) {
    return (
      <CardWrapper delay={0.4} className="h-full min-h-[240px]">
        <div className="flex items-center justify-center h-full p-6">
          <motion.div 
            className="w-8 h-8 rounded-full"
            style={{ border: '3px solid var(--m3-outline-variant)', borderTopColor: 'var(--m3-primary)' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </CardWrapper>
    );
  }

  const { discord_user, discord_status, spotify, activities } = data;
  const activity = activities.find(a => a.type !== 2);

  const statusConfig: Record<string, { color: string; label: string }> = {
    online: { color: '#43a047', label: 'Online' },
    idle: { color: '#fb8c00', label: 'Idle' },
    dnd: { color: '#e53935', label: 'Do Not Disturb' },
    offline: { color: '#757575', label: 'Offline' },
  };

  const status = statusConfig[discord_status] || statusConfig.offline;

  return (
    <CardWrapper delay={0.4} className="h-full min-h-[240px]">
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      <div className="flex flex-col h-full justify-between p-6">
        
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="relative w-14 h-14 flex-shrink-0">
            <div className="w-14 h-14 rounded-full overflow-hidden relative" style={{ boxShadow: 'var(--elevation-1)' }}>
              <Image
                src={`https://cdn.discordapp.com/avatars/${discord_user.id}/${discord_user.avatar}.png`}
                alt={discord_user.username}
                fill
                sizes="56px"
                className="object-cover"
                unoptimized
              />
            </div>
            {discord_user.avatar_decoration_data && (
              <Image
                src={`https://cdn.discordapp.com/avatar-decoration-presets/${discord_user.avatar_decoration_data.asset}.png`}
                alt="Avatar Decoration"
                fill
                sizes="67px"
                className="absolute inset-0 scale-[1.2] pointer-events-none z-10"
                unoptimized
              />
            )}
            {/* Status dot */}
            <div 
              className="absolute bottom-0 right-0 w-4 h-4 rounded-full z-20"
              style={{ 
                backgroundColor: status.color,
                boxShadow: '0 0 0 2.5px var(--m3-surface-container)' 
              }} 
            />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="m3-title-medium flex items-center gap-2" style={{ color: 'var(--m3-on-surface)' }}>
              <span className="truncate">{discord_user.global_name || discord_user.username}</span>
              <FaDiscord className="flex-shrink-0" style={{ color: 'var(--m3-primary)' }} />
            </h2>
            <p className="m3-body-small" style={{ color: 'var(--m3-on-surface-variant)' }}>
              @{discord_user.username}
            </p>
          </div>
          {/* Status chip */}
          <div 
            className="m3-chip flex-shrink-0"
            style={{ borderColor: status.color, color: status.color }}
          >
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: status.color }} />
            <span className="hidden sm:inline font-medium">{status.label}</span>
          </div>
        </div>

        {/* M3 Divider */}
        <div className="m3-divider my-4" />

        {/* Activity / Spotify */}
        <div 
          className="rounded-[16px] p-4 flex flex-col gap-3 transition-colors duration-300 relative overflow-hidden group"
          style={{ backgroundColor: 'var(--m3-surface)' }}
        >
          {spotify ? (
            <>
              {/* Subtle album art blur backdrop */}
              {spotify.album_art_url && (
                <div 
                  className="absolute inset-0 opacity-[0.07] blur-2xl scale-150 pointer-events-none transition-opacity duration-300 group-hover:opacity-[0.12]"
                  style={{ 
                    backgroundImage: `url(${spotify.album_art_url})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                />
              )}
              <div className="flex items-center gap-4 relative z-10">
                {/* Vinyl Album Art */}
                <div className="relative w-14 h-14 flex-shrink-0">
                  <motion.div 
                    className="w-full h-full rounded-full overflow-hidden"
                    style={{ 
                      boxShadow: `0 4px 12px ${secondaryColor || 'rgba(0,0,0,0.2)'}`,
                      border: '2px solid #111'
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  >
                    <Image 
                      src={spotify.album_art_url || ''} 
                      alt="Album Art" 
                      fill
                      sizes="56px"
                      className="object-cover"
                      unoptimized
                    />
                    {/* Vinyl Center Hole */}
                    <div className="absolute top-1/2 left-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 bg-black rounded-full border border-[#222]">
                      <div className="w-1 h-1 bg-zinc-700 rounded-full mx-auto mt-1" />
                    </div>
                  </motion.div>
                </div>

                <div className="flex flex-col overflow-hidden min-w-0 flex-1">
                  <span 
                    className="m3-label-small flex items-center gap-1.5 mb-1 uppercase tracking-wider" 
                    style={{ color: 'var(--m3-primary)' }}
                  >
                    <FaSpotify size={12} /> Listening to Spotify
                    {/* Equalizer */}
                    <div className="flex gap-0.5 h-3 ml-1">
                      {[1.2, 0.8, 1.4].map((duration, i) => (
                        <motion.div
                          key={i}
                          className="w-0.5 bg-current rounded-full"
                          animate={{ scaleY: [0.3, 1, 0.3] }}
                          transition={{ 
                            duration: duration,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.2 
                          }}
                          style={{ originY: 1 }}
                        />
                      ))}
                    </div>
                  </span>
                  <span className="m3-title-small truncate" style={{ color: 'var(--m3-on-surface)' }}>
                    {spotify.song}
                  </span>
                  <span className="m3-body-small truncate" style={{ color: 'var(--m3-on-surface-variant)' }}>
                    by {spotify.artist}
                  </span>
                </div>
              </div>
              
              {/* Progress and Time */}
              <div className="flex flex-col gap-1.5 relative z-10 mt-1">
                {/* M3 Progress bar */}
                <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--m3-outline-variant)', opacity: 0.4 }}>
                  <motion.div 
                    className="h-full rounded-full"
                    style={{ 
                      backgroundColor: 'var(--m3-primary)',
                      width: `${progress}%`
                    }}
                    transition={{ duration: 0.3, ease: "linear" }}
                  />
                </div>
                {/* Time Labels */}
                <div className="flex justify-between items-center text-[10px] font-medium" style={{ color: 'var(--m3-on-surface-variant)' }}>
                  <span>{elapsedStr}</span>
                  <span>{durationStr}</span>
                </div>
              </div>
            </>
          ) : activity ? (
            <div className="flex flex-col overflow-hidden gap-1">
              <span 
                className="m3-label-small uppercase tracking-wider" 
                style={{ color: 'var(--m3-primary)' }}
              >
                {activity.type === 0 ? 'Playing' : activity.type === 3 ? 'Watching' : 'Doing'}
              </span>
              <span className="m3-title-small truncate" style={{ color: 'var(--m3-on-surface)' }}>
                {activity.name}
              </span>
              {activity.details && (
                <span className="m3-body-small truncate" style={{ color: 'var(--m3-on-surface-variant)' }}>
                  {activity.details}
                </span>
              )}
              {activity.state && (
                <span className="m3-body-small truncate" style={{ color: 'var(--m3-on-surface-variant)' }}>
                  {activity.state}
                </span>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-4 px-2 text-center gap-3">
              <div className="relative flex items-center justify-center w-12 h-12 rounded-full" style={{ backgroundColor: 'var(--m3-surface-container-high)', boxShadow: 'var(--elevation-1)' }}>
                <motion.div 
                  className="absolute inset-0 rounded-full border border-dashed"
                  style={{ borderColor: 'var(--m3-outline)' }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
                <motion.div 
                  className="w-2 h-2 rounded-full" 
                  style={{ backgroundColor: 'var(--m3-outline-variant)' }}
                  animate={{ opacity: [1, 0.3, 1], scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="m3-title-small" style={{ color: 'var(--m3-on-surface)' }}>Offline</span>
                <span className="m3-body-small opacity-70" style={{ color: 'var(--m3-on-surface-variant)' }}>
                  Currently not doing anything
                </span>
              </div>
            </div>
          )}
        </div>
        
      </div>
    </CardWrapper>
  );
}
