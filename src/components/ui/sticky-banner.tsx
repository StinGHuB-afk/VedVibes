import type React from 'react';
import { useState, useEffect } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useReducedMotion,
} from 'motion/react';
import { cn } from '@/lib/utils';

export interface StickyBannerProps {
  className?: string;
  children: React.ReactNode;
  hideOnScroll?: boolean;
  onDismiss?: () => void;
  onVisibilityChange?: (visible: boolean) => void;
}

export const StickyBanner: React.FC<StickyBannerProps> = ({
  className,
  children,
  hideOnScroll = false,
  onDismiss,
  onVisibilityChange,
}) => {
  const [dismissed, setDismissed] = useState(false);
  const [scrolledHidden, setScrolledHidden] = useState(false);
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (hideOnScroll) {
      setScrolledHidden(latest > 40);
    }
  });

  const isVisible = !dismissed && !scrolledHidden;

  useEffect(() => {
    onVisibilityChange?.(isVisible);
  }, [isVisible, onVisibilityChange]);

  const handleDismiss = () => {
    setDismissed(true);
    onDismiss?.();
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.aside
          role="region"
          aria-label="Studio Announcement"
          initial={shouldReduceMotion ? { opacity: 0 } : { y: -36, opacity: 0 }}
          animate={
            shouldReduceMotion
              ? { opacity: isVisible ? 1 : 0 }
              : { y: isVisible ? 0 : -36, opacity: isVisible ? 1 : 0 }
          }
          exit={shouldReduceMotion ? { opacity: 0 } : { y: -36, opacity: 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
          }
          className={cn(
            'fixed inset-x-0 top-0 z-[550] flex h-9 min-h-[36px] w-full items-center justify-center bg-[#590907] border-b border-[rgba(232,210,181,0.2)] px-4 text-[#E8D2B5] font-mono text-[11px] sm:text-[12px] uppercase tracking-wider select-none box-border',
            !isVisible && 'pointer-events-none',
            className
          )}
        >
          <div className="w-full max-w-[1200px] mx-auto flex items-center justify-center relative px-7">
            {children}

            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss announcement"
              className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center justify-center w-6 h-6 rounded-[1px] text-[#E8D2B5] hover:bg-[rgba(232,210,181,0.15)] active:bg-[rgba(232,210,181,0.25)] transition-colors cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[#E8D2B5]"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
