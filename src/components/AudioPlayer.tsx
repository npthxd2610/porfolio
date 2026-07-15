'use client';

import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AudioPlayerProps {
  play: boolean;
  src?: string;
}

export function AudioPlayer({ play, src = '/audio/background.mp3' }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (play && audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch((err) => console.log('Audio autoplay blocked', err));
    }
  }, [play]);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  if (!play) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1, duration: 0.4, ease: [0.2, 0, 0, 1] }}
      className="fixed bottom-6 right-6 z-40"
    >
      <button
        onClick={toggleMute}
        className="m3-fab-small m3-state-layer cursor-pointer"
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={isMuted ? 'muted' : 'unmuted'}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.15, ease: [0.2, 0, 0, 1] }}
            className="relative z-10"
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </motion.div>
        </AnimatePresence>
      </button>
      <audio ref={audioRef} src={src} loop />
    </motion.div>
  );
}
