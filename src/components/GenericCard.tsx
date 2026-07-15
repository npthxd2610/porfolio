'use client';

import { CardWrapper } from './CardWrapper';
import * as LucideIcons from 'lucide-react';
import { CustomCardConfig } from './ConfigProvider';

export function GenericCard({ card, delay = 0.8 }: { card: CustomCardConfig; delay?: number }) {
  // @ts-expect-error - Dynamic icon mapping
  const Icon = LucideIcons[card.iconType] || LucideIcons.FileText;

  return (
    <CardWrapper delay={delay} className="h-full min-h-[160px] md:col-span-12 group flex flex-col p-6 gap-4 bg-[var(--m3-surface-container)]">
      <div className="flex items-center gap-3">
        <div 
          className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
          style={{ backgroundColor: 'var(--m3-primary-container)', color: 'var(--m3-on-primary-container)' }}
        >
          <Icon size={20} />
        </div>
        <h2 className="m3-title-medium" style={{ color: 'var(--m3-on-surface)' }}>
          {card.title}
        </h2>
      </div>
      
      <p className="m3-body-medium flex-1 pr-2 leading-relaxed" style={{ color: 'var(--m3-on-surface-variant)' }}>
        {card.content}
      </p>
    </CardWrapper>
  );
}
