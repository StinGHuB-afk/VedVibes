import type React from 'react';
import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  containerClassName?: string;
  tooltipClassName?: string;
  as?: 'span' | 'div';
}

export const Tooltip = ({
  content,
  children,
  containerClassName,
  tooltipClassName,
  as: Component = 'span',
}: TooltipProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [mouse, setMouse] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const contentRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLElement>(null);

  const calculatePosition = useCallback((mouseX: number, mouseY: number) => {
    if (!contentRef.current || !containerRef.current) {
      return { x: mouseX + 12, y: mouseY + 14 };
    }

    const containerRect = containerRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const tooltipWidth = Math.min(280, viewportWidth - 24);
    const tooltipHeight = contentRef.current.scrollHeight || 90;

    let finalX = mouseX + 12;
    let finalY = mouseY + 14;

    const absoluteX = containerRect.left + finalX;
    const absoluteY = containerRect.top + finalY;

    if (absoluteX + tooltipWidth > viewportWidth - 12) {
      finalX = mouseX - tooltipWidth - 12;
    }

    if (containerRect.left + finalX < 12) {
      finalX = 12 - containerRect.left;
    }

    if (absoluteY + tooltipHeight > viewportHeight - 12) {
      finalY = mouseY - tooltipHeight - 12;
    }

    if (containerRect.top + finalY < 12) {
      finalY = 12 - containerRect.top;
    }

    return { x: finalX, y: finalY };
  }, []);

  const updatePosition = useCallback(
    (mouseX: number, mouseY: number) => {
      setMouse({ x: mouseX, y: mouseY });
      setPosition(calculatePosition(mouseX, mouseY));
    },
    [calculatePosition]
  );

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    setIsVisible(true);
    const rect = e.currentTarget.getBoundingClientRect();
    updatePosition(e.clientX - rect.left, e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    setIsVisible(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isVisible) return;
    const rect = e.currentTarget.getBoundingClientRect();
    updatePosition(e.clientX - rect.left, e.clientY - rect.top);
  };

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(hover: none)').matches) {
      e.preventDefault();
      if (isVisible) {
        setIsVisible(false);
      } else {
        const rect = e.currentTarget.getBoundingClientRect();
        updatePosition(e.clientX - rect.left, e.clientY - rect.top);
        setIsVisible(true);
      }
    }
  };

  useEffect(() => {
    if (!isVisible) return;

    const handleOutsideInteraction = (e: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsVisible(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsVisible(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideInteraction);
    document.addEventListener('touchstart', handleOutsideInteraction, { passive: true });
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutsideInteraction);
      document.removeEventListener('touchstart', handleOutsideInteraction);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isVisible]);

  useEffect(() => {
    if (isVisible && contentRef.current) {
      setPosition(calculatePosition(mouse.x, mouse.y));
    }
  }, [isVisible, mouse.x, mouse.y, calculatePosition]);

  const tooltipMarkup = (
    <AnimatePresence>
      {isVisible && (
        <motion.span
          key="tooltip-card-surface"
          initial={{ opacity: 0, scale: 0.96, y: 3 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 3 }}
          transition={{
            type: 'spring',
            stiffness: 320,
            damping: 24,
          }}
          className={cn(
            'pointer-events-none absolute z-50 block w-[260px] sm:w-[280px] max-w-[calc(100vw-24px)] rounded-[2px] border border-[#1C1917] bg-[#E8D2B5] text-[#1C1917] shadow-[2px_2px_0px_rgba(28,25,23,0.18)] p-3 text-left leading-relaxed',
            tooltipClassName
          )}
          style={{
            top: position.y,
            left: position.x,
          }}
        >
          <span ref={contentRef} className="block">
            {content}
          </span>
        </motion.span>
      )}
    </AnimatePresence>
  );

  if (Component === 'div') {
    return (
      <div
        ref={containerRef as React.RefObject<HTMLDivElement | null>}
        className={cn('relative inline-block', containerClassName)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        onClick={handleClick}
      >
        {children}
        {tooltipMarkup}
      </div>
    );
  }

  return (
    <span
      ref={containerRef as React.RefObject<HTMLSpanElement | null>}
      className={cn('relative inline-block', containerClassName)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      onClick={handleClick}
    >
      {children}
      {tooltipMarkup}
    </span>
  );
};
