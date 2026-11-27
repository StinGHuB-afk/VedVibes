import type React from 'react';
import { useState, useEffect, createContext, useContext } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

export interface SidebarLinkItem {
  num?: string;
  label: string;
  sublabel?: string;
  badge?: string;
  href?: string;
  onClick?: (e?: React.MouseEvent) => void;
  icon: React.ReactNode;
  isActive?: boolean;
  isAccent?: boolean;
  target?: string;
  rel?: string;
  className?: string;
}

interface SidebarContextProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  animate: boolean;
}

const SidebarContext = createContext<SidebarContextProps | undefined>(undefined);

const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
};

export const SidebarProvider = ({
  children,
  open: openProp,
  setOpen: setOpenProp,
  animate = true,
}: {
  children: React.ReactNode;
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  animate?: boolean;
}) => {
  const [openState, setOpenState] = useState(false);

  const open = openProp !== undefined ? openProp : openState;
  const setOpen = setOpenProp !== undefined ? setOpenProp : setOpenState;

  return (
    <SidebarContext.Provider value={{ open, setOpen, animate }}>
      {children}
    </SidebarContext.Provider>
  );
};

export const Sidebar = ({
  children,
  open,
  setOpen,
  animate = true,
}: {
  children: React.ReactNode;
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  animate?: boolean;
}) => {
  return (
    <SidebarProvider open={open} setOpen={setOpen} animate={animate}>
      {children}
    </SidebarProvider>
  );
};

export const DesktopSidebar = ({
  className,
  children,
  ...props
}: React.ComponentProps<typeof motion.div>) => {
  const { open, setOpen } = useSidebar();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, setOpen]);

  return (
    <>
      {/* Subtle backdrop overlay for outside-click dismissal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[815] bg-black/30 backdrop-blur-[1px] hidden md:block cursor-pointer"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Main Collapsible Architectural Drawer */}
      <motion.aside
        className={cn(
          'fixed left-0 top-1/2 -translate-y-1/2 z-[825] hidden md:flex flex-col bg-[#1C1917] border border-[rgba(232,210,181,0.22)] border-l-0 rounded-r-[2px] p-2.5 shadow-[4px_4px_0px_rgba(28,25,23,0.35),0_20px_48px_rgba(0,0,0,0.5)] select-none shrink-0 overflow-hidden w-[280px]',
          className
        )}
        initial={false}
        animate={{
          x: open ? 0 : -340,
        }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
        }
        {...props}
      >
        {children}
      </motion.aside>

      {/* Distinctive Archival Index Pull-Tab */}
      <motion.button
        type="button"
        aria-label={open ? 'Collapse studio navigation index' : 'Expand studio navigation index'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        initial={false}
        animate={
          open
            ? { x: 280 }
            : shouldReduceMotion
              ? { x: 0 }
              : { x: [0, 4, 0] }
        }
        transition={
          open
            ? { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
            : {
                repeat: Infinity,
                repeatType: 'reverse',
                duration: 3.2,
                ease: 'easeInOut',
              }
        }
        whileHover={shouldReduceMotion ? {} : { x: open ? 285 : 6, transition: { duration: 0.16 } }}
        whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
        className="fixed left-0 top-[54%] -translate-y-1/2 z-[820] hidden md:flex flex-col items-center gap-2 py-3.5 px-2 bg-[#1C1917] border border-[rgba(232,210,181,0.25)] border-l-0 border-r-[3px] border-r-[#590907] rounded-r-[2px] shadow-[4px_4px_0px_rgba(28,25,23,0.35),0_12px_28px_rgba(0,0,0,0.5)] cursor-pointer select-none group transition-colors hover:bg-[#25211E]"
      >
        <span className="font-mono text-[11px] font-bold text-[#E8D2B5] tracking-[0.18em] uppercase [writing-mode:vertical-rl] py-1 select-none">
          DRAWER · INDEX
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(
            'text-[#A5A79B] transition-transform duration-200 mt-0.5',
            open && 'rotate-180 text-[#E8D2B5]'
          )}
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </motion.button>
    </>
  );
};

export const MobileSidebar = ({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) => {
  const { open, setOpen } = useSidebar();
  return (
    <div
      className={cn(
        'flex md:hidden items-center justify-between bg-transparent',
        className
      )}
      {...props}
    >
      <button
        type="button"
        aria-label={open ? 'Close sidebar navigation' : 'Open sidebar navigation'}
        onClick={() => setOpen(!open)}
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
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '-100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '-100%', opacity: 0 }}
            transition={{
              duration: 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="fixed inset-0 z-[870] flex flex-col justify-between bg-[#1C1917] border-r border-[rgba(232,210,181,0.2)] p-6 shadow-2xl overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[rgba(232,210,181,0.15)] mb-6">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#E8D2B5] font-semibold">
                [STUDIO NAVIGATION]
              </span>
              <button
                type="button"
                aria-label="Close sidebar"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-[2px] text-[#E8D2B5] hover:bg-[#26221F] cursor-pointer"
              >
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
              </button>
            </div>

            <div className="flex-1 flex flex-col gap-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const SidebarLink = ({
  link,
  className,
}: {
  link: SidebarLinkItem;
  className?: string;
}) => {
  const { open, setOpen } = useSidebar();
  const [hovered, setHovered] = useState(false);

  const content = (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        'group relative flex items-center gap-3 p-1.5 rounded-[2px] transition-all duration-200 select-none cursor-pointer',
        link.isActive
          ? 'bg-[#590907] border border-[#590907] shadow-sm'
          : link.isAccent
          ? 'bg-[#590907]/80 hover:bg-[#590907] border border-[#590907]/90'
          : 'hover:bg-[#26221F] border border-transparent hover:border-[rgba(232,210,181,0.14)]',
        className
      )}
    >
      {/* Icon Square Tile */}
      <div
        className={cn(
          'w-[38px] h-[38px] shrink-0 rounded-[2px] flex items-center justify-center transition-colors duration-150',
          link.isActive
            ? 'bg-[#430605] text-[#E8D2B5]'
            : link.isAccent
            ? 'bg-[#430605] text-[#E8D2B5]'
            : 'bg-[#221E1B] text-[#E8D2B5] group-hover:bg-[#2C2723] group-hover:text-white border border-[rgba(232,210,181,0.12)]'
        )}
      >
        <span className="w-[18px] h-[18px] flex items-center justify-center">
          {link.icon}
        </span>
      </div>

      {/* Expanded Text Block */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.16 }}
            className="flex-1 flex items-center justify-between min-w-0 pr-1.5 overflow-hidden"
          >
            <div className="flex flex-col min-w-0">
              {link.num && (
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#A5A79B] leading-none mb-0.5">
                  {link.num} {link.sublabel ? `// ${link.sublabel}` : ''}
                </span>
              )}
              <span
                className={cn(
                  'font-sans text-[13px] font-medium tracking-wide truncate leading-tight',
                  link.isActive ? 'text-[#E8D2B5] font-semibold' : 'text-[#E8D2B5]'
                )}
              >
                {link.label}
              </span>
            </div>

            {/* Right indicator: Badge or Arrow */}
            <div className="shrink-0 ml-2">
              {link.badge ? (
                <span className="font-mono text-[9px] px-1.5 py-0.5 rounded-[1px] bg-[#1C1917]/70 border border-[rgba(232,210,181,0.2)] text-[#E8D2B5] uppercase tracking-tight">
                  {link.badge}
                </span>
              ) : (
                <span
                  className={cn(
                    'font-mono text-[12px] transition-transform duration-150',
                    link.isActive
                      ? 'text-[#E8D2B5]'
                      : 'text-[#A5A79B] group-hover:translate-x-0.5 group-hover:text-[#E8D2B5]'
                  )}
                >
                  →
                </span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Tooltip in Collapsed Mode */}
      {!open && hovered && (
        <div className="pointer-events-none absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-[2px] border border-[#1C1917] bg-[#E8D2B5] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#1C1917] uppercase shadow-[2px_2px_0px_rgba(28,25,23,0.3)] z-50 animate-in fade-in zoom-in-95 duration-100">
          {link.num ? `${link.num} · ` : ''}
          {link.label}
        </div>
      )}
    </div>
  );

  if (link.href) {
    return (
      <a
        href={link.href}
        target={link.target}
        rel={link.rel}
        onClick={(e) => {
          setOpen(false);
          link.onClick?.(e);
        }}
        className="block no-underline"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        setOpen(false);
        link.onClick?.(e);
      }}
      className="w-full block p-0 bg-transparent border-none text-left cursor-pointer"
    >
      {content}
    </button>
  );
};
