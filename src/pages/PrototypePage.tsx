import React, { useEffect, useState } from 'react';
import '../prototype/prototype.css';
import { TextFlippingBoard } from '@/components/ui/text-flipping-board';
import { DualWipeReveal } from '@/components/ui/dual-wipe-reveal';
import { MagneticButton } from '@/components/ui/magnetic-button';
import { EncryptedText } from '@/components/ui/encrypted-text';
import { Tooltip } from '@/components/ui/tooltip-card';
import { BackgroundLines } from '@/components/ui/background-lines';
import { PrimaryCta } from '@/components/ui/primary-cta';
import { TextHoverEffect } from '@/components/ui/text-hover-effect';
import { BrandMonogram } from '@/components/ui/brand-monogram';
import { CaseStudyArtifact, type CaseStudyArtifactType } from '@/components/CaseStudyArtifact';
import { ScopeEstimator } from '@/components/ScopeEstimator';
import { StudioSidebar } from '@/components/StudioSidebar';
import { StickyBanner } from '@/components/ui/sticky-banner';
import { ScrollStackDeck } from '@/components/ui/scroll-stack-deck';
import { ConfidentialFolder } from '@/components/ui/confidential-folder';

const toArtifactType = (id: string): CaseStudyArtifactType => {
  if (id === 'shopify') return 'shopify';
  if (id === 'real-estate') return 'realestate';
  if (id === 'manufacturing') return 'erp';
  return 'edtech';
};

const HERO_FLAP_TEXTS = [
  "VEDVIBES\nDWARKA NEW DELHI",
  "SOFTWARE APPS\nAND DIGITAL GROWTH",
  "50+ PROJECTS\n92% RETENTION",
  "ONE TEAM\nZERO SILOS",
];

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  summary: string;
  pitch: string;
  deliverables: string[];
  techStack: string[];
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'software',
    num: '01',
    title: 'Custom Software',
    summary: 'Bespoke ERPs, internal tools, and automation built for operational leverage.',
    pitch: 'Delhi businesses need software that works the way they work—not off-the-shelf tools that force you to adapt. We build tailored ERP systems, CRMs, and automation platforms that streamline operations and scale without recurring per-seat penalties.',
    deliverables: [
      'Custom ERP & Enterprise Management Systems',
      'Proprietary CRM & Sales Pipeline Automation',
      'Internal Dashboards & Real-Time Telemetry',
      'Legacy Software Migration & Cloud Modernization',
      'Multi-Database Sync & Third-Party API Pipes',
      'Automated Invoicing & Warehouse Dispatch'
    ],
    techStack: ['Node.js', 'React', 'Python', 'PostgreSQL', 'Docker', 'AWS/GCP']
  },
  {
    id: 'mobile',
    num: '02',
    title: 'Mobile Applications',
    summary: 'Native iOS and Android products designed for fluid UX and enterprise stability.',
    pitch: 'We build high-performance mobile applications for businesses across Delhi NCR and India—from EdTech platforms to on-demand service apps. From wireframing to App Store deployment, we handle the full product lifecycle.',
    deliverables: [
      'iOS & Android Cross-Platform Applications',
      'Clean UI/UX Architecture & Micro-Interactions',
      'Secure Authentication & Role-Based Access',
      'Razorpay, Stripe & In-App Payment Integration',
      'Low-Latency Push Notification Pipelines',
      'Full App Store & Google Play Launch Compliance'
    ],
    techStack: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'GraphQL']
  },
  {
    id: 'websites',
    num: '03',
    title: 'Websites & E-Commerce',
    summary: 'High-performance marketing sites and Shopify/WooCommerce engines built to convert.',
    pitch: 'Your website is your primary commercial sales engine. We engineer custom business platforms and e-commerce stores that pair editorial design with sub-second page loads and launch-day Google ranking.',
    deliverables: [
      'Bespoke WordPress & Headless CMS Architecture',
      'High-Scale Shopify & WooCommerce Stores',
      'Conversion-Optimized Acquisition Landing Pages',
      'Sub-Second Core Web Vitals Performance',
      'On-Page Schema & Structured Semantic SEO',
      'Automated Backup, Security & SLA Maintenance'
    ],
    techStack: ['WordPress', 'Shopify', 'Next.js', 'Tailwind CSS', 'Vercel', 'WooCommerce']
  },
  {
    id: 'seo',
    num: '04',
    title: 'Search Engine Optimization',
    summary: 'Technical audits, precision keyword capture, and high-authority backlink acquisition.',
    pitch: 'Rank on Page 1 of Google for commercial-intent keywords in your sector. VedVibes implements technical crawl fixes, search architecture, and authority links that drive compounding organic inquiries without ad spend.',
    deliverables: [
      'Full Technical SEO Crawl Audits & Code Fixes',
      'High-Intent Commercial Keyword Architecture',
      'Local SEO & Google Maps Regional Dominance',
      'White-Hat High-Domain Authority Link Building',
      'Content Velocity & Structured Topic Clusters',
      'Transparent Monthly Ranking & Traffic Reports'
    ],
    techStack: ['Semrush', 'Ahrefs', 'Google Search Console', 'Schema.org', 'Screaming Frog']
  },
  {
    id: 'google-ads',
    num: '05',
    title: 'Google Ads',
    summary: 'High-intent PPC, Shopping, and Performance Max managed for compounding ROI.',
    pitch: 'Stop burning capital on generic clicks. We engineer targeted Google Ads campaigns with tight negative keyword lists, high-converting landers, and weekly bid optimization that prioritize verified customer acquisition cost.',
    deliverables: [
      'Google Search, Display & Performance Max Campaigns',
      'Google Shopping Feed Optimization for E-Commerce',
      'Strict Negative Keyword & Waste Elimination Lists',
      'Full-Funnel Conversion & Event Attribution Tracking',
      'A/B Creative & Landing Page Message Matching',
      'Weekly Spend Audits & Transparent Reporting'
    ],
    techStack: ['Google Ads', 'Tag Manager', 'GA4', 'Looker Studio', 'AppsFlyer']
  },
  {
    id: 'social-media',
    num: '06',
    title: 'Social Media',
    summary: 'Organic authority, scripted vertical video, and targeted Meta lead acquisition.',
    pitch: 'Transform social media into a measurable commercial channel. VedVibes writes, directs, and edits vertical Reels, produces editorial carousels, and deploys Meta lead funnels that generate genuine customer inquiries.',
    deliverables: [
      'Monthly Strategic Publishing Calendar & Tone System',
      'Scripted Short-Form Video Direction & Editing',
      'Bespoke Graphic Design for Carousel & Feed Posts',
      'Daily Active Community & Direct Message Response',
      'Meta (Instagram & Facebook) Lead Ad Campaigns',
      'Audience Demographics & Commercial Growth Reviews'
    ],
    techStack: ['Meta Business Suite', 'Premiere Pro', 'Figma', 'After Effects', 'Buffer']
  }
];

interface CaseStudyItem {
  id: string;
  num: string;
  metric: string;
  metricLabel: string;
  timeframe: string;
  industry: string;
  title: string;
  challenge: string;
  solution: string;
}

const CASE_STUDIES_DATA: CaseStudyItem[] = [
  {
    id: 'shopify',
    num: '01',
    metric: '3.2x',
    metricLabel: 'Organic Traffic Growth',
    timeframe: '90 DAYS',
    industry: 'E-COMMERCE · DELHI NCR',
    title: 'Shopify Store Rebuild & Search Dominance',
    challenge: 'Outdated storefront with near-zero organic search capture, slow mobile loading speeds, and unmonitored Google Ads bleeding budget.',
    solution: 'Re-architected the store with sub-second asset delivery, implemented comprehensive semantic SEO schema, and structured Google Shopping with strict conversion tracking.'
  },
  {
    id: 'real-estate',
    num: '02',
    metric: '65%',
    metricLabel: 'Lower Cost Per Inbound Lead',
    timeframe: '45 DAYS',
    industry: 'REAL ESTATE · GURUGRAM',
    title: 'High-Intent Property Acquisition Engine',
    challenge: 'High cost per lead on generic social ads with leads falling through the cracks due to 24-hour response delays.',
    solution: 'Deployed CRM-integrated landing pages, high-intent Google Search campaigns, and instant automated WhatsApp follow-up sequences.'
  },
  {
    id: 'edtech',
    num: '03',
    metric: '500+',
    metricLabel: 'Paying Students Onboarded',
    timeframe: '60 DAYS',
    industry: 'EDTECH · DELHI',
    title: 'Mobile Learning Platform & Monetization',
    challenge: 'Manual video delivery over Zoom links with high subscription drop-offs, no interactive progress tracking, and manual payment verification.',
    solution: 'Engineered a cross-platform mobile application with secure DRM video streaming, interactive module quizzes, and automated Razorpay recurring billing.'
  },
  {
    id: 'manufacturing',
    num: '04',
    metric: '25 hrs',
    metricLabel: 'Weekly Operational Hours Saved',
    timeframe: 'WEEKLY',
    industry: 'MANUFACTURING · NOIDA',
    title: 'Custom Multi-Facility ERP System',
    challenge: 'Three manufacturing facilities managed entirely on disconnected Excel spreadsheets, causing order fulfillment errors and 25+ weekly hours of manual data reconciliation.',
    solution: 'Built a tailored cloud ERP platform with live inventory reconciliation, automated purchase-order generation, real-time plant telemetry, and zero data discrepancies.'
  },
  {
    id: 'healthcare',
    num: '05',
    metric: 'Page 1',
    metricLabel: 'Google Ranking for Core Specialties',
    timeframe: '60 DAYS',
    industry: 'HEALTHCARE · DELHI',
    title: 'Digital Patient Portal & Local Search Capture',
    challenge: 'Zero digital presence, allowing rival medical clinics to dominate local search keywords while patients struggled to book appointments online.',
    solution: 'Launched a high-speed clinical portal with seamless online booking, optimized Google Business Profile for local map packs, and deployed targeted search campaigns.'
  },
  {
    id: 'beverage',
    num: '06',
    metric: '4.8k',
    metricLabel: 'Engaged Brand Followers in 6 Months',
    timeframe: '6 MONTHS',
    industry: 'FOOD & BEVERAGE · DELHI',
    title: 'Authority Video Production & Meta Lead Funnel',
    challenge: 'Stuck at under 800 Instagram followers for two years despite stellar customer reviews, with no repeatable mechanism to drive dining room footfall.',
    solution: 'Produced weekly scripted Reels highlighting chef techniques, instituted daily community interactions, and deployed geo-targeted Meta promotional footfall campaigns.'
  }
];

interface IndustryItem {
  name: string;
  tag: string;
  summary: string;
  proof: string;
  desc: string;
}

const INDUSTRIES_DATA: IndustryItem[] = [
  {
    name: 'E-Commerce',
    tag: 'RETAIL & COMMERCE',
    summary: 'Sub-second headless storefronts, catalog sync & Performance Max customer acquisition.',
    proof: '3.2x organic traffic · Delhi NCR',
    desc: 'High-volume Shopify stores, automated inventory reconciliation, and Performance Max customer acquisition.'
  },
  {
    name: 'Real Estate',
    tag: 'PROPERTY & REAL ESTATE',
    summary: 'High-intent property acquisition funnels & instant automated WhatsApp lead routing.',
    proof: '65% lower cost/lead · Gurugram',
    desc: 'High-intent lead generation engines, automated WhatsApp follow-up pipelines, and CRM integration for developers.'
  },
  {
    name: 'EdTech',
    tag: 'EDUCATION & LEARNING',
    summary: 'Cross-platform learning apps, video streaming LMS & subscription architectures.',
    proof: '500+ students onboarded · Delhi',
    desc: 'Cross-platform mobile learning apps, embedded video streaming, quizzes, and Razorpay subscription architectures.'
  },
  {
    name: 'Healthcare',
    tag: 'HEALTHCARE & CLINICAL',
    summary: 'Patient appointment booking platforms, clinic CRM & Google Maps dominance.',
    proof: 'Page 1 Google in 60 days',
    desc: 'Appointment booking platforms, HIPAA-conscious patient workflows, and Local SEO Google Maps dominance.'
  },
  {
    name: 'Manufacturing',
    tag: 'MANUFACTURING & INDUSTRIAL',
    summary: 'Custom multi-facility ERPs, raw material trackers & floor telemetry dashboards.',
    proof: '25 hrs/week saved · Noida ERP',
    desc: 'Custom multi-facility ERPs replacing legacy spreadsheets, automated inventory, and real-time plant dashboards.'
  },
  {
    name: 'Food & Beverage',
    tag: 'HOSPITALITY & F&B',
    summary: 'High-converting digital menus, geo-targeted footfall ads & organic short-form reels.',
    proof: '12x engagement growth',
    desc: 'High-converting digital menus, Meta footfall campaigns, and scripted authority video for hospitality brands.'
  },
  {
    name: 'Financial Services',
    tag: 'FINANCIAL SERVICES',
    summary: 'Encrypted client portals, investor telemetries & compliant acquisition funnels.',
    proof: 'Zero audit penalties · SOC-2 compliant',
    desc: 'Secure client onboarding portals, investor dashboards, and compliant lead generation infrastructure.'
  },
  {
    name: 'Logistics',
    tag: 'LOGISTICS & SUPPLY CHAIN',
    summary: 'Fleet dispatch trackers, routing algorithms & multi-hub customer SMS pipes.',
    proof: 'Sub-second fleet telemetry · Multi-hub',
    desc: 'Real-time dispatch portals, fleet route tracking systems, and automated customer SMS/WhatsApp pipelines.'
  }
];

const TESTIMONIALS_DATA = [
  {
    quote: "VedVibes built our entire platform from scratch and delivered in 6 weeks. The software runs flawlessly and saved us months of trial and error with generic agencies. As a Delhi startup, finding a partner with this level of technical craft was transformative.",
    author: "ARUNESH SHARMA",
    role: "FOUNDER, EDULAUNCH",
    location: "NEW DELHI"
  },
  {
    quote: "We were getting near-zero inquiries before VedVibes overhauled our digital stack. Within 60 days of their Google Ads and website restructure, our qualified lead volume doubled and cost-per-acquisition dropped by 65%.",
    author: "PRIYA SHARMA",
    role: "MANAGING DIRECTOR, SHARMA PROPERTIES",
    location: "GURUGRAM"
  },
  {
    quote: "What sets VedVibes apart is commercial empathy. They took the time to understand our multi-facility manufacturing workflows before writing a single line of code. The ERP saves our operations team 25+ hours every week.",
    author: "RAHUL KAPOOR",
    role: "CEO, KAPOOR INDUSTRIES",
    location: "NOIDA"
  }
];

const PROCESS_STEPS = [
  {
    numeral: 'I',
    title: 'Discovery',
    desc: 'Deep-dive inquiry into operational friction, unit economics, and growth bottlenecks before any code is written.'
  },
  {
    numeral: 'II',
    title: 'Strategy',
    desc: 'Architecture blueprint defining data models, interface contracts, conversion paths, and strict delivery milestones.'
  },
  {
    numeral: 'III',
    title: 'Build',
    desc: 'Rapid sprint development with bi-weekly production previews, transparent Git commits, and zero radio silence.'
  },
  {
    numeral: 'IV',
    title: 'Launch',
    desc: 'Hardened launch deployment with end-to-end telemetry, Core Web Vitals checks, and ad conversion verification.'
  },
  {
    numeral: 'V',
    title: 'Optimise',
    desc: 'Continuous performance audits, weekly reporting cadence, and iterative CRO compounding your commercial returns.'
  }
];

const FAQ_DATA = [
  {
    q: 'How long does a website take to build?',
    a: 'At VedVibes, a standard business website takes 3–4 weeks. Complex e-commerce stores or custom web platforms take 5–7 weeks. We provide a guaranteed delivery timeline during our discovery call before any contract is signed.'
  },
  {
    q: 'What is the cost of website development in Delhi?',
    a: 'Custom business websites start from ₹25,000. Full-scale e-commerce architectures start from ₹40,000. Retainers for dedicated SEO, Google Ads, or social media management start from ₹15,000 per month with zero long-term lock-in.'
  },
  {
    q: 'Do you serve businesses outside Delhi NCR?',
    a: 'Yes. Approximately 45% of our clients operate outside Delhi NCR—in Mumbai, Bangalore, Pune, and international markets. Our sprint cadence, video check-ins, and production staging environments are built for seamless remote collaboration.'
  },
  {
    q: 'How does our engagement begin?',
    a: 'We begin with a focused 30-minute discovery call to evaluate your current digital assets, revenue goals, and technical bottlenecks. Within 48 hours, we present a structured roadmap and fixed-price scope.'
  },
  {
    q: 'What is your pricing and contract structure?',
    a: 'We operate strictly on transparent fixed-fee project quotes or monthly performance retainers. There are zero surprise invoices, no markups on your direct ad spend, and you retain 100% intellectual property ownership from day one.'
  },
  {
    q: 'Do you offer post-launch maintenance and SLA support?',
    a: 'Every custom software build and website launch includes 30 days of complimentary post-launch warranty support. We also provide ongoing maintenance retainers covering security patches, daily backups, and sub-4-hour SLA response times.'
  }
];

const ABOUT_PILLARS = [
  {
    num: 'PILLAR 01',
    title: 'Commercial Outcome Over Vanity Metrics',
    desc: 'We judge work by verifiable commercial leverage—revenue, qualified leads, and operational hours saved—not by award submissions or meaningless impression counts.'
  },
  {
    num: 'PILLAR 02',
    title: 'Radical Architectural Transparency',
    desc: 'Zero proprietary lock-in. Full repository access, direct communication with the engineers building your product, and weekly plain-English sprint reviews.'
  },
  {
    num: 'PILLAR 03',
    title: 'Craftsmanship at Every Layer',
    desc: 'From sub-second server response times to crisp typographical hierarchy, we hold our software and design to rigorous international standards.'
  },
  {
    num: 'PILLAR 04',
    title: 'Compounding Long-Term Leverage',
    desc: 'We engineer foundations designed to compound over 5+ years, ensuring your software, search rankings, and brand equity grow more valuable each quarter.'
  }
];

declare global {
  interface Window {
    goTo?: (pg: string) => void;
    __metaTags?: HTMLMetaElement[];
    __ldJson?: HTMLScriptElement;
  }
}

export default function PrototypePage() {
  const [activePage, setActivePage] = useState('home');
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [heroFlapIndex, setHeroFlapIndex] = useState(0);
  const [expandedService, setExpandedService] = useState<number | null>(0);
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [delhiTime, setDelhiTime] = useState('DELHI --:--:-- IST');
  const [isBannerVisible, setIsBannerVisible] = useState(true);

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setDelhiTime(`DELHI ${formatted} IST`);
      } catch {
        setDelhiTime('DELHI 03:45:12 IST');
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroFlapIndex((prev) => (prev + 1) % HERO_FLAP_TEXTS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goTo = (pg: string) => {
    setActivePage(pg);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const hamBtn = document.getElementById('ham-btn');
    const mobNav = document.getElementById('mob-nav');
    if (hamBtn && mobNav) {
      hamBtn.classList.remove('open');
      mobNav.classList.remove('open');
      hamBtn.setAttribute('aria-expanded', 'false');
    }
  };

  const handleMailClientSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formElement = e.currentTarget;
    const formData = new FormData(formElement);

    const name = formData.get('name') || 'Client';
    const email = (formData.get('email') as string) || '';
    const phone = formData.get('phone') || 'Not provided';
    const service = formData.get('service') || 'Not specified';
    const budget = formData.get('budget') || 'Not specified';
    const message = formData.get('message') || 'No details provided.';

    const mailSubject = encodeURIComponent(`New Project Inquiry from ${name}`);
    const mailBody = encodeURIComponent(
      `Hello VedVibes Team,\n\n` +
      `Here are the details for my project inquiry:\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone/WhatsApp: ${phone}\n` +
      `Service Needed: ${service}\n` +
      `Budget Range: ${budget}\n\n` +
      `Project Details:\n${message}\n\n`
    );

    const domain = email.split('@')[1]?.toLowerCase();
    let composeUrl: string;

    if (domain === 'gmail.com') {
      composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=vedvibesss@gmail.com&su=${mailSubject}&body=${mailBody}`;
    } else if (domain === 'yahoo.com' || domain === 'ymail.com') {
      composeUrl = `http://compose.mail.yahoo.com/?to=vedvibesss@gmail.com&subj=${mailSubject}&body=${mailBody}`;
    } else if (domain === 'outlook.com' || domain === 'hotmail.com' || domain === 'live.com') {
      composeUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=vedvibesss@gmail.com&subject=${mailSubject}&body=${mailBody}`;
    } else {
      composeUrl = `mailto:vedvibesss@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    }

    window.open(composeUrl, '_blank');
    setSubmissionStatus('success');
    formElement.reset();

    setTimeout(() => setSubmissionStatus('idle'), 8000);
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = "VedVibes — Digital Company in Dwarka, Delhi NCR";

      const metaTags: HTMLMetaElement[] = [];
      const setMeta = (nameOrProperty: string, content: string, isProperty = false) => {
        let el = document.querySelector(isProperty ? `meta[property="${nameOrProperty}"]` : `meta[name="${nameOrProperty}"]`) as HTMLMetaElement;
        let created = false;
        if (!el) {
          el = document.createElement('meta');
          if (isProperty) {
            el.setAttribute('property', nameOrProperty);
          } else {
            el.name = nameOrProperty;
          }
          document.head.appendChild(el);
          created = true;
        }
        el.content = content;
        if (created) metaTags.push(el);
      };

      setMeta('description', "VedVibes is Delhi's full-service digital company specializing in custom software development, high-converting websites, Google Ads management, and full-stack solutions across Delhi NCR.");
      setMeta('keywords', "digital company Delhi, software development Dwarka, web developers Delhi NCR, Google ads agency Delhi, corporate website design");
      setMeta('og:title', "VedVibes", true);
      setMeta('og:description', "VedVibes is Delhi's full-service digital company specializing in custom software development, high-converting websites, Google Ads management, and full-stack solutions across Delhi NCR.", true);
      setMeta('og:image', "https://vedvibes.com/og-image.jpg", true);
      setMeta('og:url', "https://vedvibes.com", true);

      const ldJson = document.createElement('script');
      ldJson.type = 'application/ld+json';
      ldJson.id = 'vedvibes-json-ld';
      ldJson.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "VedVibes",
        "url": "https://vedvibes.com",
        "logo": "https://vedvibes.com/logo.png",
        "description": "VedVibes is Delhi's full-service digital company specializing in custom software development, high-converting websites, Google Ads management, and full-stack solutions across Delhi NCR.",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Dwarka",
          "addressRegion": "Delhi NCR",
          "postalCode": "110075",
          "addressCountry": "IN"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-88825-26355",
          "contactType": "sales",
          "areaServed": "IN",
          "availableLanguage": ["en", "hi"]
        }
      });
      document.body.appendChild(ldJson);

      window.__metaTags = metaTags;
      window.__ldJson = ldJson;
    }

    const onScroll = () => {
      const scrollHeight = document.body.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0;
      const prog = document.getElementById('prog');
      if (prog) prog.style.width = `${progress}%`;

      const nav = document.getElementById('main-nav');
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 30);

      const btt = document.getElementById('btt');
      if (btt) btt.classList.toggle('on', window.scrollY > 300);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const hamBtn = document.getElementById('ham-btn');
    const mobNav = document.getElementById('mob-nav');
    const onHamClick = () => {
      if (!hamBtn || !mobNav) return;
      const isOpen = hamBtn.classList.toggle('open');
      mobNav.classList.toggle('open', isOpen);
      hamBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    };
    if (hamBtn) hamBtn.addEventListener('click', onHamClick);

    window.goTo = goTo;
    const handleNavEvent = (e: Event) => {
      const custom = e as CustomEvent<{ page: string }>;
      if (custom.detail?.page) {
        goTo(custom.detail.page);
      }
    };
    window.addEventListener('vedvibes:navigate', handleNavEvent);

    return () => {
      if (typeof window !== 'undefined') {
        const metaTags = window.__metaTags;
        if (metaTags) {
          metaTags.forEach(el => el.parentNode?.removeChild(el));
          delete window.__metaTags;
        }
        const ldJson = window.__ldJson;
        if (ldJson && ldJson.parentNode) {
          ldJson.parentNode.removeChild(ldJson);
          delete window.__ldJson;
        }
      }
      window.removeEventListener('scroll', onScroll);
      if (hamBtn) hamBtn.removeEventListener('click', onHamClick);
      window.removeEventListener('vedvibes:navigate', handleNavEvent);
      if (typeof window !== 'undefined') {
        delete window.goTo;
      }
    };
  }, []);

  return (
    <>
      <div id="prog"></div>

      {/* Top Availability Announcement Banner */}
      <StickyBanner hideOnScroll={true} onVisibilityChange={setIsBannerVisible}>
        <div className="flex items-center justify-center gap-2 sm:gap-3 text-center">
          <span className="hidden sm:inline font-semibold">
            NOW BOOKING NEW BUILDS — FREE 30-MIN TECHNICAL &amp; GROWTH AUDIT
          </span>
          <span className="inline sm:hidden font-semibold">
            NOW BOOKING BUILDS — FREE 30-MIN AUDIT
          </span>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              goTo('contact');
            }}
            className="underline underline-offset-4 decoration-[#E8D2B5]/60 hover:decoration-[#E8D2B5] hover:text-white font-bold transition-all shrink-0 cursor-pointer"
          >
            Book Slot →
          </a>
        </div>
      </StickyBanner>

      {/* Navigation */}
      <nav
        id="main-nav"
        style={{
          top: isBannerVisible ? '36px' : '0px',
          transition: 'top 0.24s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div className="nav-in">
          <a
            className="brand-logo"
            href="#"
            onClick={(e) => { e.preventDefault(); goTo('home'); }}
            aria-label="VedVibes — Digital Company Delhi"
          >
            <BrandMonogram className="brand-logo-img" />
            <div className="brand-text">
              <span className="brand-title">VedVibes</span>
              <span className="brand-sub">DWARKA, NEW DELHI</span>
            </div>
          </a>

          <ul className="nav-links" id="nav-links">
            <li><a href="#" onClick={(e) => { e.preventDefault(); goTo('home'); }} className={activePage === 'home' ? 'active' : ''}>Home</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); goTo('services'); }} className={activePage === 'services' ? 'active' : ''}>Services</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); goTo('work'); }} className={activePage === 'work' ? 'active' : ''}>Our Work</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); goTo('about'); }} className={activePage === 'about' ? 'active' : ''}>About Us</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); goTo('contact'); }} className={activePage === 'contact' ? 'active' : ''}>Contact Us</a></li>
          </ul>

          <div className="nav-cta-d">
            <MagneticButton className="inline-block border-none [--show-color:transparent]" strength={0.3} maxDistance={18}>
              <PrimaryCta href="https://wa.me/918882526355" aria-label="Book Free Call">
                Book Free Call
              </PrimaryCta>
            </MagneticButton>
          </div>

          <button className="ham" id="ham-btn" aria-label="Toggle mobile menu" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      {/* Mobile Nav */}
      <div className="mob-nav" id="mob-nav">
        <a href="#" onClick={(e) => { e.preventDefault(); goTo('home'); }} className={activePage === 'home' ? 'active' : ''}>Home</a>
        <a href="#" onClick={(e) => { e.preventDefault(); goTo('services'); }} className={activePage === 'services' ? 'active' : ''}>Services</a>
        <a href="#" onClick={(e) => { e.preventDefault(); goTo('work'); }} className={activePage === 'work' ? 'active' : ''}>Our Work</a>
        <a href="#" onClick={(e) => { e.preventDefault(); goTo('about'); }} className={activePage === 'about' ? 'active' : ''}>About Us</a>
        <a href="#" onClick={(e) => { e.preventDefault(); goTo('contact'); }} className={activePage === 'contact' ? 'active' : ''}>Contact Us</a>
        <a href="https://wa.me/918882526355" className="mob-cta">Book Free Strategy Call</a>
      </div>

      <main>
        {/* HOME PAGE */}
        <div id="home" className={`page ${activePage === 'home' ? 'active' : ''}`}>
          {/* HERO */}
          <section className="hero" aria-label="VedVibes — Full-Service Digital Company in Delhi">
            <div className="wrap">
              <div className="hero-content">
                <h1 className="sr-only">
                  We Build Software, Apps &amp; Digital Presence That Wins — VedVibes, New Delhi
                </h1>
                <div className="hero-board-wrap relative">
                  {/* Subtle architectural registration crosshairs at the outer Hero grid corners */}
                  <span className="pointer-events-none absolute -top-3 -left-3 font-mono text-[11px] text-[rgba(28,25,23,0.32)] select-none">+</span>
                  <span className="pointer-events-none absolute -top-3 -right-3 font-mono text-[11px] text-[rgba(28,25,23,0.32)] select-none">+</span>
                  <span className="pointer-events-none absolute -bottom-3 -left-3 font-mono text-[11px] text-[rgba(28,25,23,0.32)] select-none">+</span>
                  <span className="pointer-events-none absolute -bottom-3 -right-3 font-mono text-[11px] text-[rgba(28,25,23,0.32)] select-none">+</span>

                  {/* Studio Console Frame */}
                  <div className="border border-[rgba(28,25,23,0.28)] bg-[#141210] p-2 sm:p-3 rounded-[2px] shadow-[0_20px_50px_rgba(28,25,23,0.18)]">
                    {/* Sleek hairline top status bar */}
                    <div className="flex items-center justify-between border-b border-[rgba(232,210,181,0.15)] pb-2 mb-2 sm:mb-3 font-mono text-[11px] text-[#A5A79B] tracking-wider uppercase select-none">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#590907]" />
                        <span className="text-[#E8D2B5]">VEDVIBES // STUDIO DISPLAY</span>
                      </div>
                      <div className="hidden md:block text-[10px] text-[rgba(232,210,181,0.65)]">
                        28.5921° N, 77.0432° E · DWARKA
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[#E8D2B5]">{delhiTime}</span>
                        <span className="hidden sm:inline text-[10px] text-[#A5A79B]">· OPEN FOR PROJECTS</span>
                      </div>
                    </div>

                    <TextFlippingBoard
                      text={HERO_FLAP_TEXTS[heroFlapIndex]}
                      duration={1.2}
                      sound={false}
                      className="hero-flipping-board"
                    />
                  </div>
                </div>
                <div className="hero-split-bar">
                  <p className="hero-statement">
                    We build custom software, web platforms, and digital growth engines that deliver compounding commercial leverage for businesses across India.
                  </p>
                  <div className="hero-actions">
                    <div className="hero-actions-row">
                      <MagneticButton className="inline-block border-none [--show-color:transparent]" strength={0.35} maxDistance={25}>
                        <PrimaryCta href="https://wa.me/918882526355" rel="noopener">
                          Book Free Strategy Call →
                        </PrimaryCta>
                      </MagneticButton>
                      <MagneticButton className="inline-block border-none [--show-color:transparent]" strength={0.35} maxDistance={25}>
                        <a href="#" onClick={(e) => { e.preventDefault(); goTo('work'); }} className="btn btn-hairline">View Our Work</a>
                      </MagneticButton>
                    </div>
                    <div className="hero-meta-line">
                      <Tooltip
                        content={
                          <div className="space-y-1">
                            <div className="flex items-center justify-between border-b border-[rgba(28,25,23,0.14)] pb-1">
                              <span className="font-mono text-[10px] tracking-wider text-[#44403C] uppercase">VERIFIED RECORD</span>
                              <span className="font-mono text-[9px] text-[#590907]">EST. 2019</span>
                            </div>
                            <p className="text-[12px] font-sans text-[#1C1917] leading-snug">
                              Verified track record: 4.9 / 5.0 average rating across 47+ client reviews, spanning 15+ industries since 2019.
                            </p>
                            <div className="pt-1 border-t border-[rgba(28,25,23,0.1)]">
                              <span className="font-mono text-[11px] font-semibold text-[#590907]">50+ Projects Delivered Across India</span>
                            </div>
                          </div>
                        }
                      >
                        <span className="editorial-tooltip-trigger">50+ PROJECTS</span>
                      </Tooltip>
                      {' · '}
                      <Tooltip
                        content={
                          <div className="space-y-1">
                            <div className="flex items-center justify-between border-b border-[rgba(28,25,23,0.14)] pb-1">
                              <span className="font-mono text-[10px] tracking-wider text-[#44403C] uppercase">ACCOUNTABILITY</span>
                              <span className="font-mono text-[9px] text-[#590907]">ZERO SILOS</span>
                            </div>
                            <p className="text-[12px] font-sans text-[#1C1917] leading-snug">
                              Built on weekly sprint reviews, direct platform ownership, and zero hidden agency fees.
                            </p>
                            <div className="pt-1 border-t border-[rgba(28,25,23,0.1)]">
                              <span className="font-mono text-[11px] font-semibold text-[#590907]">92% Long-Term Client Retention</span>
                            </div>
                          </div>
                        }
                      >
                        <span className="editorial-tooltip-trigger">92% RETENTION</span>
                      </Tooltip>
                      {' · EST. 2019'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SUBTLE ANGLED DELIVERABLE RIBBON */}
          <div className="deliverable-ribbon-wrap" aria-hidden="true">
            <div className="deliverable-ribbon">
              <div className="deliverable-ribbon-track">
                {[0, 1].map((copyIndex) => (
                  <span key={copyIndex} className="deliverable-ribbon-item">
                    <span>CUSTOM ERP</span>
                    <span className="deliverable-ribbon-sep">+</span>
                    <span>REACT NATIVE APPS</span>
                    <span className="deliverable-ribbon-sep">+</span>
                    <span>SHOPIFY REBUILDS</span>
                    <span className="deliverable-ribbon-sep">+</span>
                    <span>TECHNICAL SEO</span>
                    <span className="deliverable-ribbon-sep">+</span>
                    <span>PERFORMANCE MAX</span>
                    <span className="deliverable-ribbon-sep">+</span>
                    <span>FASTAPI SYSTEMS</span>
                    <span className="deliverable-ribbon-sep">+</span>
                    <span>DELHI NCR &amp; GLOBAL</span>
                    <span className="deliverable-ribbon-sep">+</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* SERVICES — INTERACTIVE EDITORIAL LEDGER */}
          <section id="sec-services" aria-label="VedVibes Core Services">
            <div className="wrap">
              <header className="asym-header">
                <div className="asym-header-left">
                  <DualWipeReveal as="h2" direction="left" duration={0.45} wipeColor="var(--wipe-cover)" accentColor="var(--wipe-accent)">
                    <EncryptedText text="One Team." revealDelayMs={25} /><br />
                    <span className="relative inline-block">
                      <EncryptedText text="Six" revealDelayMs={25} />
                      <svg
                        viewBox="0 0 80 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="absolute -bottom-2 left-0 w-full h-[8px] pointer-events-none overflow-visible"
                        aria-hidden="true"
                      >
                        <path
                          d="M2.5 8.2C22.1 4.3 46.8 3.8 77.2 6.5C52.4 8.1 27.6 9.4 5.8 10.2"
                          stroke="#590907"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>{' '}
                    <EncryptedText text="Core Services." revealDelayMs={25} />
                  </DualWipeReveal>
                </div>
                <div className="asym-header-right">
                  <span className="asym-header-tag">
                    <EncryptedText text="CAPABILITIES" revealDelayMs={35} />
                  </span>
                  <p className="asym-header-desc">
                    Custom cloud software, high-converting platforms, and measurable digital growth—engineered under unified leadership with zero agency silos.
                  </p>
                </div>
              </header>

              <div className="ledger-list" role="list">
                {SERVICES_DATA.map((svc, idx) => {
                  const isOpen = expandedService === idx;
                  return (
                    <div
                      key={svc.id}
                      className={`ledger-row ${isOpen ? 'active' : ''}`}
                      role="listitem"
                      tabIndex={0}
                      onClick={() => setExpandedService(isOpen ? null : idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setExpandedService(isOpen ? null : idx);
                        }
                      }}
                    >
                      <div className="ledger-main">
                        <span className="ledger-index">{svc.num}</span>
                        <h3 className="ledger-title">
                          <EncryptedText text={svc.title} revealDelayMs={25} />
                        </h3>
                        <p className="ledger-summary">{svc.summary}</p>
                        <span className="ledger-toggle" aria-hidden="true">
                          {isOpen ? '−' : '+'}
                        </span>
                      </div>
                      {isOpen && (
                        <div className="ledger-drawer">
                          <div className="ledger-drawer-grid">
                            <div>
                              <span className="ledger-drawer-label">
                                <EncryptedText text="CORE DELIVERABLES" revealDelayMs={30} />
                              </span>
                              <ul className="ledger-drawer-list">
                                {svc.deliverables.map((item, dIdx) => (
                                  <li key={dIdx}>{item}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <MagneticButton className="inline-block border-none [--show-color:transparent]" strength={0.35} maxDistance={20}>
                                <a
                                  href="https://wa.me/918882526355"
                                  className="btn btn-burgundy"
                                  onClick={(e) => e.stopPropagation()}
                                  target="_blank"
                                  rel="noopener"
                                >
                                  Discuss {svc.title} →
                                </a>
                              </MagneticButton>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SELECTED WORK — FULL-WIDTH PROOF STRIPS */}
          <section id="sec-work" aria-label="VedVibes Selected Work">
            <div className="wrap">
              <header className="asym-header">
                <div className="asym-header-left">
                  <DualWipeReveal as="h2" direction="left" duration={0.45} wipeColor="var(--wipe-cover)" accentColor="var(--wipe-accent)">
                    <EncryptedText text="Commercial Proof." revealDelayMs={25} /><br />
                    <EncryptedText text="Measurable Outcomes." revealDelayMs={25} />
                  </DualWipeReveal>
                </div>
                <div className="asym-header-right">
                  <span className="asym-header-tag">
                    <EncryptedText text="SELECTED WORK" revealDelayMs={35} />
                  </span>
                  <p className="asym-header-desc">
                    We measure value by compounding commercial leverage—lower acquisition costs, hours reclaimed from manual process, and high-margin conversion.
                  </p>
                </div>
              </header>

              <ScrollStackDeck />

              <div style={{ marginTop: '48px', textAlign: 'center' }}>
                <MagneticButton className="inline-block border-none [--show-color:transparent]" strength={0.35} maxDistance={20}>
                  <a href="#" onClick={(e) => { e.preventDefault(); goTo('work'); }} className="btn btn-hairline">
                    View All Six Case Studies →
                  </a>
                </MagneticButton>
              </div>
            </div>
          </section>

          {/* DELIVERY PROCESS — FULL-BLEED MUTED SAGE BAND */}
          <section className="proc-band" aria-label="Our Delivery Process">
            <div className="proc-band-inner">
              <header className="asym-header" style={{ borderTopColor: 'rgba(28, 25, 23, 0.3)' }}>
                <div className="asym-header-left">
                  <DualWipeReveal as="h2" direction="left" duration={0.45} wipeColor="var(--wipe-cover)" accentColor="var(--wipe-accent)">
                    <EncryptedText text="The 5-Step Delivery Architecture." revealDelayMs={25} />
                  </DualWipeReveal>
                </div>
                <div className="asym-header-right">
                  <span className="asym-header-tag" style={{ color: 'var(--ink-primary)' }}>
                    <EncryptedText text="METHODOLOGY" revealDelayMs={35} />
                  </span>
                  <p className="asym-header-desc" style={{ color: 'var(--ink-primary)' }}>
                    A disciplined engineering cadence that turns ambiguous operational problems into delivered, measurable systems—every single time.
                  </p>
                </div>
              </header>

              <div className="proc-grid-5">
                {PROCESS_STEPS.map((step) => (
                  <div key={step.numeral} className="proc-col">
                    <span className="proc-numeral">{step.numeral}</span>
                    <h3 className="proc-col-title">
                      <EncryptedText text={step.title} revealDelayMs={25} />
                    </h3>
                    <p className="proc-copy">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* INDUSTRIES WE SERVE — TYPOGRAPHIC HOVER DIRECTORY */}
          <section aria-label="Industries We Serve">
            <div className="wrap">
              <header className="asym-header">
                <div className="asym-header-left">
                  <DualWipeReveal as="h2" direction="left" duration={0.45} wipeColor="var(--wipe-cover)" accentColor="var(--wipe-accent)">
                    <EncryptedText text="Engineered for High-Growth Sectors." revealDelayMs={25} />
                  </DualWipeReveal>
                </div>
                <div className="asym-header-right">
                  <span className="asym-header-tag">
                    <EncryptedText text="SECTOR COVERAGE" revealDelayMs={35} />
                  </span>
                  <p className="asym-header-desc">
                    Deep vertical familiarity across mid-size commercial enterprises throughout Delhi NCR, Mumbai, and Bangalore.
                  </p>
                </div>
              </header>

              <div className="industry-directory">
                <div style={{ marginBottom: '18px' }}>
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#590907] font-semibold">
                    [ HOVER OR TAP ANY SECTOR FOR CASE DETAILS ]
                  </span>
                </div>
                <div className="industry-cloud" role="tablist">
                  {INDUSTRIES_DATA.map((ind, idx) => (
                    <React.Fragment key={ind.name}>
                      <Tooltip
                        content={
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2 border-b border-[rgba(28,25,23,0.14)] pb-1">
                              <span className="font-mono text-[10px] tracking-widest text-[#44403C] uppercase">{ind.tag}</span>
                              <span className="font-mono text-[9px] text-[#590907] uppercase font-semibold">CAPABILITY</span>
                            </div>
                            <p className="text-[12px] font-sans text-[#1C1917] leading-snug">{ind.summary}</p>
                            <div className="pt-1 border-t border-[rgba(28,25,23,0.1)] flex items-center gap-1.5">
                              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#590907]" />
                              <span className="font-mono text-[11px] font-semibold text-[#590907]">{ind.proof}</span>
                            </div>
                          </div>
                        }
                      >
                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeIndustryIdx === idx}
                          className={`industry-term ${activeIndustryIdx === idx ? 'active' : ''}`}
                          onMouseEnter={() => setActiveIndustryIdx(idx)}
                          onClick={() => setActiveIndustryIdx(idx)}
                        >
                          {ind.name}
                        </button>
                      </Tooltip>
                      {idx < INDUSTRIES_DATA.length - 1 && (
                        <span className="industry-slash" aria-hidden="true">/</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
                <div className="industry-caption-box">
                  <span className="industry-caption-prefix">
                    <EncryptedText text="COMMERCIAL CAPABILITY —" revealDelayMs={30} />
                  </span>
                  <p className="industry-caption-text">{INDUSTRIES_DATA[activeIndustryIdx].desc}</p>
                </div>
              </div>
            </div>
          </section>

          {/* CLIENT TESTIMONIALS — FULL-BLEED DEEP BURGUNDY CONTRAST BAND */}
          <section className="pullquote-band" aria-label="Client Testimonials">
            {/* Studio circular stamp */}
            <div className="absolute top-10 right-10 pointer-events-none select-none hidden lg:block -rotate-6 opacity-80" aria-hidden="true">
              <svg width="128" height="128" viewBox="0 0 128 128" fill="none">
                <circle cx="64" cy="64" r="58" stroke="rgba(232, 210, 181, 0.32)" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="64" cy="64" r="50" stroke="rgba(232, 210, 181, 0.22)" strokeWidth="1" />
                <path
                  id="stampCurve"
                  d="M 64, 64 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                  fill="none"
                />
                <text fill="rgba(232, 210, 181, 0.45)" style={{ fontFamily: 'var(--font-mono)', fontSize: '8.8px', letterSpacing: '0.19em' }}>
                  <textPath href="#stampCurve">
                    92% RETENTION · EST. 2019 · VEDVIBES ·
                  </textPath>
                </text>
                <text
                  x="64"
                  y="66"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="rgba(232, 210, 181, 0.65)"
                  style={{ fontFamily: 'var(--font-display)', fontSize: '18px' }}
                >
                  VV
                </text>
              </svg>
            </div>

            <div className="wrap relative z-10">
              <header className="asym-header">
                <div className="asym-header-left">
                  <DualWipeReveal as="h2" direction="left" duration={0.45} wipeColor="#590907" accentColor="#1C1917">
                    <EncryptedText text="Reputation Grounded in Rigor." revealDelayMs={25} />
                  </DualWipeReveal>
                </div>
                <div className="asym-header-right">
                  <span className="asym-header-tag">
                    <EncryptedText text="CLIENT TESTIMONIALS" revealDelayMs={35} />
                  </span>
                  <p className="asym-header-desc">
                    Direct observations from founders and executive directors who depend on VedVibes for mission-critical software and commercial growth.
                  </p>
                </div>
              </header>

              <div className="pullquote-wrap">
                <blockquote className="pullquote-text">
                  “{TESTIMONIALS_DATA[testimonialIdx].quote}”
                </blockquote>
                <div className="pullquote-footer">
                  <div className="pullquote-author">
                    <span className="pullquote-name">{TESTIMONIALS_DATA[testimonialIdx].author}</span>
                    <span className="pullquote-role">— {TESTIMONIALS_DATA[testimonialIdx].role} · {TESTIMONIALS_DATA[testimonialIdx].location}</span>
                  </div>
                  <div className="pullquote-controls">
                    <span className="pullquote-counter">{`0${testimonialIdx + 1} / 0${TESTIMONIALS_DATA.length}`}</span>
                    <button
                      type="button"
                      className="pullquote-btn"
                      aria-label="Previous testimonial"
                      onClick={() => setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length)}
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      className="pullquote-btn"
                      aria-label="Next testimonial"
                      onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS_DATA.length)}
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* INTERACTIVE SCOPE ESTIMATOR */}
          <ScopeEstimator id="home-scope-estimator" />

          {/* HOME BOTTOM CTA */}
          <section className="editorial-cta-strip relative overflow-hidden" aria-label="Consultation Call to Action">
            <BackgroundLines className="relative overflow-hidden bg-transparent w-full">
              <div className="wrap relative z-10">
                <div className="editorial-cta-grid">
                  <div>
                    <h2 className="editorial-cta-title">
                      <EncryptedText text="Ready to Build Something With Real Commercial Leverage?" revealDelayMs={20} />
                    </h2>
                    <p className="editorial-cta-desc">
                      Book a free 30-minute discovery consultation with VedVibes in Dwarka, New Delhi. We will analyze your operational bottlenecks, audit your digital presence, and provide an actionable technical roadmap.
                    </p>
                  </div>
                  <div className="editorial-cta-actions">
                    <div className="editorial-cta-buttons">
                      <MagneticButton className="inline-block border-none [--show-color:transparent]" strength={0.35} maxDistance={22}>
                        <PrimaryCta href="https://wa.me/918882526355" target="_blank" rel="noopener">
                          Book Free Strategy Call →
                        </PrimaryCta>
                      </MagneticButton>
                      <MagneticButton className="inline-block border-none [--show-color:transparent]" strength={0.35} maxDistance={22}>
                        <a href="#" onClick={(e) => { e.preventDefault(); goTo('contact'); }} className="btn btn-hairline">
                          Send a Message
                        </a>
                      </MagneticButton>
                    </div>
                    <div className="editorial-cta-meta">
                      +91 88825 26355 · ADMIN@VEDVIBES.COM · DWARKA, NEW DELHI
                    </div>
                  </div>
                </div>
              </div>
            </BackgroundLines>
          </section>
        </div>

        {/* ABOUT PAGE */}
        <div id="about" className={`page ${activePage === 'about' ? 'active' : ''}`}>
          <div className="wrap" style={{ paddingTop: '120px' }}>
            <header className="asym-header">
              <div className="asym-header-left">
                <DualWipeReveal as="h1" direction="left" duration={0.45} wipeColor="var(--wipe-cover)" accentColor="var(--wipe-accent)">
                  <EncryptedText text="Delhi's Digital Studio" revealDelayMs={25} /><br />
                  <EncryptedText text="Built Differently." revealDelayMs={25} />
                </DualWipeReveal>
              </div>
              <div className="asym-header-right">
                <span className="asym-header-tag">
                  <EncryptedText text="STUDIO PHILOSOPHY" revealDelayMs={35} />
                </span>
                <p className="asym-header-desc">
                  Based in{' '}
                  <Tooltip
                    content={
                      <div className="space-y-1">
                        <div className="flex items-center justify-between border-b border-[rgba(28,25,23,0.14)] pb-1">
                          <span className="font-mono text-[10px] tracking-wider text-[#44403C] uppercase">HEADQUARTERS</span>
                          <span className="font-mono text-[9px] text-[#590907]">PIN 110075</span>
                        </div>
                        <p className="text-[12px] font-sans text-[#1C1917] leading-snug">
                          HQ at PIN 110075 (Mon–Sat, 10 AM – 7 PM IST). Serving Delhi NCR in-person and Mumbai, Bangalore &amp; global clients remotely.
                        </p>
                        <div className="pt-1 border-t border-[rgba(28,25,23,0.1)]">
                          <span className="font-mono text-[11px] font-semibold text-[#590907]">Delhi NCR In-Person · Global Remote</span>
                        </div>
                      </div>
                    }
                  >
                    <span className="editorial-tooltip-trigger">Dwarka, New Delhi</span>
                  </Tooltip>
                  —VedVibes was founded on a commitment to eliminate agency bloat and deliver compounding technical and commercial leverage.
                </p>
              </div>
            </header>

            <div className="about-origin-grid">
              <div className="about-origin-col">
                <h3>
                  <EncryptedText text="From Vendor Chaos to Unified Architecture" revealDelayMs={25} />
                </h3>
                <p>
                  VedVibes was established in Dwarka on a simple observation: growing businesses were working with three or four disconnected vendors—one agency for their website, another for paid ads, a freelance developer for software, and an agency for social media.
                </p>
                <p>
                  None of those teams talked to each other. When customer acquisition costs rose or software pipelines broke, each vendor blamed the next. Budgets were burned with zero accountability.
                </p>
              </div>
              <div className="about-origin-col">
                <h3>
                  <EncryptedText text="One Studio. One Strategy. Zero Silos." revealDelayMs={25} />
                </h3>
                <p>
                  We built VedVibes to be the definitive answer for mid-size enterprises across India. A single accountable team where software engineers, performance marketers, and design craftspeople operate under one unified thesis.
                </p>
                <p>
                  Today, over{' '}
                  <Tooltip
                    content={
                      <div className="space-y-1">
                        <div className="flex items-center justify-between border-b border-[rgba(28,25,23,0.14)] pb-1">
                          <span className="font-mono text-[10px] tracking-wider text-[#44403C] uppercase">VERIFIED RECORD</span>
                          <span className="font-mono text-[9px] text-[#590907]">EST. 2019</span>
                        </div>
                        <p className="text-[12px] font-sans text-[#1C1917] leading-snug">
                          Verified track record: 4.9 / 5.0 average rating across 47+ client reviews, spanning 15+ industries since 2019.
                        </p>
                        <div className="pt-1 border-t border-[rgba(28,25,23,0.1)]">
                          <span className="font-mono text-[11px] font-semibold text-[#590907]">50+ Projects Delivered Across India</span>
                        </div>
                      </div>
                    }
                  >
                    <span className="editorial-tooltip-trigger">50+ projects</span>
                  </Tooltip>{' '}
                  run on our software and digital engines. Our{' '}
                  <Tooltip
                    content={
                      <div className="space-y-1">
                        <div className="flex items-center justify-between border-b border-[rgba(28,25,23,0.14)] pb-1">
                          <span className="font-mono text-[10px] tracking-wider text-[#44403C] uppercase">ACCOUNTABILITY</span>
                          <span className="font-mono text-[9px] text-[#590907]">ZERO SILOS</span>
                        </div>
                        <p className="text-[12px] font-sans text-[#1C1917] leading-snug">
                          Built on weekly sprint reviews, direct platform ownership, and zero hidden agency fees.
                        </p>
                        <div className="pt-1 border-t border-[rgba(28,25,23,0.1)]">
                          <span className="font-mono text-[11px] font-semibold text-[#590907]">92% Long-Term Client Retention</span>
                        </div>
                      </div>
                    }
                  >
                    <span className="editorial-tooltip-trigger">92% client retention</span>
                  </Tooltip>{' '}
                  rate reflects a fundamental truth: when you deliver compounding business outcomes, clients stay for years.
                </p>
              </div>
            </div>
          </div>

          <div className="about-milestones-band">
            <div className="wrap">
              <div className="about-milestones-grid">
                <div className="about-milestone-col">
                  <div className="about-milestone-val">2019</div>
                  <div className="about-milestone-label">FOUNDED IN DWARKA, DELHI</div>
                </div>
                <div className="about-milestone-col">
                  <div className="about-milestone-val">50+</div>
                  <div className="about-milestone-label">PROJECTS DELIVERED</div>
                </div>
                <div className="about-milestone-col">
                  <div className="about-milestone-val">15+</div>
                  <div className="about-milestone-label">COMMERCIAL SECTORS</div>
                </div>
                <div className="about-milestone-col">
                  <div className="about-milestone-val">92%</div>
                  <div className="about-milestone-label">LONG-TERM RETENTION</div>
                </div>
              </div>
            </div>
          </div>

          <div className="wrap" style={{ padding: '80px 0' }}>
            <header className="asym-header">
              <div className="asym-header-left">
                <DualWipeReveal as="h2" direction="left" duration={0.45} wipeColor="var(--wipe-cover)" accentColor="var(--wipe-accent)">
                  <EncryptedText text="Our Architectural Pillars" revealDelayMs={25} />
                </DualWipeReveal>
              </div>
              <div className="asym-header-right">
                <span className="asym-header-tag">
                  <EncryptedText text="CORE PRINCIPLES" revealDelayMs={35} />
                </span>
                <p className="asym-header-desc">
                  The foundational tenets that govern every architecture decision, sprint deliverable, and client relationship.
                </p>
              </div>
            </header>

            <div className="pillars-grid">
              {ABOUT_PILLARS.map((p) => (
                <div key={p.num} className="pillar-cell">
                  <span className="pillar-num">{p.num}</span>
                  <h3 className="pillar-title">
                    <EncryptedText text={p.title} revealDelayMs={25} />
                  </h3>
                  <p className="pillar-desc">{p.desc}</p>
                </div>
              ))}
            </div>

            <div className="editorial-cta-strip" style={{ marginTop: '80px' }}>
              <div className="editorial-cta-grid">
                <div>
                  <h2 className="editorial-cta-title">
                    <EncryptedText text="Ready to Partner With VedVibes?" revealDelayMs={20} />
                  </h2>
                  <p className="editorial-cta-desc">
                    Book a strategy consultation with our senior team. We will review your current systems and explore how our studio can accelerate your commercial goals.
                  </p>
                </div>
                <div className="editorial-cta-actions">
                  <div className="editorial-cta-buttons">
                    <MagneticButton className="inline-block border-none [--show-color:transparent]" strength={0.35} maxDistance={22}>
                      <PrimaryCta href="https://wa.me/918882526355" target="_blank" rel="noopener">
                        Book Free Call →
                      </PrimaryCta>
                    </MagneticButton>
                    <MagneticButton className="inline-block border-none [--show-color:transparent]" strength={0.35} maxDistance={22}>
                      <a href="#" onClick={(e) => { e.preventDefault(); goTo('contact'); }} className="btn btn-hairline">
                        Contact Us
                      </a>
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SERVICES PAGE */}
        <div id="services" className={`page ${activePage === 'services' ? 'active' : ''}`}>
          <div className="wrap" style={{ paddingTop: '120px' }}>
            <header className="asym-header">
              <div className="asym-header-left">
                <DualWipeReveal as="h1" direction="left" duration={0.45} wipeColor="var(--wipe-cover)" accentColor="var(--wipe-accent)">
                  <EncryptedText text="Six Services." revealDelayMs={25} /><br />
                  <EncryptedText text="One Accountable Team." revealDelayMs={25} />
                </DualWipeReveal>
              </div>
              <div className="asym-header-right">
                <span className="asym-header-tag">
                  <EncryptedText text="SERVICES DIRECTORY" revealDelayMs={35} />
                </span>
                <p className="asym-header-desc">
                  VedVibes provides end-to-end digital capability under one roof, one unified strategy, and one senior engineering point of accountability.
                </p>
              </div>
            </header>

            <div className="services-directory-list">
              {SERVICES_DATA.map((svc) => (
                <article key={svc.id} className="service-dir-row">
                  <div className="service-dir-left">
                    <span className="service-dir-num">{svc.num} / 06</span>
                    <h2 className="service-dir-title">
                      <EncryptedText text={svc.title} revealDelayMs={25} />
                    </h2>
                    <p className="service-dir-pitch">{svc.pitch}</p>
                    <div style={{ marginTop: '16px' }}>
                      <MagneticButton className="inline-block border-none [--show-color:transparent]" strength={0.35} maxDistance={20}>
                        <a
                          href="https://wa.me/918882526355"
                          className="btn btn-burgundy"
                          target="_blank"
                          rel="noopener"
                        >
                          Discuss {svc.title} →
                        </a>
                      </MagneticButton>
                    </div>
                  </div>
                  <div className="service-dir-right">
                    <span className="service-dir-deliv-label">
                      <EncryptedText text="DELIVERABLES & CAPABILITIES" revealDelayMs={30} />
                    </span>
                    <ul className="service-dir-deliv-list">
                      {svc.deliverables.map((item, dIdx) => (
                        <li key={dIdx} className="service-dir-deliv-item">{item}</li>
                      ))}
                    </ul>
                    <div className="service-dir-tech-line">
                      <span className="font-mono text-[12px] tracking-wider text-[rgba(28,25,23,0.75)] uppercase">
                        {svc.techStack.map((tech) => tech.toUpperCase()).join(' / ')}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <ScopeEstimator id="services-scope-estimator" className="mt-16" />

          <div className="wrap">
            <div className="editorial-cta-strip" style={{ marginTop: '80px' }}>
              <div className="editorial-cta-grid">
                <div>
                  <h2 className="editorial-cta-title">
                    <EncryptedText text="Not Sure Which Capability You Need?" revealDelayMs={20} />
                  </h2>
                  <p className="editorial-cta-desc">
                    Book a free discovery call. We will review your current technical and commercial setup and recommend the exact discipline that will move the needle fastest.
                  </p>
                </div>
                <div className="editorial-cta-actions">
                  <div className="editorial-cta-buttons">
                    <MagneticButton className="inline-block border-none [--show-color:transparent]" strength={0.35} maxDistance={22}>
                      <PrimaryCta href="https://wa.me/918882526355" target="_blank" rel="noopener">
                        Book Free Strategy Call →
                      </PrimaryCta>
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* WORK PAGE */}
        <div id="work" className={`page ${activePage === 'work' ? 'active' : ''}`}>
          <div className="wrap" style={{ paddingTop: '120px' }}>
            <header className="asym-header">
              <div className="asym-header-left">
                <DualWipeReveal as="h1" direction="left" duration={0.45} wipeColor="var(--wipe-cover)" accentColor="var(--wipe-accent)">
                  <EncryptedText text="Commercial Proof." revealDelayMs={25} /><br />
                  <EncryptedText text="Six Selected Studies." revealDelayMs={25} />
                </DualWipeReveal>
              </div>
              <div className="asym-header-right">
                <span className="asym-header-tag">
                  <EncryptedText text="CASE STUDIES" revealDelayMs={35} />
                </span>
                <p className="asym-header-desc">
                  Detailed records of how VedVibes engineers custom software, scales e-commerce engines, and lowers customer acquisition costs across India.
                </p>
              </div>
            </header>

            <div className="proof-strip-list">
              {CASE_STUDIES_DATA.map((study) => (
                <article key={study.id} className="proof-strip">
                  <div className="proof-metric-col">
                    <DualWipeReveal as="span" direction="up" duration={0.4} delay={0.06} wipeColor="var(--wipe-cover)" accentColor="var(--wipe-accent)">
                      <div className="proof-num">{study.metric}</div>
                    </DualWipeReveal>
                    <span className="proof-timeframe">{study.timeframe}</span>
                    <span className="proof-metric-label">{study.metricLabel}</span>
                  </div>
                  <div className="proof-desc-col">
                    <span className="proof-industry">
                      <EncryptedText text={study.industry} revealDelayMs={30} />
                    </span>
                    <h2 className="proof-title">
                      <EncryptedText text={study.title} revealDelayMs={25} />
                    </h2>
                    <div className="proof-narrative-grid">
                      <div className="proof-narrative-block">
                        <span className="proof-narrative-prefix">
                          <EncryptedText text="THE CHALLENGE" revealDelayMs={30} />
                        </span>
                        <p>{study.challenge}</p>
                      </div>
                      <div className="proof-narrative-block">
                        <span className="proof-narrative-prefix">
                          <EncryptedText text="DELIVERY & OUTCOME" revealDelayMs={30} />
                        </span>
                        <p>{study.solution}</p>
                      </div>
                    </div>
                    {['shopify', 'real-estate', 'edtech', 'manufacturing'].includes(study.id) && (
                      <div className="mt-6 pt-1">
                        <CaseStudyArtifact
                          type={toArtifactType(study.id)}
                        />
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* ENTERPRISE & NDA DOSSIER ARCHIVE */}
            <div
              className="mt-20 pt-16 border-t border-[#1C1917]/25 overflow-x-clip"
              aria-label="Enterprise and NDA Confidential Dossier"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Left Column */}
                <div className="lg:col-span-6 flex flex-col justify-center">
                  <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#590907] uppercase mb-3 block">
                    <EncryptedText text="PRIVATE ARCHIVE // RESTRICTED ACCESS" revealDelayMs={25} />
                  </span>

                  <DualWipeReveal as="h2" direction="left" duration={0.45} wipeColor="var(--wipe-cover)" accentColor="var(--wipe-accent)">
                    <span className="font-serif text-[clamp(2.1rem,3.8vw,3.1rem)] text-[#1C1917] leading-[1.12] tracking-[-0.02em] block mb-5">
                      Enterprise & NDA Work.
                    </span>
                  </DualWipeReveal>

                  <p className="font-sans text-[15px] text-[#1C1917]/85 leading-[1.65] mb-6">
                    Multi-facility ERPs, custom operations platforms, and proprietary sales pipelines cannot always be displayed in public showcases due to strict non-disclosure agreements. We routinely conduct private, blinded architecture walkthroughs and live telemetry demonstrations on discovery calls.
                  </p>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <MagneticButton className="inline-block border-none [--show-color:transparent]" strength={0.35} maxDistance={22}>
                      <PrimaryCta
                        href="https://wa.me/918882526355?text=Hi%20VedVibes,%20I%20would%20like%20to%20request%20a%20private%20walkthrough%20of%20your%20enterprise%20ERP%20and%20NDA%20work."
                        target="_blank"
                        rel="noopener"
                      >
                        Request Private Walkthrough →
                      </PrimaryCta>
                    </MagneticButton>

                    <button
                      type="button"
                      onClick={() => goTo('contact')}
                      className="font-mono text-[11px] text-[#1C1917]/70 hover:text-[#590907] transition-colors uppercase tracking-wider underline underline-offset-4 cursor-pointer"
                    >
                      Or Submit Direct Brief →
                    </button>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#1C1917]/15 flex items-center gap-6 font-mono text-[10px] text-[#1C1917]/60 uppercase">
                    <span>• 100% IP ASSIGNMENT</span>
                    <span>• STRICT NDA PROTOCOL</span>
                    <span>• NO RECURRING SEAT FEES</span>
                  </div>
                </div>

                {/* Right Column: Confidential Folder */}
                <div className="lg:col-span-6 flex justify-center w-full">
                  <ConfidentialFolder defaultOpen={false} />
                </div>
              </div>
            </div>

            <div className="editorial-cta-strip" style={{ marginTop: '80px' }}>
              <div className="editorial-cta-grid">
                <div>
                  <h2 className="editorial-cta-title">
                    <EncryptedText text="Ready to Be Our Next Delhi Success Record?" revealDelayMs={20} />
                  </h2>
                  <p className="editorial-cta-desc">
                    Book a strategy consultation. We will discuss your commercial objectives and formulate a precise execution plan.
                  </p>
                </div>
                <div className="editorial-cta-actions">
                  <div className="editorial-cta-buttons">
                    <MagneticButton className="inline-block border-none [--show-color:transparent]" strength={0.35} maxDistance={22}>
                      <PrimaryCta href="https://wa.me/918882526355" target="_blank" rel="noopener">
                        Book Free Strategy Call →
                      </PrimaryCta>
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CONTACT PAGE */}
        <div id="contact" className={`page ${activePage === 'contact' ? 'active' : ''}`}>
          <div className="wrap" style={{ paddingTop: '120px' }}>
            <header className="asym-header">
              <div className="asym-header-left">
                <DualWipeReveal as="h1" direction="left" duration={0.45} wipeColor="var(--wipe-cover)" accentColor="var(--wipe-accent)">
                  <EncryptedText text="Start a Project." revealDelayMs={25} />
                </DualWipeReveal>
              </div>
              <div className="asym-header-right">
                <span className="asym-header-tag">
                  <EncryptedText text="DIRECT INQUIRY" revealDelayMs={35} />
                </span>
                <p className="asym-header-desc">
                  Tell us about your project requirements or operational challenges. We review every inquiry and respond with a structured assessment within 24 hours.
                </p>
              </div>
            </header>

            <div className="contact-split-grid">
              <div>
                <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '22px', fontWeight: 600, marginBottom: '24px', color: 'var(--ink-primary)' }}>
                  <EncryptedText text="Submit Inquiry" revealDelayMs={25} />
                </h3>
                <form id="cf" onSubmit={handleMailClientSubmit} noValidate>
                  <div className="fr">
                    <div className="fg">
                      <label htmlFor="fn">Your Name *</label>
                      <input type="text" id="fn" name="name" placeholder="Rahul Sharma" required autoComplete="name" />
                    </div>
                    <div className="fg">
                      <label htmlFor="fc-co">Company Name</label>
                      <input type="text" id="fc-co" name="company" placeholder="Your Enterprise Ltd." autoComplete="organization" />
                    </div>
                  </div>
                  <div className="fr">
                    <div className="fg">
                      <label htmlFor="fe">Email Address *</label>
                      <input type="email" id="fe" name="email" placeholder="rahul@company.com" required autoComplete="email" />
                    </div>
                    <div className="fg">
                      <label htmlFor="fp">Phone / WhatsApp</label>
                      <input type="tel" id="fp" name="phone" placeholder="+91 98765 43210" autoComplete="tel" />
                    </div>
                  </div>
                  <div className="fg">
                    <label htmlFor="fsv">Service Needed</label>
                    <select id="fsv" name="service" defaultValue="">
                      <option value="" disabled>Select a service...</option>
                      <option>Custom Software Development</option>
                      <option>Mobile App Development</option>
                      <option>Websites &amp; E-Commerce</option>
                      <option>Search Engine Optimization</option>
                      <option>Google Ads Management</option>
                      <option>Social Media Management</option>
                      <option>Multiple Services / Comprehensive Overhaul</option>
                    </select>
                  </div>
                  <div className="fg">
                    <label htmlFor="fm">Project Brief &amp; Operational Challenge *</label>
                    <textarea
                      id="fm"
                      name="message"
                      placeholder="What are you aiming to build? What are the key bottlenecks in your current digital or software operations?"
                      required
                    ></textarea>
                  </div>
                  <div className="fg">
                    <label htmlFor="fb-r">Budget Range</label>
                    <select id="fb-r" name="budget" defaultValue="">
                      <option value="" disabled>Select budget range...</option>
                      <option>₹15,000 – ₹30,000 / month</option>
                      <option>₹30,000 – ₹60,000 / month</option>
                      <option>₹60,000 – ₹1,00,000 / month</option>
                      <option>₹1,00,000+ / month</option>
                      <option>Fixed-price custom build</option>
                    </select>
                  </div>
                  <MagneticButton className="block border-none [--show-color:transparent]" strength={0.25} maxDistance={15} style={{ width: '100%' }}>
                    <PrimaryCta type="submit" id="sbtn" fullWidth>
                      Send Message →
                    </PrimaryCta>
                  </MagneticButton>
                  {submissionStatus === 'success' && (
                    <div id="form-success-banner" className="form-success-msg">
                      A compose window has opened to transmit your inquiry directly to our engineering directors. We will review and reply within 24 hours.
                    </div>
                  )}
                </form>
              </div>

              <div>
                <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '22px', fontWeight: 600, marginBottom: '24px', color: 'var(--ink-primary)' }}>
                  <EncryptedText text="Direct Contact" revealDelayMs={25} />
                </h3>
                <div className="contact-meta-group">
                  <div className="contact-meta-item">
                    <span className="contact-meta-label">DIRECT PHONE / WHATSAPP</span>
                    <div className="contact-meta-val">
                      <a href="tel:+918882526355">+91 88825 26355</a>
                    </div>
                    <span className="ci-note">Monday–Saturday, 10:00 to 19:00 IST</span>
                  </div>
                  <div className="contact-meta-item">
                    <span className="contact-meta-label">EMAIL</span>
                    <div className="contact-meta-val">
                      <a href="mailto:admin@vedvibes.com">admin@vedvibes.com</a>
                    </div>
                    <span className="ci-note">Initial review within 24 hours</span>
                  </div>
                  <div className="contact-meta-item">
                    <span className="contact-meta-label">LOCATION</span>
                    <div className="contact-meta-val">
                      Dwarka, New Delhi — 110075
                    </div>
                    <span className="ci-note">Serving clients across Delhi NCR, Mumbai, Bangalore &amp; globally</span>
                  </div>
                </div>

                <div className="faq-editorial-section">
                  <h3>
                    <EncryptedText text="Frequently Asked Questions" revealDelayMs={25} />
                  </h3>
                  <div className="faq-editorial-list" role="region" aria-label="Frequently Asked Questions">
                    {FAQ_DATA.map((faq, fIdx) => {
                      const isFaqOpen = openFaqIdx === fIdx;
                      return (
                        <div key={fIdx} className="faq-editorial-item">
                          <button
                            type="button"
                            className="faq-editorial-q"
                            aria-expanded={isFaqOpen}
                            onClick={() => setOpenFaqIdx(isFaqOpen ? null : fIdx)}
                          >
                            <span>{faq.q}</span>
                            <span className="faq-editorial-toggle" aria-hidden="true">
                              {isFaqOpen ? '−' : '+'}
                            </span>
                          </button>
                          {isFaqOpen && (
                            <div className="faq-editorial-a">
                              <p>{faq.a}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer itemScope itemType="https://schema.org/WPFooter">
        <div className="wrap">
          <div className="fg-grid">
            <div>
              <a href="#" className="brand-logo" onClick={(e) => { e.preventDefault(); goTo('home'); }} aria-label="VedVibes Digital Company Delhi">
                <BrandMonogram className="brand-logo-img" />
                <div className="brand-text">
                  <span className="brand-title">VedVibes</span>
                  <span className="brand-sub">DWARKA, NEW DELHI</span>
                </div>
              </a>
              <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: '1.75', maxWidth: '280px', margin: '14px 0 22px' }}>
                Full-service digital company in Dwarka, New Delhi — custom software, apps, websites, SEO, Google Ads and social media for mid-size businesses across India.
              </p>
              <div className="f-soc" aria-label="Social media links">
                <a href="https://www.instagram.com/vednvibes/" className="s-btn" aria-label="Instagram" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="https://www.linkedin.com/company/vedvibes" className="s-btn" aria-label="LinkedIn" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0h.003z"/></svg>
                </a>
                <a href="https://www.youtube.com/@Vednvibes" className="s-btn" aria-label="YouTube" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24"><path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>
                </a>
                <a href="https://www.facebook.com/profile.php?id=61580603071655" className="s-btn" aria-label="Facebook" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="https://wa.me/918882526355" className="s-btn" aria-label="WhatsApp" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                </a>
              </div>
            </div>
            <div className="fc">
              <h5>
                <EncryptedText text="Services" revealDelayMs={30} />
              </h5>
              <ul>
                <li><a href="#" onClick={(e) => { e.preventDefault(); goTo('services'); }}>Custom Software Delhi</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); goTo('services'); }}>Mobile App Dev</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); goTo('services'); }}>Website Development</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); goTo('services'); }}>SEO Services Delhi</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); goTo('services'); }}>Google Ads Delhi</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); goTo('services'); }}>Social Media</a></li>
              </ul>
            </div>
            <div className="fc">
              <h5>
                <EncryptedText text="Company" revealDelayMs={30} />
              </h5>
              <ul>
                <li><a href="#" onClick={(e) => { e.preventDefault(); goTo('about'); }}>About Us</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); goTo('work'); }}>Case Studies</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); goTo('contact'); }}>Contact Us</a></li>
              </ul>
            </div>
            <div className="fc">
              <h5>
                <EncryptedText text="Contact" revealDelayMs={30} />
              </h5>
              <ul>
                <li><a href="tel:+918882526355">+91 88825 26355</a></li>
                <li><a href="mailto:admin@vedvibes.com">admin@vedvibes.com</a></li>
                <li><a href="https://wa.me/918882526355">WhatsApp Us</a></li>
                <li>Dwarka, New Delhi</li>
              </ul>
            </div>
          </div>

          {/* GIANT EDITORIAL SIGNATURE WORDMARK */}
          <div className="w-full border-t border-[rgba(28,25,23,0.18)] pt-6 pb-2 my-2">
            <div className="h-28 sm:h-40 md:h-52 w-full overflow-hidden flex items-center justify-center">
              <TextHoverEffect text="VEDVIBES" />
            </div>
          </div>

          <div className="fb">
            <span>© 2026 VedVibes Digital Company, Dwarka, New Delhi. All rights reserved.</span>
            <div style={{ display: 'flex', gap: '20px' }}>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms</a>
              <a href="#">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>

      {/* STUDIO COLLAPSIBLE SIDEBAR */}
      <StudioSidebar activePage={activePage} onNavigate={goTo} />


      {/* FLOATING WHATSAPP */}
      <div className="wa-f">
        <div className="wa-tip">Chat on WhatsApp</div>
        <a href="https://wa.me/918882526355" className="wa-btn" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
          <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
        </a>
      </div>

      {/* BACK TO TOP */}
      <button id="btt" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
        <svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15" /></svg>
      </button>
    </>
  );
}
