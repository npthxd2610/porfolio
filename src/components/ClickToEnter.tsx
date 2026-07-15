'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { useConfig } from './ConfigProvider';

interface ClickToEnterProps {
  hasEntered: boolean;
  onEnter: () => void;
}

const greetings = ["Welcome", "いらっしゃい", "Selamat Datang", "Bienvenue", "Bienvenido"];

export function ClickToEnter({ hasEntered, onEnter }: ClickToEnterProps) {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const { config } = useConfig();
  
  const customText = config?.profile?.enterPageText;

  useEffect(() => {
    if (hasEntered || customText) return;
    const interval = setInterval(() => {
      setGreetingIndex((prev) => (prev + 1) % greetings.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [hasEntered, customText]);

  return (
    <AnimatePresence>
      {!hasEntered && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            scale: 1.05,
          }}
          transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center cursor-pointer overflow-hidden backdrop-blur-xl"
          style={{ backgroundColor: 'color-mix(in srgb, var(--m3-surface) 90%, transparent)' }}
          onClick={onEnter}
        >
          {/* Content */}
          <motion.div 
            className="relative flex flex-col items-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.2, 0, 0, 1] }}
          >
            <div className="h-[48px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.h1 
                  key={customText ? 'custom' : greetingIndex}
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                  transition={{ duration: 0.4 }}
                  className="m3-headline-large tracking-tight font-semibold text-center"
                  style={{ color: 'var(--m3-on-surface)' }}
                >
                  {customText || greetings[greetingIndex]}
                </motion.h1>
              </AnimatePresence>
            </div>
            
            <p 
              className="m3-body-large animate-pulse font-medium tracking-widest uppercase text-sm"
              style={{ color: 'var(--m3-on-surface-variant)', opacity: 0.7 }}
            >
              [ click to enter ]
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
