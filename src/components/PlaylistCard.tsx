'use client';

import { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2, VolumeX, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { CardWrapper } from './CardWrapper';
import { useConfig } from './ConfigProvider';

export interface Track {
  id: string;
  name: string;
  url: string;
  albumArtUrl?: string;
}

export function PlaylistCard() {
  const { config } = useConfig();
  const playlist = config?.playlist || [];
  
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const isLoading = !config;

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = playlist[currentTrackIndex] || null;

  // Handle audio playback events
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    playNext();
  };

  const togglePlay = () => {
    if (!currentTrack) return;
    setIsPlaying(!isPlaying);
  };

  const playNext = () => {
    if (playlist.length === 0) return;
    setCurrentTrackIndex((prev) => (prev + 1) % playlist.length);
    setIsPlaying(true);
  };

  const playPrev = () => {
    if (playlist.length === 0) return;
    setCurrentTrackIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
    setIsPlaying(true);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const selectTrack = (index: number) => {
    setCurrentTrackIndex(index);
    setIsPlaying(true);
  };

  return (
    <CardWrapper delay={0.8} className="h-full min-h-[160px] md:col-span-12 group flex flex-col">
      {/* Hidden Audio Element */}
      {currentTrack && (
        <audio
          ref={audioRef}
          src={currentTrack.url}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
        />
      )}

      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[var(--m3-outline-variant)]">
        <div className="flex items-center gap-2">
          <Music size={20} style={{ color: 'var(--m3-primary)' }} />
          <h2 className="m3-title-medium" style={{ color: 'var(--m3-on-surface)' }}>
            Playlist
          </h2>
        </div>
      </div>

      {/* Player Section */}
      <div 
        className="p-4 border-b flex flex-col gap-3 shrink-0 relative overflow-hidden" 
        style={{ borderColor: 'var(--m3-outline-variant)', backgroundColor: 'var(--m3-surface-container-high)' }}
      >
        {/* Blurred Album Art Background */}
        {currentTrack?.albumArtUrl && (
          <div 
            className="absolute inset-0 opacity-10 blur-xl scale-110 pointer-events-none"
            style={{ 
              backgroundImage: `url(${currentTrack.albumArtUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
        )}
        
        <div className="flex items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {currentTrack?.albumArtUrl ? (
              <div className="w-12 h-12 flex-shrink-0 relative rounded-md overflow-hidden shadow-md">
                <Image 
                  src={currentTrack.albumArtUrl} 
                  alt="Album Art" 
                  fill
                  sizes="48px"
                  className="object-cover"
                  unoptimized
                />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-md flex items-center justify-center flex-shrink-0 bg-[var(--m3-surface-container-highest)] text-[var(--m3-on-surface-variant)]">
                <Music size={20} />
              </div>
            )}
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <h3 className="m3-title-small truncate" style={{ color: 'var(--m3-on-surface)' }}>
                {currentTrack ? currentTrack.name : 'No track selected'}
              </h3>
              <p className="m3-body-small opacity-70 truncate" style={{ color: 'var(--m3-on-surface-variant)' }}>
                {playlist.length} track{playlist.length !== 1 ? 's' : ''} available
              </p>
            </div>
          </div>
          
          {/* Controls */}
          <div className="flex flex-col gap-2 shrink-0 items-end">
            <div className="flex items-center gap-2">
              <button onClick={playPrev} className="m3-icon-button m3-state-layer w-8 h-8">
                <SkipBack size={16} />
              </button>
              <button 
                onClick={togglePlay} 
                className="w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
                style={{ backgroundColor: 'var(--m3-primary)', color: 'var(--m3-on-primary)' }}
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-1" />}
              </button>
              <button onClick={playNext} className="m3-icon-button m3-state-layer w-8 h-8">
                <SkipForward size={16} />
              </button>
              <button onClick={toggleMute} className="m3-icon-button m3-state-layer w-8 h-8 opacity-70 hover:opacity-100 ml-1">
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
            </div>
            
            {config?.toggles?.volumeControl && (
              <div className="flex items-center gap-2 w-32 px-2 mt-1">
                <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.05"
                  defaultValue="1"
                  className="w-full h-1 bg-black/10 dark:bg-white/10 rounded-full appearance-none outline-none cursor-pointer"
                  style={{ accentColor: 'var(--m3-primary)' }}
                  onChange={(e) => {
                    if (audioRef.current) {
                      audioRef.current.volume = parseFloat(e.target.value);
                      if (parseFloat(e.target.value) === 0) {
                        setIsMuted(true);
                      } else if (isMuted) {
                        setIsMuted(false);
                      }
                    }
                  }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 rounded-full overflow-hidden bg-black/10 dark:bg-white/10">
          <motion.div 
            className="h-full"
            style={{ backgroundColor: 'var(--m3-primary)' }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear", duration: 0.2 }}
          />
        </div>
      </div>

      {/* Playlist Tracks */}
      <div className="flex-1 overflow-y-auto min-h-0 custom-scrollbar p-2">
        {isLoading ? (
          <div className="flex items-center justify-center h-full opacity-50">
            <Loader2 size={24} className="animate-spin" />
          </div>
        ) : playlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full opacity-50 gap-2 p-4 text-center">
            <Music size={24} />
            <p className="m3-body-small">No music found. Add tracks in the Admin Dashboard.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            {playlist.map((track, idx) => {
              const isActive = idx === currentTrackIndex;
              return (
                <button
                  key={track.id}
                  onClick={() => selectTrack(idx)}
                  className="flex items-center gap-3 w-full text-left p-2 rounded-xl m3-state-layer group transition-colors"
                  style={{ 
                    backgroundColor: isActive ? 'var(--m3-secondary-container)' : 'transparent',
                    color: isActive ? 'var(--m3-on-secondary-container)' : 'var(--m3-on-surface)'
                  }}
                >
                  <div 
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden relative"
                    style={{ 
                      backgroundColor: isActive ? 'var(--m3-primary)' : 'var(--m3-surface-container-highest)',
                      color: isActive ? 'var(--m3-on-primary)' : 'var(--m3-on-surface-variant)'
                    }}
                  >
                    {track.albumArtUrl && !isActive && (
                      <Image src={track.albumArtUrl} alt="" fill sizes="32px" className="absolute inset-0 object-cover opacity-60" unoptimized />
                    )}
                    
                    <div className="relative z-10 flex items-center justify-center w-full h-full">
                      {isActive && isPlaying ? (
                        <div className="flex gap-0.5 h-3 items-end drop-shadow-md">
                          <motion.div animate={{ height: ['40%', '100%', '40%'] }} transition={{ duration: 0.8, repeat: Infinity }} className="w-1 bg-current rounded-full" />
                          <motion.div animate={{ height: ['70%', '30%', '70%'] }} transition={{ duration: 0.6, repeat: Infinity }} className="w-1 bg-current rounded-full" />
                          <motion.div animate={{ height: ['30%', '80%', '30%'] }} transition={{ duration: 0.9, repeat: Infinity }} className="w-1 bg-current rounded-full" />
                        </div>
                      ) : (
                        <Music size={14} className={track.albumArtUrl ? "opacity-0" : ""} />
                      )}
                    </div>
                  </div>
                  <span className="m3-body-medium truncate flex-1 font-medium">
                    {track.name}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </CardWrapper>
  );
}
