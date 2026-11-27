import type React from 'react';
import { useState, useMemo } from 'react';
import { PrimaryCta } from '@/components/ui/primary-cta';
import { cn } from '@/lib/utils';

export interface ScopeOption {
  id: string;
  name: string;
  category: 'build' | 'retainer';
  description: string;
  price: number;
  priceLabel: string;
  minWeeks?: number;
  maxWeeks?: number;
  timelineLabel?: string;
}

const SCOPE_OPTIONS: ScopeOption[] = [
  // One-time builds
  {
    id: 'website',
    name: 'Business Website',
    category: 'build',
    description: 'Bespoke corporate presence, ultra-fast Vite/React stack, SEO schema & sub-second loading.',
    price: 25000,
    priceLabel: '₹25,000 base',
    minWeeks: 3,
    maxWeeks: 4,
    timelineLabel: '3–4 wks',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce Store',
    category: 'build',
    description: 'Shopify / custom headless checkout, catalog sync, Razorpay integration & speed optimization.',
    price: 40000,
    priceLabel: '₹40,000 base',
    minWeeks: 5,
    maxWeeks: 7,
    timelineLabel: '5–7 wks',
  },
  {
    id: 'app',
    name: 'Mobile / Web Application',
    category: 'build',
    description: 'Cross-platform iOS/Android app or full-stack web software with auth, API & database.',
    price: 75000,
    priceLabel: '₹75,000 base',
    minWeeks: 6,
    maxWeeks: 10,
    timelineLabel: '6–10 wks',
  },
  {
    id: 'erp',
    name: 'Custom ERP / CRM System',
    category: 'build',
    description: 'Multi-facility operational engine, live inventory sync, automated billing & role-based access.',
    price: 120000,
    priceLabel: '₹1,20,000 base',
    minWeeks: 8,
    maxWeeks: 14,
    timelineLabel: '8–14 wks',
  },

  // Monthly retainers
  {
    id: 'seo',
    name: 'SEO & Search Dominance',
    category: 'retainer',
    description: 'Technical audits, high-intent editorial content, keyword rankings & local map pack authority.',
    price: 15000,
    priceLabel: '₹15,000 / mo',
    timelineLabel: 'Monthly',
  },
  {
    id: 'ads',
    name: 'Google Ads & Acquisition',
    category: 'retainer',
    description: 'Conversion-focused Search, Shopping & Performance Max campaigns with strict negative keyword filtering.',
    price: 15000,
    priceLabel: '₹15,000 / mo',
    timelineLabel: 'Monthly',
  },
  {
    id: 'social',
    name: 'Social Media & Reels Production',
    category: 'retainer',
    description: 'High-production scripted Reels, weekly batch shooting, community growth & organic distribution.',
    price: 15000,
    priceLabel: '₹15,000 / mo',
    timelineLabel: 'Monthly',
  },
];

const formatINR = (val: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(val);
};

export interface ScopeEstimatorProps {
  className?: string;
  id?: string;
}

export const ScopeEstimator: React.FC<ScopeEstimatorProps> = ({ className, id = 'scope-estimator' }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(['website', 'seo']);

  const toggleOption = (optId: string) => {
    setSelectedIds((prev) =>
      prev.includes(optId) ? prev.filter((i) => i !== optId) : [...prev, optId]
    );
  };

  const selectedOptions = useMemo(() => {
    return SCOPE_OPTIONS.filter((opt) => selectedIds.includes(opt.id));
  }, [selectedIds]);

  const { oneTimeTotal, monthlyTotal, timelineString } = useMemo(() => {
    const builds = selectedOptions.filter((opt) => opt.category === 'build');
    const retainers = selectedOptions.filter((opt) => opt.category === 'retainer');

    const oneTime = builds.reduce((acc, curr) => acc + curr.price, 0);
    const monthly = retainers.reduce((acc, curr) => acc + curr.price, 0);

    let timeline = '—';
    if (builds.length > 0) {
      const minW = Math.min(...builds.map((b) => b.minWeeks ?? 3));
      const maxW = Math.max(...builds.map((b) => b.maxWeeks ?? 4));
      timeline = `${minW}–${maxW} Weeks`;
    } else if (retainers.length > 0) {
      timeline = '1–2 Weeks Setup';
    }

    return {
      oneTimeTotal: oneTime,
      monthlyTotal: monthly,
      timelineString: timeline,
    };
  }, [selectedOptions]);

  const whatsAppHref = useMemo(() => {
    const builds = selectedOptions.filter((o) => o.category === 'build');
    const retainers = selectedOptions.filter((o) => o.category === 'retainer');

    const buildNames = builds.map((o) => o.name).join(', ') || 'None';
    const retainerNames = retainers.map((o) => o.name).join(', ') || 'None';
    const buildText = oneTimeTotal > 0 ? formatINR(oneTimeTotal) : 'None';
    const retainerText = monthlyTotal > 0 ? `${formatINR(monthlyTotal)}/month` : 'None';
    const timelineText = timelineString !== '—' ? timelineString : 'Immediate';

    const message = [
      'Hi VedVibes,',
      'I configured an engineering project scope on your website:',
      '',
      `• One-Time Builds (${builds.length}): ${buildNames}`,
      `  Est. One-Time Total: ${buildText}`,
      '',
      `• Monthly Retainers (${retainers.length}): ${retainerNames}`,
      `  Est. Monthly Total: ${retainerText}`,
      '',
      `• Projected Timeline: ${timelineText}`,
      '',
      "I'd like to book a strategy consultation with your team to review this scope.",
    ].join('\n');

    return `https://wa.me/918882526355?text=${encodeURIComponent(message)}`;
  }, [selectedOptions, oneTimeTotal, monthlyTotal, timelineString]);

  const buildOptions = SCOPE_OPTIONS.filter((o) => o.category === 'build');
  const retainerOptions = SCOPE_OPTIONS.filter((o) => o.category === 'retainer');

  return (
    <section
      id={id}
      aria-label="Interactive Project Scope & Investment Estimator"
      className={cn(
        'w-full border-t border-[#1C1917]/25 py-16 sm:py-20 bg-[#E8D2B5] relative z-20 overflow-x-clip',
        className
      )}
    >
      <div className="mx-auto w-full max-w-[1380px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <header className="mb-12 border-b border-[#1C1917]/20 pb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#590907] font-semibold mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#590907]" />
                [TRANSPARENT ARCHITECTURAL PRICING]
              </div>
              <h2 className="font-serif text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.05] text-[#1C1917] tracking-tight">
                Project Scope Estimator.
              </h2>
            </div>
            <p className="max-w-[480px] font-sans text-[14px] sm:text-[15px] leading-[1.6] text-[#44403C]">
              Configure your engineering and ongoing growth requirements below for instant commercial clarity. Every engagement includes clear deliverables, production SLAs, and full intellectual property transfer.
            </p>
          </div>
        </header>

        {/* 2-Column Estimator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          {/* Left Column: Interactive Scope Toggles (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-10 w-full">
            {/* Category 1: One-Time Builds */}
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#1C1917]/20">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#1C1917] font-bold">
                  01 / Engineering & Architecture (One-Time)
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#590907]">
                  {selectedOptions.filter((o) => o.category === 'build').length} SELECTED
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                {buildOptions.map((opt) => {
                  const isChecked = selectedIds.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggleOption(opt.id)}
                      className={cn(
                        'text-left p-5 rounded-[2px] border transition-all duration-150 cursor-pointer flex flex-col justify-between select-none min-h-0',
                        isChecked
                          ? 'bg-[#EBE0D0] border-[1.5px] border-[#590907] shadow-[2px_2px_0px_rgba(89,9,7,0.22)]'
                          : 'bg-[#F5ECE0]/80 hover:bg-[#F5ECE0] border-[#1C1917]/25 hover:border-[#1C1917]/50 shadow-[1px_1px_0px_rgba(28,25,23,0.06)]'
                      )}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-2.5">
                          <span
                            className={cn(
                              'font-sans text-[17px] sm:text-[18px] font-semibold leading-snug',
                              isChecked ? 'text-[#590907]' : 'text-[#1C1917]'
                            )}
                          >
                            {opt.name}
                          </span>
                          <span
                            className={cn(
                              'shrink-0 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-[1px] transition-colors',
                              isChecked
                                ? 'bg-[#590907] border border-[#590907] text-[#E8D2B5] font-bold'
                                : 'border border-[#1C1917]/20 text-[#44403C]/80 bg-transparent'
                            )}
                          >
                            {isChecked ? '✓ SELECTED' : 'SELECT +'}
                          </span>
                        </div>
                        <p
                          className={cn(
                            'font-sans text-[14px] sm:text-[15px] leading-[1.55]',
                            isChecked ? 'text-[#1C1917]/90' : 'text-[#44403C]'
                          )}
                        >
                          {opt.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3.5 mt-4 border-t border-[#1C1917]/15 font-mono text-[12px]">
                        <span className="font-bold text-[#590907]">
                          {opt.priceLabel}
                        </span>
                        <span className="font-semibold text-[#1C1917]">
                          {opt.timelineLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category 2: Monthly Retainers */}
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#1C1917]/20">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#1C1917] font-bold">
                  02 / Ongoing Growth Retainers (Monthly)
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#590907]">
                  {selectedOptions.filter((o) => o.category === 'retainer').length} SELECTED
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                {retainerOptions.map((opt) => {
                  const isChecked = selectedIds.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggleOption(opt.id)}
                      className={cn(
                        'text-left p-5 rounded-[2px] border transition-all duration-150 cursor-pointer flex flex-col justify-between select-none min-h-0',
                        isChecked
                          ? 'bg-[#EBE0D0] border-[1.5px] border-[#590907] shadow-[2px_2px_0px_rgba(89,9,7,0.22)]'
                          : 'bg-[#F5ECE0]/80 hover:bg-[#F5ECE0] border-[#1C1917]/25 hover:border-[#1C1917]/50 shadow-[1px_1px_0px_rgba(28,25,23,0.06)]'
                      )}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-2.5">
                          <span
                            className={cn(
                              'font-sans text-[17px] sm:text-[18px] font-semibold leading-snug',
                              isChecked ? 'text-[#590907]' : 'text-[#1C1917]'
                            )}
                          >
                            {opt.name}
                          </span>
                          <span
                            className={cn(
                              'shrink-0 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-[1px] transition-colors',
                              isChecked
                                ? 'bg-[#590907] border border-[#590907] text-[#E8D2B5] font-bold'
                                : 'border border-[#1C1917]/20 text-[#44403C]/80 bg-transparent'
                            )}
                          >
                            {isChecked ? '✓ SELECTED' : 'SELECT +'}
                          </span>
                        </div>
                        <p
                          className={cn(
                            'font-sans text-[14px] sm:text-[15px] leading-[1.55]',
                            isChecked ? 'text-[#1C1917]/90' : 'text-[#44403C]'
                          )}
                        >
                          {opt.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3.5 mt-4 border-t border-[#1C1917]/15 font-mono text-[12px]">
                        <span className="font-bold text-[#590907]">
                          {opt.priceLabel}
                        </span>
                        <span className="font-semibold text-[#1C1917]">
                          30 Days
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Live Scope Summary & CTA (4 cols, sticky) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start w-full">
            <div className="bg-[#A5A79B] border border-[#1C1917] p-6 sm:p-8 shadow-[3px_3px_0px_rgba(28,25,23,0.18)] rounded-[2px] w-full">
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#1C1917]/25">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#1C1917] font-bold flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#590907]" />
                  ESTIMATION SUMMARY
                </span>
                <span className="font-mono text-[10px] font-bold text-[#1C1917] bg-[#E8D2B5] border border-[#1C1917]/25 px-2 py-0.5 rounded-[1px]">
                  {selectedOptions.length} SCOPES ACTIVE
                </span>
              </div>

              {/* Active Item Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {selectedOptions.length === 0 ? (
                  <span className="text-[12px] font-mono text-[#1C1917]/70 italic">
                    No deliverables selected. Click items to calculate.
                  </span>
                ) : (
                  selectedOptions.map((opt) => (
                    <span
                      key={opt.id}
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold bg-[#E8D2B5] text-[#1C1917] border border-[#1C1917]/35 px-2.5 py-1 rounded-[1px] shadow-sm"
                    >
                      <span>{opt.name}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleOption(opt.id);
                        }}
                        className="text-[#590907] hover:text-[#1C1917] font-bold text-[12px] leading-none ml-0.5 cursor-pointer"
                        aria-label={`Remove ${opt.name}`}
                      >
                        ×
                      </button>
                    </span>
                  ))
                )}
              </div>

              {/* Cost Breakdown Figures */}
              <div className="space-y-5 pb-6 mb-6 border-b border-[#1C1917]/25">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1C1917] block mb-1">
                    ONE-TIME BUILD TOTAL
                  </span>
                  <div className="font-serif text-[38px] sm:text-[46px] leading-none text-[#1C1917]">
                    {oneTimeTotal > 0 ? formatINR(oneTimeTotal) : '₹0'}
                  </div>
                  <span className="font-sans text-[12px] leading-normal text-[#3F3A36] mt-1.5 block font-medium">
                    Fixed-bid architecture milestones · Zero surprise charges
                  </span>
                </div>

                <div className="pt-4 border-t border-[#1C1917]/20">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#590907] block mb-1">
                    MONTHLY RETAINER TOTAL
                  </span>
                  <div className="font-serif text-[30px] sm:text-[36px] leading-none text-[#590907]">
                    {monthlyTotal > 0 ? `${formatINR(monthlyTotal)} / mo` : '₹0 / mo'}
                  </div>
                  <span className="font-sans text-[12px] leading-normal text-[#3F3A36] mt-1.5 block font-medium">
                    Sprint distribution & live optimization · 30-day review cycle
                  </span>
                </div>

                <div className="pt-4 border-t border-[#1C1917]/20 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1C1917]">
                    PROJECTED TIMELINE:
                  </span>
                  <span className="font-mono text-[13px] font-bold text-[#1C1917]">
                    {timelineString}
                  </span>
                </div>
              </div>

              {/* Action Button linking to WhatsApp */}
              <div className="mb-4">
                <PrimaryCta
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  fullWidth
                  className="w-full text-center"
                >
                  Book Strategy Call on WhatsApp →
                </PrimaryCta>
              </div>

              {/* Deep Burgundy Disclaimer Box */}
              <div className="rounded-[2px] bg-[#590907] border border-[#590907] p-3 sm:p-3.5 shadow-sm text-center">
                <p className="font-sans text-[12px] sm:text-[13px] leading-[1.5] text-[#F5E6D3]">
                  Estimates reflect standard architectural specifications. Final scope and milestone deliverable contracts are confirmed post-discovery interview.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
