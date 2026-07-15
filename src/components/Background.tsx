'use client';

import React, { useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useConfig } from './ConfigProvider';

function MatrixEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { config } = useConfig();
  const primaryColor = config?.theme?.primaryColor || '#a8c7fa';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*';
    const fontSize = 14;
    let columns = Math.floor(width / fontSize);
    let drops: number[] = [];
    for (let x = 0; x < columns; x++) {
      drops[x] = 1;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, width, height);

      // Convert hex to rgb for rgba manipulation
      let r = 168, g = 199, b = 250;
      if (primaryColor.startsWith('#') && primaryColor.length === 7) {
        r = parseInt(primaryColor.slice(1, 3), 16);
        g = parseInt(primaryColor.slice(3, 5), 16);
        b = parseInt(primaryColor.slice(5, 7), 16);
      }
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.5)`;
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 50);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      columns = Math.floor(width / fontSize);
      drops = [];
      for (let x = 0; x < columns; x++) {
        drops[x] = 1;
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, [primaryColor]);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none" />;
}

function ParticlesEffect() {
  const particles = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      // eslint-disable-next-line react-hooks/purity
      size: Math.random() * 3 + 1,
      // eslint-disable-next-line react-hooks/purity
      x: Math.random() * 100,
      // eslint-disable-next-line react-hooks/purity
      y: Math.random() * 100,
      // eslint-disable-next-line react-hooks/purity
      duration: Math.random() * 20 + 10,
      // eslint-disable-next-line react-hooks/purity
      delay: Math.random() * 5
    }));
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none mix-blend-screen opacity-50">
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: 'var(--m3-primary)',
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: [0, -100, 100, 0],
            x: [0, 20, -20, 0],
            opacity: [0.2, 0.8, 0.2]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay
          }}
        />
      ))}
    </div>
  );
}

function BlobsEffect() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none mix-blend-screen opacity-50">
      {/* Primary blob — top right */}
      <motion.div 
        className="absolute top-0 right-0 w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full blur-[150px] opacity-20"
        style={{ backgroundColor: 'var(--m3-primary-container)' }}
        animate={{ 
          x: [0, 15, -10, 0],
          y: [0, -20, 10, 0],
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />
      
      {/* Primary accent blob — bottom left */}
      <motion.div 
        className="absolute bottom-0 left-0 w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] rounded-full blur-[150px] opacity-15"
        style={{ backgroundColor: 'var(--m3-primary)' }}
        animate={{ 
          x: [0, -10, 15, 0],
          y: [0, 10, -15, 0],
        }}
        transition={{ 
          duration: 25, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 2
        }}
      />
    </div>
  );
}

export function Background() {
  const { config } = useConfig();
  
  // Backwards compatibility fallbacks
  // @ts-expect-error - for transitioning old config formats
  const oldShowEffects = config?.layout?.showBackgroundEffects;
  const bgStyle = config?.theme?.backgroundStyle || (oldShowEffects === false ? 'none' : 'blobs');
  const bgUrl = config?.theme?.backgroundUrl;
  const overlay = config?.theme?.backgroundOverlay || 'rgba(0,0,0,0)';

  return (
    <div className="fixed inset-0 z-0 pointer-events-none transition-colors duration-500" style={{ backgroundColor: 'var(--m3-surface)' }}>
      {bgUrl ? (
        <>
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${bgUrl})` }}
          />
          <div className="absolute inset-0" style={{ backgroundColor: overlay }} />
        </>
      ) : null}

      {!bgUrl && bgStyle === 'blobs' && <BlobsEffect />}
      {!bgUrl && bgStyle === 'particles' && <ParticlesEffect />}
      {!bgUrl && bgStyle === 'matrix' && <MatrixEffect />}

      {/* Ultra lightweight static noise texture for texture, hidden if matrix is on */}
      {bgStyle !== 'none' && bgStyle !== 'matrix' && (
        <div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }}
        />
      )}
    </div>
  );
}
