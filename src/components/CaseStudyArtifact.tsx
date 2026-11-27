import type React from 'react';
import { cn } from '@/lib/utils';

export type CaseStudyArtifactType =
  | 'shopify'
  | 'realestate'
  | 'real-estate'
  | 'edtech'
  | 'erp'
  | 'manufacturing';

export interface CaseStudyArtifactProps {
  type: CaseStudyArtifactType;
  className?: string;
}

export const CaseStudyArtifact: React.FC<CaseStudyArtifactProps> = ({ type, className }) => {
  if (type === 'shopify') {
    return (
      <div
        className={cn(
          'w-full max-w-[560px] bg-[#E8D2B5] border border-[#1C1917] p-5 sm:p-6 transition-transform duration-300 ease-out sm:-rotate-[1.5deg] hover:rotate-0 motion-reduce:transform-none shadow-[2px_2px_0px_rgba(28,25,23,0.15)] select-none',
          className
        )}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#1C1917]/20 font-mono text-[11px] tracking-wider uppercase text-[#1C1917]">
          <span className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#590907]" />
            [ANALYTICS: ORGANIC_ENGINE_V2]
          </span>
          <span className="border border-[#1C1917]/30 px-2 py-0.5 text-[10px] bg-[#E8D2B5] font-semibold text-[#590907]">
            CORE WEB VITALS 96 / 100
          </span>
        </div>

        {/* Growth Curve Chart */}
        <div className="relative w-full h-[140px] sm:h-[160px] bg-[#F3E5D4] border border-[#1C1917]/15 p-2 overflow-hidden">
          {/* Subtle Grid Lines */}
          <div className="absolute inset-0 flex flex-col justify-between p-3 pointer-events-none opacity-20">
            <div className="border-b border-[#1C1917] w-full" />
            <div className="border-b border-[#1C1917] w-full" />
            <div className="border-b border-[#1C1917] w-full" />
          </div>

          <svg
            className="w-full h-full overflow-visible"
            viewBox="0 0 320 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="shopifyCurveGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#590907" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#590907" stopOpacity="0.01" />
              </linearGradient>
            </defs>
            {/* Area Fill */}
            <path
              d="M 10 105 Q 80 100, 150 75 T 310 18 L 310 115 L 10 115 Z"
              fill="url(#shopifyCurveGrad)"
            />
            {/* Curve Stroke */}
            <path
              d="M 10 105 Q 80 100, 150 75 T 310 18"
              fill="none"
              stroke="#590907"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Peak Indicator Dot */}
            <circle cx="310" cy="18" r="4" fill="#590907" />
            <circle cx="310" cy="18" r="7" fill="none" stroke="#590907" strokeWidth="1" opacity="0.6" />
          </svg>

          {/* Peak Callout Badge */}
          <div className="absolute top-2 right-4 flex flex-col items-end">
            <span className="bg-[#590907] text-[#E8D2B5] font-sans text-[11px] font-semibold px-2 py-0.5 rounded-[1px] tracking-wide shadow-sm">
              3.2x ORGANIC
            </span>
            <span className="font-mono text-[9px] text-[#590907] mt-0.5 tracking-tight font-medium">
              +220% SEARCH CAPTURE
            </span>
          </div>

          {/* Day Markers */}
          <div className="absolute bottom-1 left-2 right-2 flex justify-between font-mono text-[9px] text-[#44403C]/75">
            <span>DAY 01</span>
            <span>DAY 30</span>
            <span>DAY 60</span>
            <span className="font-semibold text-[#1C1917]">DAY 90</span>
          </div>
        </div>

        {/* Footer Metrics */}
        <div className="grid grid-cols-3 gap-2 pt-3 mt-3 border-t border-[#1C1917]/20 font-mono text-[10px] text-[#1C1917]">
          <div>
            <span className="block text-[#44403C] text-[9px]">LCP SPEED</span>
            <span className="font-bold text-[#590907]">0.8s</span>
          </div>
          <div>
            <span className="block text-[#44403C] text-[9px]">CONVERSION</span>
            <span className="font-bold text-[#1C1917]">+48%</span>
          </div>
          <div>
            <span className="block text-[#44403C] text-[9px]">INDEXED URLS</span>
            <span className="font-bold text-[#1C1917]">1,420</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'realestate' || type === 'real-estate') {
    return (
      <div
        className={cn(
          'w-full max-w-[560px] bg-[#E8D2B5] border border-[#1C1917] p-5 sm:p-6 transition-transform duration-300 ease-out sm:rotate-[1.5deg] hover:rotate-0 motion-reduce:transform-none shadow-[2px_2px_0px_rgba(28,25,23,0.15)] select-none',
          className
        )}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#1C1917]/20 font-mono text-[11px] tracking-wider uppercase text-[#1C1917]">
          <span className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#590907]" />
            [PIPELINE: INBOUND_ACQUISITION]
          </span>
          <span className="border border-[#1C1917]/30 px-2 py-0.5 text-[10px] bg-[#E8D2B5] font-semibold text-[#1C1917]">
            GURUGRAM PORTFOLIO
          </span>
        </div>

        {/* Pipeline Architecture Diagram */}
        <div className="bg-[#F3E5D4] border border-[#1C1917]/15 p-3 sm:p-4 mb-3">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#44403C] mb-2 font-medium">
            3-STEP AUTOMATED FLOW
          </div>
          <div className="grid grid-cols-3 gap-1 sm:gap-2 items-center text-center">
            <div className="border border-[#1C1917]/40 bg-[#E8D2B5] p-2 rounded-[1px]">
              <div className="font-mono text-[9px] text-[#44403C]">STAGE 01</div>
              <div className="font-sans text-[11px] font-semibold text-[#1C1917] leading-tight mt-0.5">
                Google Search
              </div>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-mono text-[11px] text-[#590907] font-bold">→</span>
              <span className="font-mono text-[8px] text-[#44403C]">&lt; 0.9s load</span>
            </div>
            <div className="border border-[#1C1917]/40 bg-[#E8D2B5] p-2 rounded-[1px]">
              <div className="font-mono text-[9px] text-[#44403C]">STAGE 02</div>
              <div className="font-sans text-[11px] font-semibold text-[#1C1917] leading-tight mt-0.5">
                Landing Page
              </div>
            </div>
          </div>
          <div className="mt-2 text-center">
            <div className="inline-flex items-center gap-1.5 border border-[#590907] bg-[#590907]/10 px-2.5 py-1 rounded-[1px]">
              <span className="font-mono text-[9px] text-[#590907] font-semibold">STAGE 03:</span>
              <span className="font-sans text-[11px] font-semibold text-[#590907]">WhatsApp CRM Auto-Sync</span>
              <span className="font-mono text-[9px] text-[#590907] ml-1">(&lt; 90s SLA)</span>
            </div>
          </div>
        </div>

        {/* CPL Comparison Chart */}
        <div className="bg-[#F3E5D4] border border-[#1C1917]/15 p-3">
          <div className="flex justify-between items-center mb-2 font-mono text-[10px]">
            <span className="text-[#44403C] uppercase tracking-wide">Cost Per Inbound Lead (CPL)</span>
            <span className="font-bold text-[#590907]">-65% REDUCTION</span>
          </div>

          {/* Previous CPL Bar */}
          <div className="mb-2">
            <div className="flex justify-between text-[10px] font-mono text-[#44403C] mb-0.5">
              <span>PREVIOUS META CAMPAIGNS</span>
              <span className="font-semibold text-[#1C1917]">₹1,850</span>
            </div>
            <div className="w-full h-3 bg-[#E8D2B5] border border-[#1C1917]/25 overflow-hidden">
              <div className="h-full bg-[#1C1917]/35 w-[90%]" />
            </div>
          </div>

          {/* VedVibes Engine Bar */}
          <div>
            <div className="flex justify-between text-[10px] font-mono text-[#590907] mb-0.5 font-semibold">
              <span>VEDVIBES HIGH-INTENT FUNNEL</span>
              <span>₹645 / LEAD</span>
            </div>
            <div className="w-full h-3 bg-[#E8D2B5] border border-[#1C1917]/25 overflow-hidden">
              <div className="h-full bg-[#590907] w-[31.5%]" />
            </div>
          </div>
        </div>

        {/* Footer Metrics */}
        <div className="grid grid-cols-2 gap-2 pt-3 mt-3 border-t border-[#1C1917]/20 font-mono text-[10px] text-[#1C1917]">
          <div>
            <span className="block text-[#44403C] text-[9px]">RESPONSE SLA</span>
            <span className="font-bold text-[#590907]">&lt; 90 Seconds</span>
          </div>
          <div>
            <span className="block text-[#44403C] text-[9px]">LEAD QUALIFICATION</span>
            <span className="font-bold text-[#1C1917]">84% Verified</span>
          </div>
        </div>
      </div>
    );
  }

  // edtech / erp / manufacturing
  return (
    <div
      className={cn(
        'w-full max-w-[560px] bg-[#141210] border border-[#1C1917] text-[#E8D2B5] p-5 sm:p-6 transition-transform duration-300 ease-out sm:-rotate-[1.2deg] hover:rotate-0 motion-reduce:transform-none shadow-[2px_2px_0px_rgba(28,25,23,0.25)] select-none',
        className
      )}
    >
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E8D2B5]/20 font-mono text-[11px] tracking-wider uppercase text-[#E8D2B5]">
        <span className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          [TELEMETRY: RUNTIME_MONITOR]
        </span>
        <span className="border border-[#E8D2B5]/30 px-2 py-0.5 text-[10px] text-[#E8D2B5] font-semibold bg-[#1C1917]">
          99.98% UPTIME
        </span>
      </div>

      {/* Telemetry Status Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3">
        <div className="border border-[#E8D2B5]/15 bg-[#1C1917] p-2.5 rounded-[1px]">
          <div className="flex items-center justify-between text-[9px] font-mono text-[#A5A79B]">
            <span>METRIC 01</span>
            <span className="text-emerald-400 font-bold">● ACTIVE</span>
          </div>
          <div className="font-serif text-[18px] text-[#E8D2B5] leading-none mt-1">
            500+ Students
          </div>
          <div className="font-mono text-[9px] text-[#A5A79B] mt-1">
            DRM Video · Razorpay Auto-billing
          </div>
        </div>

        <div className="border border-[#E8D2B5]/15 bg-[#1C1917] p-2.5 rounded-[1px]">
          <div className="flex items-center justify-between text-[9px] font-mono text-[#A5A79B]">
            <span>METRIC 02</span>
            <span className="text-emerald-400 font-bold">● SYNCED</span>
          </div>
          <div className="font-serif text-[18px] text-[#E8D2B5] leading-none mt-1">
            3 Facilities
          </div>
          <div className="font-mono text-[9px] text-[#A5A79B] mt-1">
            Live Inventory · Zero Desync
          </div>
        </div>

        <div className="border border-[#E8D2B5]/15 bg-[#1C1917] p-2.5 rounded-[1px]">
          <div className="flex items-center justify-between text-[9px] font-mono text-[#A5A79B]">
            <span>METRIC 03</span>
            <span className="text-emerald-400 font-bold">● VERIFIED</span>
          </div>
          <div className="font-serif text-[18px] text-[#E8D2B5] leading-none mt-1">
            0 Invoice Errors
          </div>
          <div className="font-mono text-[9px] text-[#A5A79B] mt-1">
            GST Reconciliation · Auto PO
          </div>
        </div>

        <div className="border border-[#E8D2B5]/15 bg-[#1C1917] p-2.5 rounded-[1px]">
          <div className="flex items-center justify-between text-[9px] font-mono text-[#A5A79B]">
            <span>METRIC 04</span>
            <span className="text-emerald-400 font-bold">● RECLAIMED</span>
          </div>
          <div className="font-serif text-[18px] text-[#E8D2B5] leading-none mt-1">
            25 Hrs / Week
          </div>
          <div className="font-mono text-[9px] text-[#A5A79B] mt-1">
            Eliminated Excel Reconciliation
          </div>
        </div>
      </div>

      {/* System Terminal Log Ticker */}
      <div className="border-t border-[#E8D2B5]/20 pt-2.5 font-mono text-[9px] text-[#A5A79B] flex items-center justify-between">
        <span className="truncate">
          SYS.LOG: 0 sync errors across 14,890 operations.
        </span>
        <span className="text-[#E8D2B5] ml-2 shrink-0 font-semibold">NOIDA/DELHI</span>
      </div>
    </div>
  );
};
