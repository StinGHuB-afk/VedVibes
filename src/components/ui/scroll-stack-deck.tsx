import type React from 'react';
import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'motion/react';
import { CaseStudyArtifact } from '@/components/CaseStudyArtifact';
import { cn } from '@/lib/utils';

export interface ScrollStackDeckItem {
  id: string;
  num: string;
  tabTitle: string;
  metric: string;
  metricLabel: string;
  timeframe: string;
  industry: string;
  title: string;
  challenge: string;
  solution: string;
  artifactType: 'shopify' | 'realestate' | 'erp';
  color: string;
}

const FLAGSHIP_DECK_ITEMS: ScrollStackDeckItem[] = [
  {
    id: 'shopify',
    num: '01',
    tabTitle: '01 // E-COMMERCE · DELHI NCR',
    metric: '3.2x',
    metricLabel: 'Organic Traffic Growth',
    timeframe: '90 DAYS',
    industry: 'E-COMMERCE · DELHI NCR',
    title: 'Shopify Store Rebuild & Search Dominance',
    challenge:
      'Outdated storefront with near-zero organic search capture, slow mobile loading speeds, and unmonitored Google Ads bleeding budget.',
    solution:
      'Re-architected the store with sub-second asset delivery, implemented comprehensive semantic SEO schema, and structured Google Shopping with strict conversion tracking.',
    artifactType: 'shopify',
    color: '#E8D2B5',
  },
  {
    id: 'real-estate',
    num: '02',
    tabTitle: '02 // REAL ESTATE · GURUGRAM',
    metric: '65%',
    metricLabel: 'Lower Cost Per Inbound Lead',
    timeframe: '45 DAYS',
    industry: 'REAL ESTATE · GURUGRAM',
    title: 'High-Intent Property Acquisition Engine',
    challenge:
      'High cost per lead on generic social ads with leads falling through the cracks due to 24-hour response delays.',
    solution:
      'Deployed CRM-integrated landing pages, high-intent Google Search campaigns, and instant automated WhatsApp follow-up sequences.',
    artifactType: 'realestate',
    color: '#EFE0CA',
  },
  {
    id: 'edtech',
    num: '03',
    tabTitle: '03 // EDTECH & ERP · DELHI NCR',
    metric: '500+',
    metricLabel: 'Paying Students & 25 Hrs/Wk Reclaimed',
    timeframe: '60 DAYS',
    industry: 'EDTECH & MANUFACTURING · NCR',
    title: 'Mobile Learning Platform & Custom ERP Engine',
    challenge:
      'Manual video delivery over Zoom links, high drop-offs, and multi-facility manufacturing operations managed on disconnected Excel spreadsheets.',
    solution:
      'Engineered cross-platform mobile app with DRM video & Razorpay billing, and a custom cloud ERP with live multi-facility telemetry.',
    artifactType: 'erp',
    color: '#A5A79B',
  },
];

interface AnimatedCardProps {
  card: ScrollStackDeckItem;
  index: number;
  totalCards: number;
  smoothProgress: MotionValue<number>;
}

function buildCardKeyframes(index: number, totalCards: number) {
  const steps: number[] = [];
  const yValues: number[] = [];
  const scaleValues: number[] = [];
  const numTransitions = Math.max(totalCards - 1, 1);

  for (let step = 0; step <= numTransitions; step++) {
    const progress = step / numTransitions;
    steps.push(progress);

    if (step < index) {
      yValues.push(650);
      scaleValues.push(1);
    } else if (step === index) {
      yValues.push(0);
      scaleValues.push(1);
    } else {
      const stackDepth = step - index;
      yValues.push(-stackDepth * 32);
      scaleValues.push(1 - stackDepth * 0.03);
    }
  }

  if (index === 0) {
    return { steps, y: yValues, scale: scaleValues };
  }

  const entryStart = (index - 1) / numTransitions;
  const entryEnd = index / numTransitions;
  const fullSteps: number[] = [];
  const fullY: number[] = [];
  const fullScale: number[] = [];

  for (let i = 0; i < steps.length; i++) {
    if (steps[i] < entryStart) {
      fullSteps.push(steps[i]);
      fullY.push(650);
      fullScale.push(1);
    }
  }

  fullSteps.push(entryStart);
  fullY.push(650);
  fullScale.push(1);

  for (let i = 0; i < steps.length; i++) {
    if (steps[i] >= entryEnd) {
      fullSteps.push(steps[i]);
      fullY.push(yValues[i]);
      fullScale.push(scaleValues[i]);
    }
  }

  return { steps: fullSteps, y: fullY, scale: fullScale };
}

function CardContent({ card }: { card: ScrollStackDeckItem }) {
  return (
    <article className="relative w-full pt-10 sm:pt-11">
      {/* Top Ledger Tab */}
      <div
        style={{ backgroundColor: card.color }}
        className="absolute left-0 top-0 flex h-10 sm:h-11 w-56 sm:w-72 items-center border border-[#1C1917] border-b-0 rounded-t-[2px] px-3.5 sm:px-4 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#1C1917] shadow-[inset_0_-1px_0_rgba(28,25,23,0.08)] select-none"
      >
        <span className="truncate">{card.tabTitle}</span>
      </div>

      {/* Main Card Body */}
      <div
        style={{ backgroundColor: card.color }}
        className="relative border border-[#1C1917] rounded-b-[2px] rounded-tr-[2px] p-5 sm:p-7 lg:p-8 shadow-[4px_4px_0px_rgba(28,25,23,0.2)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Narrative Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Metric Banner */}
            <div className="flex items-baseline gap-3 pb-3 border-b border-[#1C1917]/20">
              <span className="font-serif text-[48px] sm:text-[62px] lg:text-[72px] leading-none text-[#590907] tracking-tight">
                {card.metric}
              </span>
              <div className="flex flex-col">
                <span className="font-mono text-[10px] sm:text-[11px] font-bold text-[#1C1917] uppercase tracking-wider">
                  {card.timeframe}
                </span>
                <span className="font-mono text-[11px] sm:text-[12px] text-[#44403C]">
                  {card.metricLabel}
                </span>
              </div>
            </div>

            {/* Title */}
            <h3 className="font-sans text-[19px] sm:text-[22px] font-semibold text-[#1C1917] leading-snug tracking-tight">
              {card.title}
            </h3>

            {/* Narrative Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 font-sans text-[13px] sm:text-[14px] leading-relaxed text-[#44403C]">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#590907] font-bold block mb-1">
                  [THE CHALLENGE]
                </span>
                <p>{card.challenge}</p>
              </div>
              <div>
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#1C1917] font-bold block mb-1">
                  [DELIVERY &amp; OUTCOME]
                </span>
                <p>{card.solution}</p>
              </div>
            </div>
          </div>

          {/* Artifact Column (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <CaseStudyArtifact type={card.artifactType} className="w-full" />
          </div>
        </div>
      </div>
    </article>
  );
}

function AnimatedCard({
  card,
  index,
  totalCards,
  smoothProgress,
}: AnimatedCardProps) {
  const keyframes = buildCardKeyframes(index, totalCards);
  const y = useTransform(smoothProgress, keyframes.steps, keyframes.y);
  const scale = useTransform(smoothProgress, keyframes.steps, keyframes.scale);

  return (
    <motion.div
      style={{
        y,
        scale,
        zIndex: 10 + index * 5,
        transformOrigin: 'center top',
        willChange: 'transform',
      }}
      className="absolute inset-x-0 top-0 w-full"
    >
      <CardContent card={card} />
    </motion.div>
  );
}

export interface ScrollStackDeckProps {
  cards?: ScrollStackDeckItem[];
  className?: string;
}

export const ScrollStackDeck: React.FC<ScrollStackDeckProps> = ({
  cards = FLAGSHIP_DECK_ITEMS,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.12,
    restDelta: 0.0001,
  });

  // Reduced motion: clean static stack
  if (shouldReduceMotion) {
    return (
      <div className={cn('w-full flex flex-col gap-8 my-8', className)}>
        {cards.map((card) => (
          <CardContent key={card.id} card={card} />
        ))}
      </div>
    );
  }

  return (
    <div className={cn('relative w-full', className)}>
      {/* Desktop Sticky Scroll Stacking Deck */}
      <div
        ref={containerRef}
        aria-label="Stacked Selected Work Deck"
        className="relative w-full hidden md:block"
        style={{ height: `${cards.length * 85}vh` }}
      >
        <div className="sticky top-20 flex h-[calc(100vh-100px)] min-h-[580px] max-h-[760px] w-full items-center justify-center pointer-events-none">
          <div className="pointer-events-auto relative h-[520px] w-full max-w-[1140px] px-2 sm:px-4">
            {cards.map((card, index) => (
              <AnimatedCard
                key={card.id}
                card={card}
                index={index}
                totalCards={cards.length}
                smoothProgress={smoothProgress}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Stacked View (< 768px): Compact static stack to avoid viewport clipping */}
      <div className="flex md:hidden flex-col gap-6 my-6">
        {cards.map((card) => (
          <CardContent key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
};
