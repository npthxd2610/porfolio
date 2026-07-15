'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useConfig } from './ConfigProvider';

function CursorGlowEffect() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const updateMousePosition = (ev: MouseEvent) => {
      // Use pure CSS variables for 60fps tracking without React re-renders
      document.documentElement.style.setProperty('--mouse-x', `${ev.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${ev.clientY}px`);
    };

    window.addEventListener('mousemove', updateMousePosition);
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[999] opacity-100"
      style={{
        background: `radial-gradient(
          600px circle at var(--mouse-x, 50vw) var(--mouse-y, 50vh),
          color-mix(in srgb, var(--m3-primary) 6%, transparent),
          transparent 80%
        )`
      }}
    />
  );
}

function CursorTrailEffect() {
  const [mounted, setMounted] = useState(false);
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);
  const idCounter = useRef(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    let timeoutId: NodeJS.Timeout | undefined;

    const updateMousePosition = (ev: MouseEvent) => {
      const newPoint = { x: ev.clientX, y: ev.clientY, id: idCounter.current++ };
      
      setTrail(prev => {
        const next = [...prev, newPoint];
        if (next.length > 20) {
          next.shift();
        }
        return next;
      });

      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setTrail([]);
      }, 100); // Clear trail if mouse stops
    };

    window.addEventListener('mousemove', updateMousePosition);
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      clearTimeout(timeoutId);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[999]">
      {trail.map((point, idx) => (
        <motion.div
          key={point.id}
          className="absolute w-3 h-3 rounded-full blur-[1px]"
          style={{
            backgroundColor: 'var(--m3-primary)',
            left: point.x - 6,
            top: point.y - 6,
            opacity: (idx + 1) / trail.length * 0.5,
            scale: (idx + 1) / trail.length
          }}
          initial={{ opacity: 0.5, scale: 1 }}
          animate={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.4 }}
        />
      ))}
    </div>
  );
}

export function CursorEffect() {
  const { config } = useConfig();
  
  // @ts-expect-error - Backward compatibility
  const oldShowGlow = config?.layout?.showCursorGlow;
  const cursorStyle = config?.theme?.cursorStyle || (oldShowGlow ? 'glow' : 'none');

  if (cursorStyle === 'glow') return <CursorGlowEffect />;
  if (cursorStyle === 'trail') return <CursorTrailEffect />;
  
  return null;
}
