'use client';

import { motion, Variants } from 'framer-motion';
import { BadgeCheck, MessageCircle } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import Image from 'next/image';
import { CardWrapper } from './CardWrapper';
import { useLanyardWS } from 'use-lanyard';
import { useConfig } from './ConfigProvider';

import * as SiIcons from 'react-icons/si';

function NameAnimated({ name, animation }: { name: string, animation?: string }) {
  if (animation === 'glitch') {
    return (
      <div className="relative inline-block">
        <h1 className="m3-headline-small tracking-tight relative z-10" style={{ color: 'var(--m3-on-surface)' }}>{name}</h1>
        <motion.h1 
          className="m3-headline-small tracking-tight text-red-500 absolute top-0 left-[1px] -z-10 opacity-70 mix-blend-screen"
          animate={{ x: [-2, 2, -1, 3, 0], opacity: [0.5, 0.8, 0.4, 0.9, 0] }}
          transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 2 }}
        >
          {name}
        </motion.h1>
        <motion.h1 
          className="m3-headline-small tracking-tight text-blue-500 absolute top-[1px] -left-[1px] -z-10 opacity-70 mix-blend-screen"
          animate={{ x: [2, -2, 1, -3, 0], opacity: [0.5, 0.8, 0.4, 0.9, 0] }}
          transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 2.1 }}
        >
          {name}
        </motion.h1>
      </div>
    );
  }
  
  if (animation === 'glow') {
    return (
      <motion.h1 
        className="m3-headline-small tracking-tight"
        style={{ color: 'var(--m3-on-surface)' }}
        animate={{ textShadow: ['0 0 4px var(--m3-on-surface)', '0 0 16px var(--m3-on-surface)', '0 0 4px var(--m3-on-surface)'] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        {name}
      </motion.h1>
    );
  }

  if (animation === 'typewriter') {
    return (
      <h1 className="m3-headline-small tracking-tight flex" style={{ color: 'var(--m3-on-surface)' }}>
        {name.split('').map((char, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            {char}
          </motion.span>
        ))}
      </h1>
    );
  }

  // fade (default)
  return (
    <h1 className="m3-headline-small tracking-tight text-[var(--m3-on-surface)]">
      {name}
    </h1>
  );
}

export function ProfileCard({ rowSpan = 2 }: { rowSpan?: number }) {
  const isCompact = rowSpan === 1;
  const { config } = useConfig();
  const discordId = (config?.profile?.discordId || '880749839007248464') as `${bigint}`;
  const data = useLanyardWS(discordId);
  const discord_user = data?.discord_user;
  
  const avatarUrl = config?.profile?.avatarUrl 
    ? config.profile.avatarUrl 
    : discord_user 
      ? `https://cdn.discordapp.com/avatars/${discord_user.id}/${discord_user.avatar}.png?size=256`
      : 'https://github.com/npthxd.png';

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.5, 
        ease: [0.2, 0, 0, 1],
        delay: 0.3 + custom * 0.08
      }
    })
  };

  return (
    <CardWrapper delay={0.2} className="h-full flex flex-col relative overflow-hidden group">
      {/* Elegant Sticker Overlay */}
      <div className="absolute top-4 right-4 z-50 px-3 py-1.5 bg-black/40 backdrop-blur-md text-white/90 font-medium text-[10px] tracking-wider rounded-full border border-white/20 shadow-lg">
        {config?.profile?.badgeText || 'UIT STUDENT'}
      </div>

      {/* M3 Banner / Hero gradient */}
      {!isCompact && (
        <motion.div 
          className="relative h-28 w-full overflow-hidden shrink-0"
        style={{ 
          background: `
            radial-gradient(circle at 15% 50%, var(--m3-primary) 0%, transparent 50%),
            radial-gradient(circle at 85% 30%, var(--m3-secondary) 0%, transparent 50%),
            radial-gradient(circle at 50% 80%, var(--m3-tertiary) 0%, transparent 50%)
          `,
          backgroundColor: 'var(--m3-surface-container-highest)',
          backgroundSize: 'cover'
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div 
          className="absolute inset-0 opacity-[0.25]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.8) 1px, transparent 0)`,
            backgroundSize: '8px 8px'
          }}
        />
        {/* Urban barcode graphic */}
        <div className="absolute bottom-2 left-4 text-white/50 m3-label-small tracking-widest font-mono">
          ||| |||| | ||| || | |
        </div>
      </motion.div>
      )}

      <div className={`flex ${isCompact ? 'flex-row items-center justify-start gap-6 px-10 py-8' : 'flex-col items-center px-6 pb-6 -mt-14'} flex-1 overflow-hidden`}>
        
        {/* Avatar overlapping the banner or left side */}
        <motion.div 
          variants={itemVariants} 
          className={`relative ${isCompact ? 'shrink-0' : 'mb-4'}`}
          initial="hidden" 
          animate="visible" 
          custom={0}
        >
          <div 
            className={`${isCompact ? 'w-28 h-28' : 'w-24 h-24'} overflow-hidden relative z-10 ring-4`}
            style={{ 
              backgroundColor: 'var(--m3-surface-container)',
              boxShadow: '0 0 0 4px var(--m3-surface)',
              borderRadius: 'var(--m3-shape-corner-full)'
            }}
          >
            <Image 
              src={avatarUrl} 
              alt="Avatar" 
              fill
              sizes="96px"
              className="object-cover transition-all duration-500"
              unoptimized
            />
          </div>
          {/* Online status indicator */}
          <div 
            className="absolute bottom-3 right-3 w-5 h-5 z-20 flex items-center justify-center"
            style={{ 
              backgroundColor: data?.discord_status === 'online' ? '#10b981' : 
                               data?.discord_status === 'idle' ? '#f59e0b' : 
                               data?.discord_status === 'dnd' ? '#ef4444' : '#71717a',
              boxShadow: '0 0 0 4px var(--m3-surface)',
              borderRadius: 'var(--m3-shape-corner-full)'
            }} 
          />
        </motion.div>

        <div className={isCompact ? 'flex flex-col items-start gap-4' : 'contents'}>
          <motion.div 
            variants={itemVariants} 
            className={`flex flex-col ${isCompact ? 'items-start' : 'items-center'} gap-1 w-full ${isCompact ? '' : 'mb-4'}`} 
            initial="hidden" 
            animate="visible" 
            custom={1}
          >
            <div className="flex items-center gap-2">
              <NameAnimated 
                name={config?.profile?.displayName || config?.profile?.name || discord_user?.global_name || discord_user?.username || 'npthxd'} 
                animation={config?.theme?.nameAnimation} 
              />
              <BadgeCheck 
                className="w-6 h-6" 
                style={{ color: 'var(--m3-primary)' }} 
              />
            </div>
            {!isCompact && <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-[var(--m3-outline-variant)] to-transparent opacity-50 mt-2" />}
          </motion.div>
        
        {!isCompact && (
          <>
            <motion.p 
          variants={itemVariants} 
          className={`text-center m3-body-medium mb-4 max-w-[260px] opacity-80 ${config?.toggles?.descriptionWave ? 'animate-pulse' : ''} ${!config?.toggles?.expandBio ? 'line-clamp-2' : ''}`} 
          style={{ color: 'var(--m3-on-surface-variant)' }} 
          initial="hidden" 
          animate="visible" 
          custom={2}
        >
          {config?.profile?.bio1 || '2nd Year UIT Student.'}
          {!config?.profile?.bio1 && config?.profile?.bio2 && (
            <><br />{config?.profile?.bio2}</>
          )}
        </motion.p>
        
        {config?.profile?.location && (
          <motion.div 
            variants={itemVariants}
            className="flex items-center gap-1.5 mb-4 opacity-60 text-xs"
            style={{ color: 'var(--m3-on-surface-variant)' }}
            initial="hidden"
            animate="visible"
            custom={2.5}
          >
            <LucideIcons.MapPin size={12} />
            {config.profile.location}
          </motion.div>
        )}

        {config?.layout?.showTechStack !== false && config?.techStack && config.techStack.length > 0 && (
          <motion.div 
            className="flex flex-wrap gap-2 justify-center mb-6 w-full max-w-[280px]"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.05, delayChildren: 0.5 } }
            }}
          >
            {config.techStack.map((tech) => {
              // @ts-expect-error - Dynamic icon import
              const Icon = SiIcons[tech.icon] || LucideIcons.Code;
              return (
                <motion.div
                  key={tech.id}
                  variants={{
                    hidden: { opacity: 0, scale: 0.8, y: 10 },
                    visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 400, damping: 20 } }
                  }}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 m3-label-small bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] hover:scale-105 transition-transform cursor-default ${config?.toggles?.monochromeIcons ? 'grayscale opacity-70' : ''}`}
                >
                  <Icon size={14} style={{ color: config?.toggles?.monochromeIcons ? 'var(--m3-on-surface)' : tech.color }} />
                  <span style={{ color: 'var(--m3-on-surface)' }}>{tech.name}</span>
                </motion.div>
              );
            })}
          </motion.div>
        )}
        </>
        )}

        {!isCompact && <div className="flex-1" />}

        {/* Actions */}
        {!isCompact && (
          <motion.div 
            variants={itemVariants} 
            className="flex gap-3 w-full" 
            initial="hidden" 
            animate="visible" 
            custom={3}
          >
            {config?.toggles?.likeSystem && (
              <button 
                className="px-4 m3-button-filled flex items-center justify-center gap-2 bg-[#ff4b4b] text-white hover:bg-[#ff3333]"
                onClick={(e) => {
                  const icon = e.currentTarget.querySelector('svg');
                  if (icon) {
                    icon.classList.add('scale-150');
                    setTimeout(() => icon.classList.remove('scale-150'), 200);
                  }
                }}
              >
                <LucideIcons.Heart size={18} className="transition-transform duration-200" />
              </button>
            )}
            <a 
              href={`https://discord.com/users/${discordId}`}
              target="_blank"
              rel="noreferrer"
              className="flex-1 m3-button-filled flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} />
              Message
            </a>
          </motion.div>
        )}

        {/* Social Links — M3 Icon Buttons (Tonal) */}
        <motion.div 
          className={`flex gap-4 ${isCompact ? 'justify-start' : 'w-full justify-center mt-6'}`}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.08, delayChildren: 0.65 }
            }
          }}
        >
          {config?.socials?.map((social, idx) => {
            if (!social.url) return null;
            // @ts-expect-error - Dynamic icon import
            const Icon = LucideIcons[social.iconType] || LucideIcons.Link;
            const sizeClasses = config?.toggles?.largeLinks ? (isCompact ? 'w-12 h-12' : 'w-14 h-14') : 'w-10 h-10';
            const iconSize = config?.toggles?.largeLinks ? (isCompact ? 24 : 28) : 20;
            
            return (
              <motion.a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.platform}
                variants={{
                  hidden: { opacity: 0, scale: 0.8, y: 12 },
                  visible: { 
                    opacity: 1, 
                    scale: 1, 
                    y: 0,
                    transition: { duration: 0.5, ease: [0.2, 0, 0, 1] }
                  }
                }}
                whileHover={{ scale: 1.15, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className={`${sizeClasses} flex items-center justify-center rounded-full m3-state-layer transition-transform ${config?.toggles?.monochromeIcons ? 'grayscale opacity-70' : ''}`}
                style={{ 
                  backgroundColor: 'var(--m3-secondary-container)',
                  color: 'var(--m3-on-surface)',
                  boxShadow: 'var(--elevation-2)'
                }}
              >
                <Icon size={iconSize} className="relative z-10" />
              </motion.a>
            );
          })}
        </motion.div>
        </div>
      </div>
    </CardWrapper>
  );
}
