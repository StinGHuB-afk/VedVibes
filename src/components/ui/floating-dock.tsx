import type React from 'react';
import { useRef, useState, useEffect } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'motion/react';
import { cn } from '@/lib/utils';

export interface FloatingDockItem {
  title: string;
  icon?: React.ReactNode;
  href?: string;
  onClick?: (e?: React.MouseEvent) => void;
  isActive?: boolean;
  isAccent?: boolean;
  isDivider?: boolean;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

export interface FloatingDockProps {
  items: FloatingDockItem[];
  desktopClassName?: string;
  mobileClassName?: string;
  className?: string;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({
  items,
  desktopClassName,
  mobileClassName,
  className,
}) => {
  return (
    <div className={cn('floating-dock-root', className)}>
      <FloatingDockDesktop items={items} className={desktopClassName} />
      <FloatingDockMobile items={items} className={mobileClassName} />
    </div>
  );
};

export const FloatingDockMobile: React.FC<{
  items: FloatingDockItem[];
  className?: string;
}> = ({ items, className }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('click', handleOutsideClick);
      return () => document.removeEventListener('click', handleOutsideClick);
    }
  }, [open]);

  return (
    <div ref={containerRef} className={cn('relative block md:hidden select-none', className)}>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 flex flex-col gap-1.5 p-2 rounded-[2px] border border-[rgba(232,210,181,0.22)] bg-[#1C1917] shadow-[0_8px_24px_rgba(0,0,0,0.5)] z-40 max-h-[70vh] overflow-y-auto"
          >
            {items.map((item, idx) => {
              if (item.isDivider) {
                return (
                  <div
                    key={`div-${idx}`}
                    className="w-full h-[1px] bg-[rgba(232,210,181,0.2)] my-1"
                    aria-hidden="true"
                  />
                );
              }

              const content = (
                <div
                  className={cn(
                    'flex h-9 items-center gap-2.5 px-3 rounded-[2px] transition-colors whitespace-nowrap font-mono text-[11px] uppercase tracking-wider',
                    item.isActive
                      ? 'bg-[#590907] text-[#E8D2B5] font-semibold'
                      : item.isAccent
                      ? 'bg-[#590907]/90 text-[#E8D2B5] font-semibold'
                      : 'bg-[#26221F] text-[#E8D2B5] hover:bg-[#342F2B]'
                  )}
                >
                  <span className="w-4 h-4 flex items-center justify-center shrink-0">
                    {item.icon}
                  </span>
                  <span>{item.title}</span>
                </div>
              );

              return (
                <div key={item.title}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.target}
                      rel={item.rel}
                      onClick={(e) => {
                        setOpen(false);
                        item.onClick?.(e);
                      }}
                      className="block no-underline"
                    >
                      {content}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        setOpen(false);
                        item.onClick?.(e);
                      }}
                      className="w-full block p-0 bg-transparent border-none text-left cursor-pointer"
                    >
                      {content}
                    </button>
                  )}
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close navigation dock' : 'Open navigation dock'}
        className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-[rgba(232,210,181,0.25)] bg-[#1C1917] text-[#E8D2B5] shadow-lg hover:bg-[#26221F] transition-colors cursor-pointer"
      >
        {open ? (
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
        )}
      </button>
    </div>
  );
};

export const FloatingDockDesktop: React.FC<{
  items: FloatingDockItem[];
  className?: string;
}> = ({ items, className }) => {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        'mx-auto hidden h-[58px] items-center gap-2 rounded-[2px] border border-[rgba(232,210,181,0.22)] bg-[#1C1917] px-3.5 shadow-[0_8px_28px_rgba(0,0,0,0.45)] md:flex',
        className
      )}
    >
      {items.map((item, idx) => (
        <IconContainer mouseX={mouseX} key={item.title || idx} {...item} />
      ))}
    </motion.div>
  );
};

function IconContainer({
  mouseX,
  title,
  icon,
  href,
  onClick,
  isActive,
  isAccent,
  isDivider,
  target,
  rel,
  ariaLabel,
}: FloatingDockItem & { mouseX: MotionValue }) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthTransform = useTransform(distance, [-140, 0, 140], [40, 64, 40]);
  const heightTransform = useTransform(distance, [-140, 0, 140], [40, 64, 40]);

  const widthTransformIcon = useTransform(distance, [-140, 0, 140], [18, 28, 18]);
  const heightTransformIcon = useTransform(distance, [-140, 0, 140], [18, 28, 18]);

  const width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 160,
    damping: 14,
  });
  const height = useSpring(heightTransform, {
    mass: 0.1,
    stiffness: 160,
    damping: 14,
  });

  const widthIcon = useSpring(widthTransformIcon, {
    mass: 0.1,
    stiffness: 160,
    damping: 14,
  });
  const heightIcon = useSpring(heightTransformIcon, {
    mass: 0.1,
    stiffness: 160,
    damping: 14,
  });

  const [hovered, setHovered] = useState(false);

  if (isDivider) {
    return (
      <div
        className="h-6 w-[1px] bg-[rgba(232,210,181,0.22)] self-center mx-1 shrink-0"
        aria-hidden="true"
      />
    );
  }

  const containerStyle = shouldReduceMotion
    ? { width: 40, height: 40 }
    : { width, height };

  const iconStyle = shouldReduceMotion
    ? { width: 18, height: 18 }
    : { width: widthIcon, height: heightIcon };

  const buttonElement = (
    <motion.div
      ref={ref}
      style={containerStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        'relative flex aspect-square items-center justify-center rounded-[2px] transition-colors duration-150 cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-[#E8D2B5] focus-visible:ring-offset-1 focus-visible:ring-offset-[#1C1917]',
        isActive
          ? 'bg-[#590907] border border-[#590907] text-[#E8D2B5] shadow-[0_2px_8px_rgba(89,9,7,0.5)]'
          : isAccent
          ? 'bg-[#590907]/90 hover:bg-[#590907] border border-[#590907] text-[#E8D2B5] shadow-[0_2px_8px_rgba(89,9,7,0.3)]'
          : 'bg-[#26221F] border border-[rgba(232,210,181,0.18)] hover:bg-[#342F2B] hover:border-[rgba(232,210,181,0.35)] text-[#E8D2B5]'
      )}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 2, x: '-50%' }}
            transition={{ duration: 0.12 }}
            className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[2px] border border-[#1C1917] bg-[#E8D2B5] px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-[#1C1917] uppercase shadow-[2px_2px_0px_rgba(28,25,23,0.2)] z-30"
          >
            {title}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        style={iconStyle}
        className="flex items-center justify-center pointer-events-none"
      >
        {icon}
      </motion.div>
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel || title}
        onClick={onClick}
        className="inline-block no-underline"
      >
        {buttonElement}
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={ariaLabel || title}
      onClick={onClick}
      className="inline-block p-0 bg-transparent border-none cursor-pointer"
    >
      {buttonElement}
    </button>
  );
}
