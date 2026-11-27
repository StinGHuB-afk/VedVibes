import type React from 'react';
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Sidebar,
  DesktopSidebar,
  MobileSidebar,
  SidebarLink,
  type SidebarLinkItem,
} from '@/components/ui/sidebar';
import { BrandMonogram } from '@/components/ui/brand-monogram';
import { cn } from '@/lib/utils';

export interface StudioSidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  className?: string;
}

export const StudioSidebar: React.FC<StudioSidebarProps> = ({
  activePage,
  onNavigate,
  className,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isVedaOpen, setIsVedaOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 200);
    };

    const handleVedaOpenChange = (e: Event) => {
      const custom = e as CustomEvent<{ isOpen?: boolean }>;
      setIsVedaOpen(Boolean(custom?.detail?.isOpen));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('vedvibes:veda-open-change', handleVedaOpenChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('vedvibes:veda-open-change', handleVedaOpenChange);
    };
  }, []);

  const navLinks: SidebarLinkItem[] = [
    {
      num: '01',
      label: 'Home',
      sublabel: 'Studio Index',
      isActive: activePage === 'home',
      onClick: () => onNavigate('home'),
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
    {
      num: '02',
      label: 'Services',
      sublabel: 'Capabilities',
      isActive: activePage === 'services',
      onClick: () => onNavigate('services'),
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="7" height="7" x="3" y="3" rx="1" />
          <rect width="7" height="7" x="14" y="3" rx="1" />
          <rect width="7" height="7" x="14" y="14" rx="1" />
          <rect width="7" height="7" x="3" y="14" rx="1" />
        </svg>
      ),
    },
    {
      num: '03',
      label: 'Our Work',
      sublabel: 'Case Studies',
      isActive: activePage === 'work',
      onClick: () => onNavigate('work'),
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="20" height="14" x="2" y="7" rx="1" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
    },
    {
      num: '04',
      label: 'About Us',
      sublabel: 'Delhi Origins',
      isActive: activePage === 'about',
      onClick: () => onNavigate('about'),
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
      ),
    },
    {
      num: '05',
      label: 'Contact Us',
      sublabel: 'Start Project',
      isActive: activePage === 'contact',
      onClick: () => onNavigate('contact'),
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="20" height="16" x="2" y="4" rx="1" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
  ];

  const utilityLinks: SidebarLinkItem[] = [
    {
      num: 'AI',
      label: 'Ask Veda AI',
      sublabel: 'Copilot',
      badge: 'ONLINE',
      isAccent: true,
      onClick: () => {
        window.dispatchEvent(new CustomEvent('vedvibes:toggle-veda'));
      },
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        </svg>
      ),
    },
    {
      num: 'WA',
      label: 'WhatsApp Chat',
      sublabel: 'Direct Line',
      badge: '< 90s',
      href: 'https://wa.me/918882526355',
      target: '_blank',
      rel: 'noopener noreferrer',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
      ),
    },
    {
      num: 'UP',
      label: 'Back to Top',
      sublabel: 'Scroll To Top',
      onClick: () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      icon: (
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
          <polyline points="18 15 12 9 6 15" />
        </svg>
      ),
    },
  ];

  return (
    <Sidebar animate={true}>
      {/* Desktop Floating Architectural Sidebar */}
      <AnimatePresence>
        {isVisible && (
          <DesktopSidebar className={cn('p-2.5', className)}>
            {/* Studio Monogram Header Tile */}
            <div className="flex items-center gap-3 p-1.5 pb-3 border-b border-[rgba(232,210,181,0.18)] mb-2.5">
              <div className="w-[38px] h-[38px] shrink-0 rounded-[2px] bg-[#221E1B] border border-[rgba(232,210,181,0.2)] flex items-center justify-center relative">
                <BrandMonogram className="w-5 h-5" />
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 animate-pulse border border-[#1C1917]" />
              </div>
              <div className="flex flex-col min-w-0 overflow-hidden pr-2">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#E8D2B5] font-bold truncate">
                  VEDVIBES STUDIO
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#A5A79B] truncate">
                  DWARKA · NEW DELHI
                </span>
              </div>
            </div>

            {/* Navigation Group with generous vertical spacing */}
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <SidebarLink key={link.label} link={link} />
              ))}
            </div>

            {/* Generous Hairline Divider */}
            <div className="h-[1px] bg-[rgba(232,210,181,0.18)] my-3 mx-1" />

            {/* Utilities Group with generous vertical spacing */}
            <div className="flex flex-col gap-2">
              {utilityLinks.map((link) => (
                <SidebarLink key={link.label} link={link} />
              ))}
            </div>

            {/* Architectural Telemetry Footer */}
            <div className="border-t border-[rgba(232,210,181,0.15)] pt-2.5 mt-2.5 px-2 flex items-center justify-between font-mono text-[8px] text-[#A5A79B] tracking-wider uppercase">
              <span className="truncate">28.59° N, 77.04° E</span>
              <span className="text-emerald-400 font-bold shrink-0">IST</span>
            </div>
          </DesktopSidebar>
        )}
      </AnimatePresence>

      {/* Mobile Floating Trigger & Full Drawer */}
      <AnimatePresence>
        {isVisible && !isVedaOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-5 left-4 z-[750] block md:hidden select-none"
          >
            <MobileSidebar>
              <div className="flex flex-col gap-2.5">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#A5A79B] px-2 mb-1 border-b border-[rgba(232,210,181,0.15)] pb-2 flex items-center justify-between">
                  <span>01 // DIRECTORY</span>
                  <span className="text-emerald-400">ONLINE</span>
                </div>
                {navLinks.map((link) => (
                  <SidebarLink key={link.label} link={link} />
                ))}

                <div className="h-[1px] bg-[rgba(232,210,181,0.18)] my-3" />

                <div className="font-mono text-[10px] uppercase tracking-widest text-[#A5A79B] px-2 mb-1 border-b border-[rgba(232,210,181,0.15)] pb-2 flex items-center justify-between">
                  <span>02 // UTILITIES</span>
                  <span>SLA &lt; 90S</span>
                </div>
                {utilityLinks.map((link) => (
                  <SidebarLink key={link.label} link={link} />
                ))}
              </div>
            </MobileSidebar>
          </motion.div>
        )}
      </AnimatePresence>
    </Sidebar>
  );
};
