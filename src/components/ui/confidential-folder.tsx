import type React from 'react';
import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

export interface DossierSheet {
  id: string;
  tag: string;
  title: string;
  stat: string;
  classification: string;
  summary: string;
  deliverables: string[];
  specs: { label: string; value: string }[];
}

const VEDVIBES_DOSSIER_SHEETS: DossierSheet[] = [
  {
    id: 'noida-erp',
    tag: '01 // NOIDA ERP',
    title: 'Multi-Plant Manufacturing ERP & Live Telemetry',
    stat: '25 hrs/wk saved · 3 Plants',
    classification: 'CONFIDENTIAL // NDA PROTECTED',
    summary:
      'Engineered a centralized operations engine replacing fragmented spreadsheets across 3 NCR manufacturing facilities with zero recurring per-seat licensing penalties.',
    deliverables: [
      'Multi-unit inventory sync with automated barcode dispatch',
      'Real-time scrap rate and machine run-time telemetry',
      'Role-gated shop-floor tablets with offline synchronization',
      'Instant GST invoice generation & supplier reconciliation',
    ],
    specs: [
      { label: 'ARCHITECTURE', value: 'Distributed Node.js + PostgreSQL' },
      { label: 'SCALE', value: '3 Manufacturing Units · 140+ Workstations' },
      { label: 'OUTCOME', value: '25 hrs/wk administrative labor reclaimed' },
    ],
  },
  {
    id: 'ip-ownership',
    tag: '02 // IP & OWNERSHIP',
    title: 'Proprietary Architecture & Clean Source Handover',
    stat: '100% Client-Owned Codebase',
    classification: 'CONFIDENTIAL // CLIENT IP ASSIGNED',
    summary:
      'We do not operate on proprietary vendor lock-in or recurring source lease models. Every client receives outright legal copyright assignment and clean repository handovers.',
    deliverables: [
      '100% full source code ownership assigned upon completion',
      'Complete Terraform infrastructure scripts & Docker recipes',
      'Zero proprietary runtimes or un-audited closed dependencies',
      'In-house technical training & documentation handover',
    ],
    specs: [
      { label: 'OWNERSHIP', value: '100% Exclusive Enterprise Assignment' },
      { label: 'INFRASTRUCTURE', value: 'Client-Held AWS / GCP Cloud Accounts' },
      { label: 'CONTINUITY', value: 'Dockerized CI/CD & Full Git Handover' },
    ],
  },
  {
    id: 'sla-telemetry',
    tag: '03 // SLA & TELEMETRY',
    title: 'High-Availability Service Level & System Telemetry',
    stat: '92% Client Retention',
    classification: 'CONFIDENTIAL // PRODUCTION TELEMETRY',
    summary:
      'Enterprise stability backed by rigorous SLA guarantees, automated health checks, sub-100ms API endpoints, and direct access to principal engineers.',
    deliverables: [
      '99.95% availability targets on production applications',
      'Automated synthetic transaction monitoring & anomaly pings',
      'Direct WhatsApp emergency channel with core engineering lead',
      'Bi-weekly performance tuning and security patches',
    ],
    specs: [
      { label: 'UPTIME SLA', value: '99.95% Target · Sub-100ms P95 Latency' },
      { label: 'INCIDENT RESPONSE', value: '< 2 Hours Guaranteed Response' },
      { label: 'RETENTION', value: '92% Multi-Year Commercial Retention' },
    ],
  },
];

export interface ConfidentialFolderProps {
  sheets?: DossierSheet[];
  className?: string;
  defaultOpen?: boolean;
}

export const ConfidentialFolder: React.FC<ConfidentialFolderProps> = ({
  sheets = VEDVIBES_DOSSIER_SHEETS,
  className,
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [activeSheetIndex, setActiveSheetIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const activeSheet = sheets[activeSheetIndex] ?? sheets[0];

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const handleSelectSheet = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSheetIndex(index);
    if (!isOpen) setIsOpen(true);
  };

  return (
    <div className={cn('relative w-full select-none', className)}>
      {/* Outer dossier stage */}
      <div className="relative mx-auto w-full max-w-[460px] min-h-[430px] sm:min-h-[470px]">
        {/* PEELING DOSSIER SHEETS (PEEKING / FANNING OUT) */}
        <div className="absolute inset-0">
          {sheets.map((sheet, index) => {
            const isCurrent = index === activeSheetIndex;
            // Sheet offsets when closed vs open
            const closedOffset = (index - 1) * 8;
            const closedRotate = (index - 1) * 1.5;
            const openOffset = (index - activeSheetIndex) * 6;
            const openRotate = (index - activeSheetIndex) * 2;

            return (
              <motion.div
                key={sheet.id}
                layout={!shouldReduceMotion}
                initial={false}
                animate={
                  shouldReduceMotion
                    ? {}
                    : isOpen
                      ? isCurrent
                        ? { x: 0, y: -26, rotate: 0, scale: 1, zIndex: 30 }
                        : { x: openOffset * 4, y: -20 + index * 4, rotate: openRotate, scale: 0.98, zIndex: 10 + index }
                      : { x: 14 + index * 6, y: -4 + closedOffset, rotate: closedRotate, scale: 0.96, zIndex: 5 + index }
                }
                transition={{
                  type: 'spring',
                  stiffness: 280,
                  damping: 26,
                  mass: 0.8,
                }}
                onClick={(e) => handleSelectSheet(index, e)}
                style={{
                  backgroundColor: index % 2 === 0 ? '#E8D2B5' : '#EFE0CA',
                }}
                className={cn(
                  'absolute top-4 left-3 sm:left-4 right-3 sm:right-4 bottom-4 rounded-[2px] border border-[#1C1917]/35 p-4 sm:p-6 shadow-md transition-shadow cursor-pointer',
                  isCurrent && isOpen ? 'shadow-2xl ring-1 ring-[#590907]/30' : 'hover:border-[#1C1917]/60'
                )}
              >
                {/* Micro header on sheet */}
                <div className="flex items-center justify-between border-b border-[#1C1917]/20 pb-2.5 mb-3 font-mono text-[9px] sm:text-[10px] tracking-wider text-[#1C1917]/70 uppercase">
                  <span>{sheet.tag}</span>
                  <span className="text-[#590907] font-bold">{sheet.classification}</span>
                </div>

                {/* Sheet Title & Stat */}
                <div className="mb-3">
                  <h4 className="font-serif text-[18px] sm:text-[21px] text-[#1C1917] leading-tight">
                    {sheet.title}
                  </h4>
                  <div className="inline-block mt-1 bg-[#590907] text-[#E8D2B5] font-mono text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-[2px]">
                    {sheet.stat}
                  </div>
                </div>

                {/* Summary */}
                <p className="font-sans text-[12px] sm:text-[13px] text-[#1C1917]/85 leading-relaxed mb-3">
                  {sheet.summary}
                </p>

                {/* Deliverables / Scope list */}
                <div className="border-t border-[#1C1917]/15 pt-2.5 mb-3">
                  <div className="font-mono text-[9px] tracking-wider text-[#1C1917]/60 uppercase mb-1.5">
                    ARCHITECTURAL PROOF POINTS
                  </div>
                  <ul className="space-y-1 font-sans text-[11px] sm:text-[12px] text-[#1C1917]/80">
                    {sheet.deliverables.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <span className="text-[#590907] font-bold leading-none mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Specs footer */}
                <div className="grid grid-cols-2 gap-2 border-t border-[#1C1917]/15 pt-2 font-mono text-[9px] sm:text-[10px] text-[#1C1917]/70">
                  {sheet.specs.slice(0, 2).map((s) => (
                    <div key={s.label}>
                      <div className="text-[8px] sm:text-[9px] text-[#1C1917]/50 uppercase">{s.label}</div>
                      <div className="font-semibold text-[#1C1917] truncate">{s.value}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* FRONT FOLDER SLEEVE / COVER */}
        <motion.div
          layout={!shouldReduceMotion}
          animate={
            shouldReduceMotion
              ? {}
              : isOpen
                ? { y: 260, scale: 0.98, opacity: 0.95 }
                : { y: 0, scale: 1, opacity: 1 }
          }
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 24,
            mass: 0.7,
          }}
          onClick={handleToggle}
          className="relative z-40 flex flex-col justify-between h-[390px] sm:h-[430px] w-full rounded-[2px] border border-[#1C1917] bg-[#1C1917] p-5 sm:p-7 text-[#E8D2B5] shadow-xl cursor-pointer"
        >
          {/* Top Folder Tab Header */}
          <div className="flex items-start justify-between border-b border-[#E8D2B5]/20 pb-4">
            <div>
              <div className="font-mono text-[10px] tracking-widest text-[#E8D2B5]/60 uppercase">
                VEDVIBES ARCHIVE // SYSTEM DOSSIER
              </div>
              <div className="font-mono text-[11px] text-[#E8D2B5] font-semibold mt-0.5">
                CLASSIFICATION: LEVEL-3 RESTRICTED
              </div>
            </div>

            {/* Red Burgundy Stamp */}
            <div className="border border-[#590907] bg-[#590907]/20 px-2.5 py-1 text-center rounded-[2px] shadow-inner">
              <span className="font-mono text-[9px] sm:text-[10px] font-bold text-[#E8D2B5] tracking-widest block uppercase">
                CONFIDENTIAL // NDA
              </span>
            </div>
          </div>

          {/* Center Architectural Crest & Watermark */}
          <div className="my-auto py-4">
            <div className="flex items-center gap-2 mb-2 font-mono text-[9px] text-[#E8D2B5]/40 tracking-wider uppercase">
              <span className="h-px w-6 bg-[#E8D2B5]/30 inline-block" />
              <span>RECORD REF: NCR-ERP-2026</span>
              <span className="h-px flex-1 bg-[#E8D2B5]/30 inline-block" />
            </div>

            <h3 className="font-serif text-[24px] sm:text-[28px] text-[#E8D2B5] leading-tight mb-2">
              Enterprise & Private Systems.
            </h3>

            <p className="font-sans text-[12px] sm:text-[13px] text-[#E8D2B5]/75 leading-relaxed max-w-[34ch]">
              Proprietary workflows, automated manufacturing ERPs, and high-retention infrastructure records.
            </p>
          </div>

          {/* Interactive Sheet Selector Tabs */}
          <div className="border-t border-[#E8D2B5]/20 pt-4">
            <div className="flex items-center justify-between gap-1 sm:gap-2 mb-3">
              {sheets.map((sheet, index) => {
                const isCurrent = index === activeSheetIndex;
                return (
                  <button
                    key={sheet.id}
                    type="button"
                    onClick={(e) => handleSelectSheet(index, e)}
                    className={cn(
                      'flex-1 text-left px-2 sm:px-2.5 py-1.5 rounded-[2px] border font-mono text-[9px] sm:text-[10px] tracking-wider transition-colors',
                      isCurrent
                        ? 'border-[#590907] bg-[#590907] text-[#E8D2B5] font-bold'
                        : 'border-[#E8D2B5]/20 bg-[#26221F] text-[#E8D2B5]/70 hover:border-[#E8D2B5]/50'
                    )}
                  >
                    <span className="block truncate">{sheet.tag.split('//')[0]?.trim()}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between font-mono text-[10px] text-[#E8D2B5]/60">
              <span className="tracking-wider uppercase">
                {isOpen ? 'TAP TO COLLAPSE DOSSIER' : 'TAP TO UNSEAL ARCHIVE'}
              </span>
              <span className="text-[#E8D2B5] font-bold">
                {isOpen ? '▲ CLOSE' : '▼ OPEN [3 SHEETS]'}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Mobile / Screen Reader Accessibility State */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-4 flex items-center justify-between px-2 font-mono text-[10px] text-[#1C1917]/60 sm:hidden"
          >
            <span>ACTIVE: {activeSheet.tag}</span>
            <button
              type="button"
              onClick={handleToggle}
              className="text-[#590907] font-semibold underline"
            >
              Close Dossier
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
