'use client';

import { Code2, MonitorPlay, Paintbrush, ChevronRight, Folder } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { CardWrapper } from './CardWrapper';
import { useConfig } from './ConfigProvider';

const ICON_MAP: Record<string, React.ElementType> = {
  Code2,
  MonitorPlay,
  Paintbrush,
  Folder
};

export function ProjectsCard() {
  const { config } = useConfig();
  const projects = config?.projects || [];
  return (
    <CardWrapper delay={0.6} className="h-full min-h-[240px]">
      <div className="flex flex-col h-full p-6">
        <h2 className="m3-title-medium mb-4 flex items-center gap-2 border-b border-[var(--m3-outline-variant)] pb-2" style={{ color: 'var(--m3-on-surface)' }}>
          Featured Projects
          <span className="m3-chip ml-2 bg-[var(--m3-on-surface)] text-[var(--m3-surface)] border-none px-2 py-0.5 text-[10px] font-bold">
            {projects.length}
          </span>
        </h2>
        
        <motion.div 
          className="flex flex-col gap-1"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.08, delayChildren: 0.7 }
            }
          }}
        >
          {projects.map((proj, idx) => {
            const Icon = ICON_MAP[proj.iconType] || Folder;
            // Cycle through colors
            const colors = [
              { container: 'var(--m3-primary-container)', icon: 'var(--m3-on-primary-container)' },
              { container: 'var(--m3-secondary-container)', icon: 'var(--m3-on-secondary-container)' },
              { container: 'var(--m3-tertiary-container)', icon: 'var(--m3-on-tertiary-container)' }
            ];
            const color = colors[idx % colors.length];

            return (
              <motion.div key={idx} variants={{
                hidden: { opacity: 0, x: -8 },
                visible: { 
                  opacity: 1, 
                  x: 0,
                  transition: { duration: 0.4, ease: [0.2, 0, 0, 1] }
                }
              }}>
                {idx > 0 && <div className="m3-divider mx-2 my-1" />}
                <a 
                  href={proj.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 px-4 py-3.5 rounded-[16px] m3-state-layer transition-all duration-200 group relative overflow-hidden"
                  style={{ color: 'var(--m3-on-surface)' }}
                >
                  {/* Hover Accent Bar */}
                  <div 
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-[60%] rounded-r-full opacity-0 transform -translate-x-full group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out"
                    style={{ backgroundColor: color.icon }}
                  />
                  
                  {/* Hover Background Shift */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-[0.05] transition-opacity duration-300"
                    style={{ backgroundColor: color.icon }}
                  />

                  <div 
                    className="w-12 h-12 rounded-[16px] flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110 relative z-10"
                    style={{ 
                      backgroundColor: color.container,
                      color: color.icon
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="flex flex-col flex-1 min-w-0 relative z-10">
                    <span className="m3-title-small" style={{ color: 'var(--m3-on-surface)' }}>
                      {proj.name}
                    </span>
                    <span className="m3-body-small" style={{ color: 'var(--m3-on-surface-variant)' }}>
                      {proj.desc}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 relative z-10">
                    {proj.href && (
                      <div className="w-6 h-6 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-75" style={{ backgroundColor: 'var(--m3-surface-container-high)' }}>
                        <FaGithub size={12} style={{ color: 'var(--m3-on-surface-variant)' }} />
                      </div>
                    )}
                    <ChevronRight 
                      size={18} 
                      className="flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      style={{ color: 'var(--m3-on-surface-variant)' }}
                    />
                  </div>
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </CardWrapper>
  );
}
