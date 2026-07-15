'use client';

import { motion, Variants } from 'framer-motion';
import { useConfig } from './ConfigProvider';

interface CardWrapperProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function CardWrapper({ children, className = '', delay = 0 }: CardWrapperProps) {
  const { config } = useConfig();
  
  // Backwards compatibility
  // @ts-expect-error - for transitioning old config formats
  const oldGlass = config?.theme?.glassmorphism;
  const cardStyle = config?.theme?.cardStyle || (oldGlass ? 'glass' : 'solid');

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 24, scale: 0.98 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.5, 
        ease: [0.2, 0, 0, 1], // Material Emphasized Decelerate
        delay
      }
    }
  };

  let styleClasses = '';
  let styleInline: React.CSSProperties = {
    borderColor: 'var(--m3-outline-variant)',
    borderWidth: '1px'
  };

  if (cardStyle === 'neon') {
    styleInline = {
      ...styleInline,
      border: '2px solid var(--m3-primary)',
      boxShadow: '0 0 15px color-mix(in srgb, var(--m3-primary) 50%, transparent)',
    };
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`m3-card m3-card-interactive ${className}`}
      style={styleInline}
    >
      <div className="relative z-10 h-full w-full">
        {children}
      </div>
    </motion.div>
  );
}
