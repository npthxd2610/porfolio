'use client';

import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaGitAlt } from 'react-icons/fa';
import { SiTypescript, SiNextdotjs, SiTailwindcss, SiFigma } from 'react-icons/si';
import { Code2 } from 'lucide-react';
import { CardWrapper } from './CardWrapper';

const technologies = [
  { name: 'React', icon: FaReact, brandColor: '#61DAFB' },
  { name: 'TypeScript', icon: SiTypescript, brandColor: '#3178C6' },
  { name: 'Next.js', icon: SiNextdotjs, brandColor: '#fafafa' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, brandColor: '#06B6D4' },
  { name: 'Rust', icon: Code2, brandColor: '#EA6843' },
  { name: 'Figma', icon: SiFigma, brandColor: '#F24E1E' },
  { name: 'Node.js', icon: FaNodeJs, brandColor: '#339933' },
  { name: 'Git', icon: FaGitAlt, brandColor: '#F05032' },
];

export function TechStackCard() {
  return (
    <CardWrapper delay={0.8} className="h-full min-h-[160px] md:col-span-12 group">
      <div className="flex flex-col h-full p-4 relative z-10">
        <div className="flex items-center gap-2 mb-4 border-b border-[var(--m3-outline-variant)] pb-2">
          <Code2 size={20} style={{ color: 'var(--m3-primary)' }} />
          <h2 className="m3-title-medium" style={{ color: 'var(--m3-on-surface)' }}>
            What I&apos;m Learning
          </h2>
        </div>
        
        <motion.div 
          className="flex flex-wrap gap-2"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.05, delayChildren: 0.9 }
            }
          }}
        >
          {technologies.map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <motion.div 
                key={idx} 
                variants={{
                  hidden: { opacity: 0, scale: 0.8, y: 10 },
                  visible: { 
                    opacity: 1, 
                    scale: 1, 
                    y: 0,
                    transition: { duration: 0.4, ease: [0.2, 0, 0, 1] }
                  }
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border m3-state-layer overflow-hidden"
                style={{ 
                  backgroundColor: 'var(--m3-surface-container-high)',
                  borderColor: 'var(--m3-outline)',
                  color: 'var(--m3-on-surface)'
                }}
              >
                <motion.div
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: idx * 0.2 }}
                >
                  <Icon size={14} style={{ color: tech.brandColor }} />
                </motion.div>
                <span className="text-xs font-medium tracking-wide">
                  {tech.name}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </CardWrapper>
  );
}
