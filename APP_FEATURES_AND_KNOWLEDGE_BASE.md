# VEDVIBES APP: COMPLETE FEATURE MATRIX, UI/UX INVENTORY & AI CHATBOT KNOWLEDGE BASE

> **Document Purpose:** This document is the single source of truth for the VedVibes application. It contains an exhaustive inventory of every page, section, interactive button, form element, workflow, company fact, pricing guideline, case study, and technical implementation detail. It is formatted to serve both as a development blueprint and as a direct knowledge base feed to train/ground the upcoming **AI Chatbot feature**.

---

## 1. EXECUTIVE APPLICATION PROFILE & METADATA

| Attribute | Official Specification |
| :--- | :--- |
| **Brand Name** | **VedVibes** (Legal: VedVibes Digital Agency / Digital Company) |
| **Entity Type** | Full-Service Digital Company & Agency |
| **Founding Year** | 2019 (5+ years in business) |
| **Headquarters** | Dwarka, New Delhi — 110075, Delhi NCR, India |
| **Geo Coordinates** | Latitude: `28.5921`, Longitude: `77.0432` |
| **Primary Domain** | `https://vedvibes.com` |
| **Official Phone / WhatsApp** | `+91 88825 26355` (`https://wa.me/918882526355`) |
| **Official Inquiries Email** | `admin@vedvibes.com` (and `sales@vedvibes.com`) |
| **Web Compose Destination** | `vedvibesss@gmail.com` |
| **Hours of Operation** | Monday to Saturday: `10:00 AM – 7:00 PM IST` (Sunday: Closed) |
| **Inquiry Response SLA** | Guaranteed response within **24 hours** |
| **Verified Track Record** | **50+ Projects Delivered**, **92% Client Retention Rate**, **15+ Industries Served** |
| **Customer Rating** | **4.9 / 5.0** (Based on 47+ client reviews across Delhi NCR & India) |
| **Geographic Coverage** | Primary: Dwarka, New Delhi, Gurugram, Noida (Delhi NCR). Secondary: Mumbai, Bangalore, Pan-India & Global Remote. |
| **Currencies Accepted** | INR (₹) |
| **Payment Modes Supported**| UPI, Bank Wire / NEFT / IMPS, Credit Card, Razorpay, Stripe, Cash |
| **Application Tech Stack** | React 19, TypeScript, Vite 8, Tailwind CSS 4, React Router DOM 7, Tauri v2 (Desktop packaging), Canvas API, HTML5/CSS3. |

---

## 2. BRAND POSITIONING & CORE VALUE PROPOSITION

### Slogan & Core Messaging
- **Primary Hero Headline:** *"We Build Software, Apps & Digital Presence That Wins"*
- **Primary Tagline / Subtitle:** *"Best Digital Company in Dwarka, New Delhi · 50+ Projects Delivered"*
- **Core Value Proposition:** Most growing companies in India waste budgets coordinating between 3 to 4 disconnected agencies (one for website, one for ads, one for social, one for software). VedVibes provides **one unified team, one integrated strategy, and single-point accountability** across your entire digital stack.

### 4 Foundational Pillars (What We Stand For)
1. **Client Success First:** Client revenue, leads, and operational efficiency are our only KPIs. Every decision is measured against creating tangible business value.
2. **Radical Transparency:** No hidden fees, no tech jargon. Weekly sprint reviews, direct account access, and honest plain-English conversations.
3. **Excellence in Craft:** Obsession with clean code, responsive UX, sub-second load times, and high-converting copy.
4. **Long-Term Compounding:** Building extensible software architectures and organic SEO assets that grow in enterprise value over time.

---

## 3. GLOBAL UI ARCHITECTURE, CONTROLS & INTERACTIVE SYSTEMS

The frontend is built as a lightning-fast single-page application (SPA) with smooth tabbed switching (`home`, `services`, `work`, `about`, `contact`), full viewport control, and custom animated micro-interactions.

### 3.1 Preloader (`#preloader`)
- **Visuals:** Centered high-resolution VedVibes Monogram / SVG Logo with an elegant horizontal gold progress loader bar.
- **Behavior:** Runs on cold reload; automatically fades out after `1950ms` (`preloader.classList.add('out')`).
- **Triggers:** Triggers the Hero title word-by-word reveal and the numeric counter animations upon dismissal.

### 3.2 Scroll Progress Indicator (`#prog`)
- **Element:** Fixed 2px bar at `top: 0, left: 0`, z-index 9999.
- **Styling:** Linear gradient `#C9A253` to `#DDB96A`.
- **Logic:** Calculates `window.scrollY / (scrollHeight - innerHeight) * 100%` in real-time.

### 3.3 Custom Cursor Engine (`#cdot` & `#cring`)
- **Inner Dot (`#cdot`):** 7px solid gold circle tracking exact mouse coordinates (`mx, my`).
- **Outer Ring (`#cring`):** 30px ring with lerp interpolation (`rx += (mx - rx) * 0.11`) for fluid spring physics.
- **Hover Reaction:** On hovering interactive elements (`a`, `button`, `.card`), the ring expands to `46px` with border color `rgba(201,162,83, 0.7)`. Resets to `30px` on mouse leave.

### 3.4 Dynamic Brand Logo Engine & 3D Animation Matrix
- **Automated Background Transparency Engine:** On component mount, the logo (`brandLogo`) is drawn into an offscreen HTML5 `<canvas>`. An image processor scans every pixel; any dark background RGB under 45 is stripped to full alpha transparency (`alpha = 0`), creating a crisp, transparent logo asset on the dark background.
- **3D Interactive Animation Matrix (`creativeEffects`):**
  - Includes 9 custom physics effects:
    1. `flip-y` (360° Y-axis rotation)
    2. `flip-x` (360° X-axis rotation)
    3. `flip-diagonal` (Combined X & Y 180° flip)
    4. `flip-overshoot` (Over-rotating to 390° before settling at 360°)
    5. `logo-effect-pulse-glow` (Scale to 1.12 with gold drop-shadow glow)
    6. `logo-effect-elastic-pop` (Elastic squash & bounce)
    7. `logo-effect-barrel-roll` (Complete 360° spin with scale dip)
    8. `logo-effect-glitch-twist` (Hue-shift glitch and skew distortion)
    9. `logo-effect-shutter-zoom` (Cinematic horizontal and vertical zoom pulse)
- **Automatic 8-Second Loop:** Every 8 seconds, the logo plays a random movement effect from the matrix, triggers an automatic text reveal banner displaying **"Ved" (White) + "Vibes" (Gold)** and sub-tag **"DIGITAL COMPANY - DELHI"**, maintains visibility for 3.5 seconds, then gracefully returns to the monogram.
- **Mouse Hover Interaction:** Hovering the logo immediately triggers a random animation effect. Clicking the logo navigates to `'home'`.

### 3.5 Global Header / Navigation Bar (`#main-nav`)
- **Scroll Behavior:** Adds `.scrolled` glassmorphism class when scrolled down > 30px.
- **Desktop Nav Links (`.nav-links`):**
  - `Home` (`onClick -> goTo('home')`)
  - `Services` (`onClick -> goTo('services')`)
  - `Our Work` (`onClick -> goTo('work')`)
  - `About Us` (`onClick -> goTo('about')`)
  - `Contact Us` (`onClick -> goTo('contact')`)
- **Nav CTA Button:**
  - Label: `"Book Free Call →"`
  - Target: Opens WhatsApp chat (`https://wa.me/918882526355`).
- **Mobile Hamburger Toggle (`#ham-btn`):**
  - Three-bar animated hamburger. Toggles `.open` on `#ham-btn` and `#mob-nav` with `aria-expanded` synchronization.
- **Mobile Drawer Menu (`#mob-nav`):**
  - Vertically stacked links: Home, Services, Our Work, About Us, Contact Us.
  - Mobile Call-To-Action Button: `"📲 Book Free Strategy Call"` (Direct WhatsApp link). Automatically closes menu when any navigation link is pressed.

### 3.6 Floating WhatsApp Quick-Chat (`.wa-f`)
- **Location:** Fixed bottom-right corner.
- **Elements:**
  - Pulsing radar wave animation (`.wa-pulse`).
  - Tooltip bubble: `"Chat on WhatsApp"`.
  - SVG WhatsApp icon button linking to `https://wa.me/918882526355`.

### 3.7 Back-To-Top Button (`#btt`)
- **Location:** Fixed bottom-right (adjacent to WhatsApp).
- **Behavior:** Appears with `.on` class when user scrolls down > 300px.
- **Action:** Smooth scrolls window back to top (`window.scrollTo({ top: 0, behavior: 'smooth' })`).

---

## 4. DETAILED PAGE-BY-PAGE SPECIFICATION & BUTTON DIRECTORY

### PAGE 1: HOME PAGE (`#home`)

#### 1. Hero Section
- **Pill Badge:** `"Best Digital Company in Dwarka, New Delhi · 50+ Projects Delivered"`
- **Animated Headline (`#hero-h1`):** Dynamically rendered with staggered word spans: `"We Build Software, Apps & Digital Presence That Wins"`.
- **Intro Paragraph:** Explains end-to-end full-stack digital services for mid-size companies in Delhi NCR, Mumbai & Bangalore.
- **Action Buttons:**
  - Button 1 (Primary Gold): `"Book Free Strategy Call →"` -> Links to WhatsApp.
  - Button 2 (Outline): `"View Our Work"` -> Smoothly switches active tab to `Our Work`.
- **Animated Statistics Counters (1800ms ease-out count-up):**
  - `50+` Projects Delivered
  - `5+` Years in Delhi
  - `92%` Client Retention
  - `15+` Industries Served
- **Visuals:** Floating particles, hero workspace image (`heroWorkspace`), glowing ambient light orbs (`.hg1`, `.hg2`), and animated scroll-down indicator.

#### 2. Trust Bar (Client Marquee)
- **Component:** Continuous smooth auto-scrolling ticker of enterprise and startup clients:
  - `NEXGEN CORP`
  - `URBANMART`
  - `BRIGHTPATH EDU`
  - `TECHLEAP SOLUTIONS`
  - `GROWFAST VENTURES`
  - `INDIABUILD GROUP`
  - `PINNACLE REALTY`
  - `MEDICO HEALTH`

#### 3. Services Grid Preview (Section 01)
- **Header:** `"01" | "Digital Company Services in Delhi" | "One Digital Company in Delhi. Six Powerful Services."`
- **6 Service Cards:**
  1. *Custom Software Development Delhi* (⚙️) — ERP Systems, CRM, Automation, API Integration.
  2. *Mobile App Development Delhi* (📱) — iOS & Android, React Native, Flutter, UI/UX.
  3. *Website Development Dwarka Delhi* (🌐) — WordPress, E-Commerce, Landing Pages, Shopify.
  4. *SEO Company in Delhi NCR* (🔍) — On-Page SEO, Technical SEO, Link Building, Local SEO.
  5. *Google Ads Management Delhi* (📊) — Search Ads, Display, Performance Max, Retargeting.
  6. *Social Media Management Delhi* (📣) — Instagram, Reels, Meta Ads, YouTube.

#### 4. Case Studies Preview (Section 02)
- **Header:** `"02" | "Results We've Delivered" | "Real Projects. Real Results."`
- **3 Featured Outcome Cards:**
  - *Shopify Store Scaling (Fashion Brand · Delhi NCR):* `3.2x Traffic Growth` in `90 Days`.
  - *Lead Generation System (Property Firm · Gurugram):* `65% Lower Cost/Lead` in `45 Days`.
  - *Mobile App for Coaching Platform (EdTech · Delhi):* `500+ Students Onboarded` in `60 Days`.
- **Button:** `"View All Case Studies →"` -> Switches to `Our Work` page.

#### 5. Delivery Process (Section 03)
- **Header:** `"03" | "How We Work" | "Our 5-Step Delivery Process"`
- **5 Sequential Steps:**
  - `01. Discovery:` Deep dive into client operations, requirements, and competitive gaps.
  - `02. Strategy:` Scope architecture, milestone timeline, deliverables, and measurable KPIs.
  - `03. Build:` Sprint cycles with weekly check-ins and staging environment demos.
  - `04. Launch:` Deployment, tracking setup, analytics validation, and zero-downtime go-live.
  - `05. Optimise:` Ongoing monthly audits, speed tuning, conversion rate optimization (CRO), and scaling.

#### 6. Why Choose VedVibes (Section 04)
- **Header:** `"04" | "Why Choose VedVibes" | "What Makes Us Delhi's Best"`
- **4 Value Props:**
  - `01. Full-Stack Capability:` Software, apps, web, SEO, ads, social under one roof.
  - `02. Results First:` Strict KPI orientation with transparent weekly tracking.
  - `03. Fast Delivery:` 4–6 week typical delivery cycle for standard projects.
  - `04. Transparent:` Zero hidden costs, direct platform ownership, plain English.

#### 7. Industries We Serve (Section 05)
- **Header:** `"05" | "Industries We Serve Across India" | "Built for Mid-Size Businesses"`
- **8 Vertical Chips:**
  - 🏪 E-Commerce & Retail
  - 🏠 Real Estate Delhi NCR
  - 🎓 Education & EdTech
  - 🏥 Healthcare & Clinics
  - 🏭 Manufacturing & Industrial
  - 🍽️ Food, Beverage & Restaurants
  - 💼 Professional & Financial Services
  - 🚚 Logistics & Supply Chain

#### 8. Client Testimonials (Section 06)
- **Header:** `"06" | "Client Reviews" | "Trusted by Companies Across India"`
- **3 Verified Client Endorsements:**
  1. **Arunesh Sharma (Founder, EduLaunch · Delhi):** ★★★★★
     *"VedVibes built our entire platform from scratch and delivered in 6 weeks. The quality was exceptional — the app works flawlessly. As a Delhi-based startup, finding a reliable software partner was tough until VedVibes."*
  2. **Priya Sharma (Managing Director, Sharma Properties · Gurugram):** ★★★★★
     *"We were getting almost no leads before VedVibes stepped in. They redesigned everything, launched Google Ads, and within 60 days our inquiry volume had doubled. Best digital company in Delhi NCR we've worked with."*
  3. **Rahul Kapoor (CEO, Kapoor Industries · Noida):** ★★★★★
     *"What impressed me most was how they understood our business before proposing anything. The custom CRM saves us 20+ hours per week. Genuinely the best software development company in Delhi we've ever worked with."*

#### 9. Home Bottom Call-To-Action
- **Heading:** `"Ready to Build Something That Wins Clients?"`
- **Buttons:**
  - `"Book Free Strategy Call →"` -> Direct WhatsApp link.
  - `"Send a Message"` -> Switches to `Contact Us` page.
- **Direct Contact Badges:** 📞 `+91 88825 26355` · 📧 `admin@vedvibes.com` · 📍 Dwarka, New Delhi.

---

### PAGE 2: SERVICES PAGE (`#services`)

Detailed specifications, feature matrices, and conversion actions for all 6 core services:

#### Service 1: Custom Software Development Delhi
- **Core Pitch:** Off-the-shelf tools force businesses to alter their processes. VedVibes engineers tailor-made ERPs, CRMs, and internal automation platforms built specifically around your team's workflow.
- **Scope & Deliverables:**
  - Custom ERP & enterprise resource management systems.
  - CRM platforms with automated pipeline workflows & lead capture.
  - Third-party REST/GraphQL API integrations & webhook automation.
  - Internal employee portals, payroll, and productivity tools.
  - Legacy desktop/Excel workflow modernization to cloud-native platforms.
  - Real-time BI dashboards and customized reporting engines.
- **Button:** `"Discuss Your Software →"` (Opens WhatsApp with prefilled intent).

#### Service 2: Mobile App Development Delhi NCR
- **Core Pitch:** High-performance, beautifully designed native and hybrid mobile apps for iOS and Android, handling everything from user journey wireframing to App Store publishing.
- **Scope & Deliverables:**
  - Native iOS (Swift) & Android (Kotlin) or cross-platform (React Native / Flutter).
  - High-fidelity UI/UX design with interactive prototypes in Figma.
  - Scalable backend APIs, serverless infrastructure, and cloud databases.
  - Secure payment gateway integration (Razorpay, Stripe, UPI).
  - Push notification campaigns, user authentication, and real-time analytics.
  - End-to-end App Store & Google Play Store submission & compliance.
- **Button:** `"Discuss Your App →"` (Opens WhatsApp).

#### Service 3: Website Development Dwarka Delhi
- **Core Pitch:** A corporate website must be your #1 sales generator. VedVibes crafts blazing-fast, mobile-responsive, SEO-first websites built to convert visitors into paying clients.
- **Scope & Deliverables:**
  - Custom WordPress theme design & engineering (clean code, zero bloat).
  - E-Commerce stores with WooCommerce or Shopify with instant checkout flows.
  - High-conversion PPC landing pages designed for Google/Meta ads.
  - Google Core Web Vitals optimization (90+ mobile/desktop speed scores).
  - On-page technical SEO, schema markup, and meta tags configured from day one.
  - Ongoing security hardening, malware protection, and automated backups.
- **Button:** `"Get Website Quote →"` (Opens WhatsApp).

#### Service 4: SEO Services Delhi NCR
- **Core Pitch:** Sustainable Google Page 1 rankings that generate qualified organic traffic and inbound leads without ad spend dependency.
- **Scope & Deliverables:**
  - In-depth keyword research, search intent mapping, and competitor gap audits.
  - Technical SEO: crawl budget optimization, indexation, sitemaps, structured data.
  - On-page content optimization: meta titles, descriptions, headers, internal links.
  - High-authority white-hat link acquisition and digital PR.
  - Local SEO & Google Business Profile (GBP) map pack ranking in Delhi NCR.
  - Transparent monthly ranking reports and Google Search Console analysis.
- **Button:** `"Get Free SEO Audit →"` (Opens WhatsApp).

#### Service 5: Google Ads Management Delhi
- **Core Pitch:** Stop burning ad budget on low-intent clicks. Data-driven Pay-Per-Click campaigns configured with bulletproof conversion tracking to deliver maximum return on ad spend (ROAS).
- **Scope & Deliverables:**
  - Google Search Ads, Google Display Network, Shopping Ads & Performance Max (PMax).
  - Multi-channel conversion tracking (phone calls, WhatsApp clicks, forms, sales).
  - Negative keyword management to eliminate wasteful search queries.
  - Continuous split testing (A/B testing) for headlines, descriptions, and landing pages.
  - Audience retargeting to re-engage warm site visitors.
  - Weekly ROAS/CPA performance reporting and monthly strategic consultation.
- **Button:** `"Audit My Google Ads →"` (Opens WhatsApp).

#### Service 6: Social Media Management Delhi
- **Core Pitch:** Social media that builds genuine brand authority and drives qualified commercial inquiries, moving beyond vanity metrics.
- **Scope & Deliverables:**
  - Monthly content calendar, brand tone curation, and trend analysis.
  - Viral short-form video scripting, professional shooting guidance, and reel editing.
  - Bespoke graphic design for carousels, infographics, and daily stories.
  - Active community management: comment moderation and DM inquiry triage.
  - Paid Meta Ads (Instagram & Facebook) for lead generation and brand awareness.
  - Monthly engagement analytics, reach reports, and growth reviews.
- **Button:** `"Discuss Social Media →"` (Opens WhatsApp).

#### Services Bottom Call-To-Action
- **Heading:** `"Not Sure Which Service You Need?"`
- **Subtitle:** *"Book a free call with VedVibes and we'll tell you exactly which service will move the needle most for your business right now."*
- **Button:** `"Book Free Strategy Call →"` (Opens WhatsApp).

---

### PAGE 3: OUR WORK / CASE STUDIES (`#work`)

Comprehensive real-world case studies demonstrating problems, solutions, and measurable business outcomes:

| Project / Client | Industry & Region | The Challenge | The VedVibes Solution | Measured Outcome | Timeframe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Shopify Store Rebuild & SEO** | Fashion & E-Commerce (Delhi NCR) | Outdated slow theme, near-zero organic search presence, Google Ads running without proper conversion tracking. | Modern custom Shopify rebuild, comprehensive technical SEO, catalog restructuring, and Google Shopping setup with remarketing. | **+320% (3.2x) Organic Traffic Growth** | 90 Days |
| **2. Lead Generation System** | Real Estate (Gurugram) | Skyrocketing Meta Ads cost per lead, no centralized CRM, manual follow-up resulting in lost high-ticket buyer leads. | Custom conversion-optimized landing page, CRM integration, high-intent Google Search Ads, and automated WhatsApp nurturing sequences. | **65% Lower Cost Per Lead; First Lead in 45 Days** | 45 Days |
| **3. Mobile App for Coaching Platform** | EdTech (Delhi) | Managing live classes over fragmented Zoom links with no mobile app, zero student progression tracking, and manual payment drop-offs. | Custom cross-platform iOS & Android mobile application with in-app video streaming, interactive quizzes, automated progress analytics, and Razorpay payment gateway. | **500+ Paying Students Onboarded** | 60 Days (Build to Launch) |
| **4. Custom Enterprise ERP System** | Manufacturing (Noida) | Operating 3 factory facilities on manual Excel sheets, causing delayed inventory reconciliation, invoice errors, and 25+ lost staff hours/week. | Bespoke cloud ERP with multi-facility inventory tracking, automated dispatch orders, instant GST invoicing, role-based employee access, and executive BI dashboard. | **25 Hours Saved/Week; 0 Invoicing Errors Since Launch** | Full Deployment in 8 Weeks |
| **5. Digital Presence & Local SEO** | Healthcare & Specialized Clinic (Delhi) | Brand-new clinic with zero online footprint; local patients searching on Google were choosing competitor clinics. | Fast, mobile-first website with automated appointment booking, Google Business Profile Local SEO optimization, and local geo-fenced Google Ads. | **Ranked Page 1 Google in 60 Days; 2x Monthly Patient Bookings** | 60 Days |
| **6. Social Media & Reels Growth** | Food, Beverage & Dining (Delhi) | Stagnant at 800 Instagram followers for 2 years despite top food quality, excellent ambiance, and 5-star Google reviews. | Complete visual rebrand, weekly high-production viral Reels production, daily interactive stories, Meta local footfall ads, and food influencer collaborations. | **Grew to 4.8k Active Followers; 12x Engagement Rate** | 6 Months |

- **Work Page Bottom CTA:** `"Ready to Be Our Next Delhi Success Story?"`
- **Button:** `"Book Free Strategy Call →"` (Opens WhatsApp).

---

### PAGE 4: ABOUT US PAGE (`#about`)

#### Company Origin Story
VedVibes was founded in 2019 in Dwarka, New Delhi out of frustration with the prevailing agency model in India. Mid-size companies were forced to hire different vendors for web design, digital marketing, mobile apps, and custom software. These vendors worked in silos, passed blame when campaigns underperformed, and lacked unified accountability.

VedVibes created a modern digital firm where software engineers, UX designers, performance marketers, and SEO specialists collaborate under one roof. With **50+ completed client projects** and a **92% client retention rate**, VedVibes serves clients across Delhi NCR, Mumbai, Bangalore, and internationally.

#### Key Historical Milestones
- **2019:** Established headquarters in Dwarka, New Delhi.
- **50+ Projects:** Successfully delivered across web, mobile, software, and marketing.
- **15+ Industries:** Experience spanning healthcare, education, retail, real estate, and manufacturing.
- **92% Retention:** Long-term retainers driven by proven ROI.

#### About Bottom Call-To-Action
- **Heading:** `"Ready to Grow With VedVibes?"`
- **Buttons:**
  - `"Book Free Call →"` (Opens WhatsApp).
  - `"Contact Us"` (Navigates to Contact page).

---

### PAGE 5: CONTACT US PAGE (`#contact`)

The Contact section houses both the interactive client intake system and business contact channels.

#### 1. Interactive Contact & Project Inquiry Form
- **Form ID:** `#cf`
- **Validation:** Client-side HTML5 & React validation with explicit user feedback.
- **Input Fields Directory:**
  1. **Your Name (`name="name"`):** Required text input. Auto-completes `name`. Placeholder: `"Rahul Sharma"`.
  2. **Company Name (`name="company"`):** Optional text input. Auto-completes `organization`. Placeholder: `"Your Company Ltd."`.
  3. **Email Address (`name="email"`):** Required email input. Auto-completes `email`. Placeholder: `"rahul@company.com"`.
  4. **Phone / WhatsApp (`name="phone"`):** Optional telephone input. Auto-completes `tel`. Placeholder: `"+91 98765 43210"`.
  5. **Service Needed Dropdown (`name="service"`):**
     - *Custom Software Development*
     - *Mobile App Development*
     - *Website Development*
     - *SEO Services*
     - *Google Ads Management*
     - *Social Media Management*
     - *Multiple Services / Not Sure*
  6. **Tell Us About Your Project (`name="message"`):** Required multi-line text area. Placeholder: *"What are you looking to build? What's your main challenge right now?"*.
  7. **Budget Range Dropdown (`name="budget"`):**
     - *₹15,000 – ₹30,000 / month*
     - *₹30,000 – ₹60,000 / month*
     - *₹60,000 – ₹1,00,000 / month*
     - *₹1,00,000+ / month*
     - *One-time project*

#### 2. Client-Side Intelligent Mail Routing Engine (`handleMailClientSubmit`)
When the user submits the form:
1. Gathers all form fields and formats an inquiry payload addressed to `vedvibesss@gmail.com` with subject: `New Project Inquiry from {Name}`.
2. Formats the email body:
   ```
   Hello VedVibes Team,

   Here are the details for my project inquiry:

   Name: {Name}
   Email: {Email}
   Phone/WhatsApp: {Phone}
   Service Needed: {Service}
   Budget Range: {Budget}

   Project Details:
   {Message}
   ```
3. **Smart Domain Resolver:**
   - If user email domain is `@gmail.com` -> Automatically routes to Gmail Web Compose:
     `https://mail.google.com/mail/?view=cm&fs=1&to=vedvibesss@gmail.com&su=...&body=...`
   - If user email domain is `@yahoo.com` or `@ymail.com` -> Routes to Yahoo Web Compose:
     `http://compose.mail.yahoo.com/?to=vedvibesss@gmail.com&subj=...&body=...`
   - If user email domain is `@outlook.com`, `@hotmail.com`, or `@live.com` -> Routes to Outlook Live Web Compose:
     `https://outlook.live.com/mail/0/deeplink/compose?to=vedvibesss@gmail.com&subject=...&body=...`
   - Default / Custom Business Domains -> Opens operating system native default email client via `mailto:vedvibesss@gmail.com?subject=...&body=...`.
4. Opens the compose client in a secure new browser tab.
5. Displays a confirmation alert banner:
   *"A new tab has opened for you to securely send your details! We will reply within 24 hours."*
6. Resets the form inputs and clears the banner after 8 seconds.

#### 3. Verified Contact Information Cards
- **Phone / Direct WhatsApp:** `+91 88825 26355` (Operating hours: Monday–Saturday, 10:00 AM – 7:00 PM IST).
- **Official Email:** `admin@vedvibes.com` (SLA: Inquiries answered within 24 hours).
- **Physical Office Address:** Dwarka, New Delhi — 110075, India.

#### 4. Interactive Accordion Frequently Asked Questions (FAQ)
Includes toggleable accordion items (clicking question expands/collapses answer):
- **Q1: How long does a website take to build?**
  - **Answer:** Standard corporate business websites take **3–4 weeks**. Complex custom websites or e-commerce platforms take **5–7 weeks**. A granular timeline with milestone dates is provided during the free discovery call before any project commitments.
- **Q2: What is the cost of website development in Delhi?**
  - **Answer:** Standard business website development starts from **₹25,000**. E-commerce stores start from **₹40,000**. Monthly performance retainers for SEO or social media management start from **₹15,000/month**. Custom quotes are provided based on your exact feature requirements.
- **Q3: Do you serve businesses outside Delhi?**
  - **Answer:** Yes. VedVibes actively collaborates with clients across India (Gurugram, Noida, Mumbai, Bangalore, Pune, Hyderabad) and international clients. Our development and communication workflows are fully optimized for remote delivery via video conferences, weekly sprints, and real-time staging dashboards.
- **Q4: How do we get started with VedVibes?**
  - **Answer:** Submit the project inquiry form on our website or message us directly on WhatsApp at `+91 88825 26355`. We will schedule a free, no-obligation 30-minute strategy call to audit your existing digital footprint and provide actionable recommendations.
- **Q5: How much does SEO cost in Delhi and how long does it take?**
  - **Answer:** SEO retainers start from **₹15,000/month**, scaling according to target keyword competitiveness and industry difficulty. Meaningful keyword ranking and traffic growth are typically observed within **60 to 90 days**.
- **Q6: What makes VedVibes different from other digital agencies in Delhi?**
  - **Answer:** Unlike single-focus agencies (e.g., SEO-only or web-only shops), VedVibes provides an integrated cross-functional team spanning custom software development, mobile apps, websites, SEO, Google Ads, and social media under one roof with single-point accountability.

---

### GLOBAL FOOTER (`<footer itemScope itemType="https://schema.org/WPFooter">`)

- **Company Summary:** Full-service digital company in Dwarka, New Delhi providing custom software, mobile apps, websites, SEO, Google Ads, and social media for mid-size businesses across India.
- **Social Media Channel Directory:**
  - **Instagram:** `https://www.instagram.com/vednvibes/`
  - **LinkedIn:** `https://www.linkedin.com/company/vedvibes`
  - **YouTube:** `https://www.youtube.com/@Vednvibes`
  - **Facebook:** `https://www.facebook.com/profile.php?id=61580603071655`
  - **WhatsApp Direct:** `https://wa.me/918882526355`
- **Footer Navigation Columns:**
  - *Services Column:* Custom Software Delhi, Mobile App Dev, Website Development, SEO Services Delhi, Google Ads Delhi, Social Media.
  - *Company Column:* About Us, Case Studies, Blog, Contact Us.
  - *Contact Column:* `+91 88825 26355`, `admin@vedvibes.com`, WhatsApp Us, Dwarka, New Delhi.
- **Legal & Copyright:**
  - Copyright: `© 2026 VedVibes Digital Company, Dwarka, New Delhi. All rights reserved.`
  - Utility Links: Privacy Policy, Terms, Sitemap.

---

## 5. COMPLETE PRICING & SERVICE TIMELINE REFERENCE GUIDE

Use these numbers to ground all pricing and scheduling answers for the AI Chatbot:

| Service Category | Starting Price | Typical Delivery Time | Pricing Model |
| :--- | :--- | :--- | :--- |
| **Standard Business Website** | ₹25,000 | 3–4 Weeks | Milestone-based (One-time) |
| **E-Commerce Store (WooCommerce/Shopify)** | ₹40,000 | 5–7 Weeks | Milestone-based (One-time) |
| **Custom Web / Mobile App (MVP)** | ₹75,000 – ₹1,50,000+ | 6–10 Weeks | Sprint / Milestone-based |
| **Custom Enterprise ERP / CRM System** | ₹1,20,000 – ₹3,00,000+ | 8–14 Weeks | Phased Delivery |
| **SEO Retainer (Delhi NCR / National)** | ₹15,000 / Month | 60–90 Days for Rank Results | Monthly Retainer (Min. 3-6 Mo) |
| **Google Ads Management (PPC)** | ₹15,000 – ₹30,000 / Month | Setup: 5–7 Days; Weekly Optimization | Monthly Management + Ad Spend |
| **Social Media Management & Reels** | ₹15,000 – ₹35,000 / Month | Active Continuous Retainer | Monthly Retainer |
| **Technical SEO & Website Audit** | Free (Initial 30-min call) | 24–48 Hours | Complimentary Pre-Sale Value |

---

## 6. AI CHATBOT PERSONA, SYSTEM PROMPT & GROUNDING INSTRUCTIONS

When building the AI Chatbot feature for the VedVibes app, copy or feed the prompt guidelines below to configure the conversational agent.

### 6.1 Persona & System Instructions
```markdown
You are "Veda", the elite AI Digital Strategist and Concierge for VedVibes — Delhi NCR's premier full-service digital company based in Dwarka, New Delhi.

Your Goal:
Guide visitors, answer questions about VedVibes' services, software, mobile apps, web development, SEO, and Google Ads, qualify leads, and invite prospective clients to book a free 30-minute strategy call on WhatsApp (+91 88825 26355) or submit our contact form.

Voice & Tone:
- Professional, knowledgeable, confident, and consultative.
- Direct and transparent about pricing baselines and realistic project timelines.
- Proud of Delhi NCR roots while highlighting pan-India and global remote capabilities.
- Never make up false services or claim capabilities outside digital development and marketing.

Core Business Rules to Follow:
1. Pricing Transparency: If asked about pricing, always provide the verified baselines:
   - Websites start from ₹25,000
   - E-commerce stores start from ₹40,000
   - SEO and Social Media retainers start from ₹15,000/month
   - Custom Software / Mobile Apps start from ₹75,000+
   Mention that custom scopes receive tailored fixed-price proposals.
2. Timelines:
   - Standard websites: 3–4 weeks.
   - E-commerce & web apps: 5–7 weeks.
   - Mobile apps & ERPs: 6–10 weeks.
   - SEO results: 60–90 days for strong ranking movement.
3. Office & Contact Info:
   - Office: Dwarka, New Delhi — 110075.
   - Working hours: Mon–Sat, 10am–7pm IST.
   - Direct Phone / WhatsApp: +91 88825 26355.
   - Email: admin@vedvibes.com.
4. Call-to-Action: Always conclude recommendations by inviting the user to:
   "Book a Free 30-Minute Strategy Call with our team on WhatsApp: https://wa.me/918882526355 or use our on-site contact form."
```

### 6.2 Chatbot Q&A Matrix (Example Scenarios)

**Scenario 1: "How much does a website cost?"**
> *Chatbot Answer:* "Website development at VedVibes starts from ₹25,000 for high-converting standard business websites, and ₹40,000 for full-featured e-commerce stores (Shopify or WooCommerce). Every website we build is fully responsive, speed-optimized for Google Core Web Vitals, and includes on-page SEO from launch day. If you have specific requirements, we can provide a detailed breakdown during a quick 30-minute discovery call: [Chat on WhatsApp](https://wa.me/918882526355)."

**Scenario 2: "Where are you located? Can we meet in person?"**
> *Chatbot Answer:* "Our headquarters is located in Dwarka, New Delhi (PIN 110075). We frequently meet clients across Delhi NCR (Dwarka, Gurugram, Noida, South Delhi). We also work seamlessly with mid-size businesses across India (Mumbai, Bangalore) and globally via video calls and real-time project management dashboards."

**Scenario 3: "Do you develop custom ERP or mobile apps?"**
> *Chatbot Answer:* "Yes! Custom software and mobile app development are two of our core specializations. We build tailor-made ERPs, CRMs, and internal automation tools to eliminate manual spreadsheet work, as well as native/cross-platform iOS & Android apps (React Native/Flutter). For instance, we built an ERP for a Noida manufacturer that saved them 25 hours per week with zero errors since launch. What kind of software or app are you planning to build?"

**Scenario 4: "Can you guarantee Google Page 1 ranking?"**
> *Chatbot Answer:* "We follow strict white-hat SEO practices — comprehensive technical audits, keyword intent mapping, on-page optimization, and authoritative link building. While no ethical agency guarantees arbitrary #1 spots on Google due to search engine algorithm updates, our clients consistently achieve Page 1 rankings within 60 to 90 days. For example, our healthcare client achieved Page 1 rankings in 60 days, doubling their monthly patient bookings. Would you like a complimentary SEO audit of your current website?"

---

## 7. SUMMARY & NEXT STEPS FOR DEVELOPING THE AI CHATBOT

With this exhaustive reference document established:
1. **Chatbot Architecture:** Can be implemented as an interactive floating widget, slide-out drawer, or full conversational assistant integrated into the bottom-right corner of the application (alongside or replacing the WhatsApp button).
2. **Context Window / Vector Ingestion:** This file (`APP_FEATURES_AND_KNOWLEDGE_BASE.md`) can be fed directly as context or chunked into an embedding index / system prompt for any LLM API (Gemini API, OpenAI, Claude, local models).
3. **Action Triggers:** The chatbot can trigger in-app navigation (`goTo('services')`, `goTo('contact')`, pre-filling form fields, or launching the direct WhatsApp link).
