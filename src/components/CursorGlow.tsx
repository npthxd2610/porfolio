'use client';

import { useEffect, useState } from 'react';

export function CursorGlow() {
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
