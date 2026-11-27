import React, { useRef, useImperativeHandle, forwardRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

export interface DualWipeRevealProps {
  accentColor?: string;
  wipeColor?: string;
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'left' | 'right' | 'up' | 'down';
  duration?: number;
  inViewMargin?: string;
  once?: boolean;
  stagger?: number;
  trigger?: boolean;
}

function resolveColor(color?: string) {
  if (!color) return { className: '', style: {} };
  const isRaw =
    color.startsWith('#') ||
    color.startsWith('rgb') ||
    color.startsWith('hsl') ||
    color.startsWith('var(');

  if (isRaw) {
    return { className: '', style: { backgroundColor: color } };
  }
  return { className: color, style: {} };
}

function getDirectionOffset(direction: 'left' | 'right' | 'up' | 'down') {
  switch (direction) {
    case 'left':
      return { x: '-101%', y: '0%' };
    case 'right':
      return { x: '101%', y: '0%' };
    case 'up':
      return { x: '0%', y: '-101%' };
    case 'down':
      return { x: '0%', y: '101%' };
  }
}

export const DualWipeReveal = forwardRef<HTMLElement, DualWipeRevealProps>(
  function DualWipeReveal(
    {
      accentColor = 'var(--wipe-accent)',
      wipeColor = 'var(--wipe-cover)',
      as: Tag = 'span',
      children,
      className,
      delay = 0,
      direction = 'left',
      duration = 0.5,
      inViewMargin = '0px 0px -30px 0px',
      once = true,
      stagger = 0.1,
      trigger,
    },
    ref,
  ) {
    const internalRef = useRef<HTMLElement>(null);
    useImperativeHandle(ref, () => internalRef.current!);

    const shouldReduceMotion = useReducedMotion();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const inView = useInView(internalRef, { once, margin: inViewMargin as any });
    const isRevealed = trigger !== undefined ? trigger : inView;

    const Component = Tag as React.ElementType;

    if (shouldReduceMotion) {
      return (
        <Component
          ref={internalRef}
          className={cn('relative inline-block', className)}
        >
          <span className="block sm:whitespace-nowrap">{children}</span>
        </Component>
      );
    }

    const offset = getDirectionOffset(direction);
    const accentStyle = resolveColor(accentColor);
    const wipeStyle = resolveColor(wipeColor);

    return (
      <Component
        ref={internalRef}
        className={cn('relative inline-block overflow-hidden', className)}
      >
        <span className="block sm:whitespace-nowrap">{children}</span>

        {/* Layer 1: Accent Curtain */}
        <motion.span
          aria-hidden="true"
          className={cn('pointer-events-none absolute inset-0 z-10', accentStyle.className)}
          style={accentStyle.style}
          initial={{ x: '0%', y: '0%' }}
          animate={isRevealed ? offset : { x: '0%', y: '0%' }}
          transition={{
            duration,
            delay: delay + stagger,
            ease: [0.65, 0, 0.35, 1],
          }}
        />

        {/* Layer 2: Foreground Cover Curtain */}
        <motion.span
          aria-hidden="true"
          className={cn('pointer-events-none absolute inset-0 z-20', wipeStyle.className)}
          style={wipeStyle.style}
          initial={{ x: '0%', y: '0%' }}
          animate={isRevealed ? offset : { x: '0%', y: '0%' }}
          transition={{
            duration,
            delay,
            ease: [0.65, 0, 0.35, 1],
          }}
        />
      </Component>
    );
  },
);

