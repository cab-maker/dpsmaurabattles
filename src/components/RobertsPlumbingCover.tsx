'use client';

import React, { useState } from 'react';
import { Menu, X, ChevronLeft, ChevronRight, Plus, Minus, Check, Phone, MapPin, Star } from 'lucide-react';

interface RobertsPlumbingCoverProps {
  onTriggerAura: () => void;
}

const SERVICE_TABS = [
  {
    id: 'plumbing',
    label: 'Plumbing Services',
    description:
      'Our plumbing services are available for clogs, backups, flooding, leaks and anything in between for Wisconsin homeowners. Our licensed technicians use advanced tools, including video inspection. From routine maintenance to full pipe relining, we ensure long-lasting results with minimal disruption. We also offer assistance with Design-Build projects and complete remodels!',
    items: [
      'Cleaning and General Maintenance',
      'Fixtures – Sales and Installs',
      'Drain/Sewer Upgrades',
      'Backflow Prevention and Inspection Testing',
      'Install',
      'Repair',
      'Replacement',
      'Video Sewer Inspection and Smoke Testing',
      'Serving Local and Rural Communities',
    ],
  },
  {
    id: 'commercial',
    label: 'Commercial Services',
    description:
      'Scalable commercial plumbing solutions tailored for Madison and Southern Wisconsin businesses. Whether it is design-build, plan-and-spec new construction, or rapid emergency repairs for grocery stores, restaurants, nursing homes, and manufacturing facilities, our crew delivers reliable workmanship.',
    items: [
      '24/7 emergency service response',
      'Preventative maintenance programs',
      'Backflow testing, certification, and documentation',
      'Video inspections and leak detection',
      'Commercial boilers, water heaters, and recirculation systems',
    ],
  },
  {
    id: 'water',
    label: 'Water Treatment, Pumps, and Heaters',
    description:
      'Comprehensive maintenance, full repairs, and energy-efficient installations for residential and commercial water heaters, sump pumps, well systems, and hard-water treatment equipment across Southern Wisconsin.',
    items: [
      'Pumps',
      'Corrosion Buildup',
      'Hard Water',
      'Repair',
      'Replacement',
      'Residential, Commercial, and Rural',
    ],
  },
  {
    id: 'emergency',
    label: '24/7 Emergency Service',
    description:
      'Basement flooding, no heat, clogged toilets, or backed-up drains—our 24/7 emergency team arrives fast with stocked trucks, ready for general repairs. We deliver reliable emergency support for residential, commercial, and rural properties!',
    items: [
      'Fast response times 24/7',
      'Repair',
      'Replacement',
      'Residential, Commercial, and Rural',
    ],
  },
];

const REVIEWS = [
  {
    name: 'Cindy',
    time: '4 months ago',
    initials: 'C',
    bg: 'bg-teal-600',
    text: 'They were quick and did great work. Everyone was super friendly.',
  },
  {
    name: 'Stephen L.',
    time: '4 months ago',
    initials: 'S',
    bg: 'bg-orange-700',
    text: 'Caleb arrived at the scheduled time and was able to find and fix a leak quickly. Also available the same day we called. Very professional service.',
  },
  {
    name: 'Raven S.',
    time: '5 months ago',
    initials: 'R',
    bg: 'bg-indigo-700',
    text: "Robert's came out to my condo in a timely manner, diagnosed what was going on, and really helped me out. Thank you!",
  },
  {
    name: 'Bertram L.',
    time: '6 months ago',
    initials: 'B',
    bg: 'bg-blue-700',
    text: 'Prompt service, honest pricing, and top-notch craftsmanship. Explained every step before starting work on our water heater.',
  },
  {
    name: 'Greg H.',
    time: '7 months ago',
    initials: 'G',
    bg: 'bg-emerald-700',
    text: 'Used Robert’s Plumbing for a commercial kitchen line issue. Clean work and back up and running faster than expected.',
  },
  {
    name: 'June W.',
    time: '8 months ago',
    initials: 'J',
    bg: 'bg-rose-700',
    text: 'Dependable family business! Have trusted them for over a decade for both routine checkups and urgent winter pipe repairs.',
  },
];

const FAQS = [
  {
    q: 'What areas do you serve?',
    a: 'We currently serve clients throughout Dane, Waukesha, Jefferson, Dodge, Milwaukee, Columbia, Washington, Racine, Kenosha, Fond du Lac, Sauk, Ozaukee, Rock, and Walworth Counties. Based out of Madison and Janesville.',
  },
  {
    q: 'Do you offer 24/7 emergency plumbing?',
    a: 'Yes! Our emergency plumbers are available around the clock, 24 hours a day and 7 days a week. Most emergency calls see a technician within 1–2 hours with stocked trucks, while routine calls are scheduled same-day or next-day.',
  },
  {
    q: 'Are free estimates available?',
    a: 'Absolutely. Our experienced plumbers guide you through honest, transparent estimates for plumbing repairs, water heater installs, or full replacements.',
  },
  {
    q: 'Are you licensed & insured?',
    a: 'Yes, Robert’s Plumbing & Heating is fully licensed and insured in the state of Wisconsin, meeting all state and municipal plumbing regulations.',
  },
  {
    q: 'Do you provide warranties on repairs and installations?',
    a: 'We stand behind our workmanship with satisfaction guarantees alongside manufacturer warranties (including Bradford White and leading fixture brands), typically covering 1–5 years depending on the service.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept major credit cards, debit cards, checks, and offer flexible financing options for larger projects like water heater replacements or kitchen and bathroom remodels.',
  },
];

const HOURS_DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export default function RobertsPlumbingCover({ onTriggerAura }: RobertsPlumbingCoverProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTabId, setActiveTabId] = useState(SERVICE_TABS[0].id);
  const [reviewOffset, setReviewOffset] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [serviceFormSubmitted, setServiceFormSubmitted] = useState(false);

  const activeTab = SERVICE_TABS.find((t) => t.id === activeTabId) || SERVICE_TABS[0];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const prevReviews = () => {
    setReviewOffset((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const nextReviews = () => {
    setReviewOffset((prev) => (prev + 1) % REVIEWS.length);
  };

  const visibleReviews = [
    REVIEWS[reviewOffset % REVIEWS.length],
    REVIEWS[(reviewOffset + 1) % REVIEWS.length],
    REVIEWS[(reviewOffset + 2) % REVIEWS.length],
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-white text-[#1E293B] overflow-y-auto overflow-x-hidden flex flex-col font-[family-name:var(--font-inter)]"
      style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}
    >
      {/* ================= TOP UTILITY BAR (#002F55) ================= */}
      <div className="w-full bg-[#002F55] text-white py-2.5 px-4 sm:px-8 shrink-0">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-4 text-xs sm:text-sm">
          {/* Social Icons (Hidden on very small mobile like original) */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href="#rp-footer"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('rp-footer');
              }}
              aria-label="Facebook"
              className="hover:opacity-80 transition-opacity"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>
            <a
              href="#rp-reviews"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('rp-reviews');
              }}
              aria-label="Yelp"
              className="hover:opacity-80 transition-opacity font-black text-base leading-none"
            >
              ✳
            </a>
            <a
              href="#rp-reviews"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('rp-reviews');
              }}
              aria-label="Google"
              className="hover:opacity-80 transition-opacity font-bold text-base leading-none"
            >
              G
            </a>
          </div>

          {/* Right Contact Info / Mobile CTA */}
          <div className="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto">
            <a
              href="tel:+16084165646"
              className="inline-flex items-center gap-1.5 font-medium underline underline-offset-4 hover:text-[#B2CF59] transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>608-416-5646</span>
            </a>

            <a
              href="#rp-areas"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('rp-areas');
              }}
              className="hidden md:inline-flex items-center gap-1.5 font-medium hover:text-[#B2CF59] transition-colors"
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Madison &amp; Janesville Locations</span>
            </a>

            <button
              type="button"
              onClick={() => setShowRequestModal(true)}
              className="sm:hidden px-4 py-1.5 rounded-full bg-white text-[#002F55] font-semibold text-xs shadow-[3px_3px_0_#B2CF59]"
            >
              Request Service
            </button>
          </div>
        </div>
      </div>

      {/* ================= MAIN HEADER BAR (WHITE) ================= */}
      <header className="w-full bg-white border-b border-slate-100 sticky top-0 z-30 shrink-0 shadow-xs">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-20 sm:h-24 flex items-center justify-between gap-4">
          {/* Official Robert's Plumbing Logo */}
          <a
            href="#rp-top"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('rp-top');
            }}
            className="shrink-0 flex items-center"
          >
            <img
              src="/plumbing/roberts-logo.webp"
              alt="Robert's Plumbing & Heating"
              className="h-14 sm:h-[74px] w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-7 text-sm font-medium uppercase tracking-wide text-[#1E293B]"
            style={{ fontFamily: 'var(--font-work-sans), "Work Sans", sans-serif' }}
          >
            <button onClick={() => scrollToSection('rp-services')} className="hover:text-[#0D6986] transition-colors cursor-pointer">
              SERVICES
            </button>
            <button onClick={() => scrollToSection('rp-areas')} className="hover:text-[#0D6986] transition-colors cursor-pointer">
              SERVICE AREAS
            </button>
            <button onClick={() => scrollToSection('rp-reviews')} className="hover:text-[#0D6986] transition-colors cursor-pointer">
              REVIEWS
            </button>
            <button onClick={() => scrollToSection('rp-about')} className="hover:text-[#0D6986] transition-colors cursor-pointer">
              CAREERS
            </button>
            <button onClick={() => scrollToSection('rp-footer')} className="hover:text-[#0D6986] transition-colors cursor-pointer">
              CONTACT
            </button>

            <a
              href="tel:+16084165646"
              className="ml-2 px-6 py-3 rounded-full bg-[#002F55] hover:bg-[#0D6986] text-white text-sm font-semibold normal-case tracking-normal shadow-[3px_3px_0_#B2CF59] transition-all hover:-translate-y-0.5"
            >
              Call (608) 416-5646
            </a>
          </nav>

          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open menu"
            className="lg:hidden p-2 rounded-lg text-[#002F55] hover:bg-slate-100 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            className="lg:hidden bg-white border-t border-slate-200 px-6 py-5 space-y-3 shadow-lg"
            style={{ fontFamily: 'var(--font-work-sans), "Work Sans", sans-serif' }}
          >
            {[
              { label: 'SERVICES', target: 'rp-services' },
              { label: 'SERVICE AREAS', target: 'rp-areas' },
              { label: 'REVIEWS', target: 'rp-reviews' },
              { label: 'CAREERS', target: 'rp-about' },
              { label: 'CONTACT', target: 'rp-footer' },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.target)}
                className="block w-full text-left py-2 text-sm font-semibold text-[#002F55] border-b border-slate-100"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setShowRequestModal(true);
              }}
              className="w-full py-3 rounded-full bg-[#002F55] text-white text-sm font-semibold shadow-[3px_3px_0_#B2CF59]"
            >
              Call (608) 416-5646
            </button>
          </div>
        )}
      </header>

      {/* ================= HERO SECTION (BIG "ROBERT PLUMBING HAS AURA") ================= */}
      <section
        id="rp-top"
        className="relative w-full min-h-[470px] sm:min-h-[540px] flex items-center bg-[#002F55] overflow-hidden shrink-0"
      >
        {/* Background Photo */}
        <img
          src="/plumbing/hero-bg.webp"
          alt="Plumber hands using a wrench to tighten a pipe"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Exact Navy / Indigo Gradient Dim Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(322deg, rgba(28, 30, 63, 0.84) 0%, rgba(0, 47, 85, 0.78) 100%)',
          }}
        />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20 grid grid-cols-1 md:grid-cols-[1fr_290px] items-center gap-8">
          {/* Left Hero Copy + Big "ROBERT PLUMBING HAS AURA" */}
          <div className="max-w-2xl">
            <h1
              className="text-4xl sm:text-5xl md:text-[64px] font-extrabold text-white tracking-tight leading-[1.03] uppercase drop-shadow-md"
              style={{ fontFamily: 'var(--font-work-sans), "Work Sans", sans-serif' }}
            >
              ROBERT PLUMBING <br />
              HAS{' '}
              <button
                type="button"
                onClick={onTriggerAura}
                className="inline-flex items-center justify-center px-4 py-0.5 mt-1 sm:mt-0 rounded-xl bg-[#002F55]/90 border-2 border-[#B2CF59] text-[#B2CF59] hover:bg-[#ec008c] hover:border-white hover:text-white transition-all duration-200 cursor-pointer shadow-[4px_4px_0_#B2CF59] animate-aura-glow-pulse active:scale-95 align-baseline"
                aria-label="AURA"
              >
                AURA
              </button>
            </h1>

            <p
              className="mt-4 text-xl sm:text-2xl font-medium text-white/95"
              style={{ fontFamily: 'var(--font-work-sans), "Work Sans", sans-serif' }}
            >
              Fix Plumbing Issues Fast
            </p>

            {/* Lime Horizontal Accent Separator */}
            <div className="w-12 h-[3px] bg-[#B2CF59] my-4" />

            <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl font-normal">
              Family-owned since 2003, we provide residential and commercial plumbing in Southern Wisconsin. Our team of experienced plumbers has worked in a wide variety of settings tackling your clogs and leaks no matter how large or small.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6">
              <a
                href="tel:6084165646"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full border-2 border-white/90 bg-white/5 backdrop-blur-md text-white font-semibold text-base hover:bg-white hover:text-[#002F55] transition-all"
              >
                <span>Call (608) 416-5646</span>
                <span aria-hidden="true">→</span>
              </a>

              <button
                type="button"
                onClick={() => setShowRequestModal(true)}
                className="inline-flex items-center gap-2 text-white font-semibold text-base underline underline-offset-8 hover:text-[#B2CF59] transition-colors cursor-pointer"
              >
                <span>Request Service</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          {/* Right Circular 24-Hour Badge (Desktop) */}
          <div className="hidden md:flex justify-center">
            <img
              src="/plumbing/emergency-badge.webp"
              alt="24 Hour Emergency Service"
              className="w-[260px] h-[265px] object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* ================= 24/7 EMERGENCY BANNER STRIP ================= */}
      <div className="w-full bg-[#002F55] border-b-[3px] border-[#B2CF59] py-4 px-5 sm:px-8 text-white shrink-0">
        <div
          className="max-w-[1200px] mx-auto flex items-center justify-center sm:justify-start gap-4 text-base sm:text-xl font-medium"
          style={{ fontFamily: 'var(--font-work-sans), "Work Sans", sans-serif' }}
        >
          <img
            src="/plumbing/emergency-badge.webp"
            alt="24 Hour Service"
            className="w-11 h-11 rounded-full shrink-0 bg-white p-0.5 object-contain"
          />
          <p className="leading-snug">
            <span className="text-[#B2CF59] font-semibold">24/7 Emergency Plumbing Service</span>
            {' – '}Don’t Wait, Call Now{' '}
            <a href="tel:+16084165646" className="underline underline-offset-4 hover:text-[#B2CF59]">
              608-416-5646
            </a>
          </p>
        </div>
      </div>

      {/* ================= RESIDENTIAL & COMMERCIAL + SERVICE TABS ================= */}
      <section id="rp-services" className="w-full bg-white py-14 sm:py-20 px-5 sm:px-8 shrink-0">
        <div className="max-w-[1200px] mx-auto space-y-14">
          {/* Top 2-Column Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <img
                src="/plumbing/team-photo.webp"
                alt="Photo of the Robert's Plumbing team"
                className="w-full rounded-sm border-[3px] border-[#B2CF59] object-cover shadow-md"
              />
            </div>

            <div className="space-y-6">
              <div>
                <h2
                  className="text-3xl sm:text-[36px] font-medium text-[#1E293B] leading-tight"
                  style={{ fontFamily: 'var(--font-work-sans), "Work Sans", sans-serif' }}
                >
                  Residential Plumbing Solutions
                </h2>
                <div className="w-12 h-[3px] bg-[#B2CF59] my-4" />
                <p className="text-sm sm:text-base text-[#1E293B]/90 leading-relaxed">
                  <strong className="text-[#002F55] underline">Robert’s Plumbing &amp; Heating</strong> offers a variety of plumbing repairs and maintenance services for commercial and residential customers, including 24-hour emergency services. This includes replacements, new construction, remodels, repairs, and maintenance, as well as design-build services, including plan-and-spec projects. Technicians are able to service communities in Dane, Columbia, Dodge, Jefferson counties, and beyond.
                </p>
              </div>

              <div>
                <h3
                  className="text-2xl sm:text-[26px] font-medium text-[#1E293B] leading-tight"
                  style={{ fontFamily: 'var(--font-work-sans), "Work Sans", sans-serif' }}
                >
                  Commercial Plumbing Partnership
                </h3>
                <p className="text-sm sm:text-base text-[#1E293B]/90 leading-relaxed mt-3">
                  Partner with Robert’s Plumbing for reliable service projects tailored for Madison businesses. We’ve successfully completed a variety of projects, including large grocery stores, restaurants, nursing homes, manufacturing facilities, government facilities and many more. Whether you’re a first-time client or long-term partner, we prioritize your needs, solving plumbing challenges big and small with reliable, professional service. Let’s discuss your next project today.
                </p>
              </div>
            </div>
          </div>

          {/* 4 Interactive Service Tabs */}
          <div>
            <div className="flex flex-wrap gap-2">
              {SERVICE_TABS.map((tab) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`px-5 py-3.5 text-sm font-medium border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#002F55] text-white border-[#002F55] underline underline-offset-4'
                        : 'bg-white text-[#002F55] border-[#e0e0e0] hover:bg-slate-50 underline underline-offset-4'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active Tab Panel */}
            <div className="border border-[#e0e0e0] border-t-[3px] border-t-[#B2CF59] bg-white p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div>
                <h3
                  className="text-2xl sm:text-[28px] font-medium text-[#1E293B]"
                  style={{ fontFamily: 'var(--font-work-sans), "Work Sans", sans-serif' }}
                >
                  {activeTab.label}
                </h3>
                <div className="w-12 h-[3px] bg-[#B2CF59] my-4" />
                <p className="text-sm sm:text-base text-[#1E293B]/90 leading-relaxed">
                  {activeTab.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => setShowRequestModal(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#002F55] hover:bg-[#0D6986] text-white text-sm font-semibold shadow-[3px_3px_0_#B2CF59] transition-all cursor-pointer"
                  >
                    <span>Request Service</span>
                    <span>→</span>
                  </button>
                  <a
                    href="tel:+16084165646"
                    className="text-base font-medium text-[#002F55] underline underline-offset-4 hover:text-[#0D6986]"
                  >
                    (608) 416-5646
                  </a>
                </div>
              </div>

              {/* Right Checklist Card */}
              <div className="bg-[#F8FAFC] border-l-[3px] border-[#B2CF59] p-6 sm:p-7 space-y-3">
                {activeTab.items.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm text-[#1E293B]">
                    <Check className="w-4 h-4 text-[#8aa92d] shrink-0 mt-1 stroke-[2.5]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHAT OUR CUSTOMERS SAY (#F8FAFC SLATE-50) ================= */}
      <section
        id="rp-reviews"
        className="w-full bg-[#F8FAFC] border-y border-[#E2E8F0] py-14 sm:py-20 px-5 sm:px-8 shrink-0"
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2
              className="text-3xl sm:text-[36px] font-medium text-[#1E293B]"
              style={{ fontFamily: 'var(--font-work-sans), "Work Sans", sans-serif' }}
            >
              What Our Customers Say
            </h2>
            <div className="w-12 h-[3px] bg-[#B2CF59] mx-auto my-4" />
            <p className="text-sm sm:text-base text-[#1E293B]/85 leading-relaxed">
              See why Wisconsin residents and businesses have trusted Robert’s Plumbing &amp; Heating for over 20 Years! Don’t wait on a plumbing emergency{' '}
              <a href="tel:+16084165646" className="text-[#002F55] underline font-medium">
                call
              </a>{' '}
              or{' '}
              <button
                type="button"
                onClick={() => setShowRequestModal(true)}
                className="text-[#002F55] underline font-medium cursor-pointer"
              >
                contact us
              </button>{' '}
              today.
            </p>
          </div>

          {/* Reviews Summary & 3-Card Carousel */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-[230px_1fr] gap-6 items-center">
            {/* Summary Badge */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="flex items-center gap-3">
                <img
                  src="/plumbing/emergency-badge.webp"
                  alt="Robert's Plumbing badge"
                  className="w-11 h-11 rounded-full border border-slate-200 bg-white object-contain p-0.5 shrink-0"
                />
                <span className="font-semibold text-sm text-[#1E293B] leading-tight">
                  Robert&apos;s Plumbing &amp; Heating INC
                </span>
              </div>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="text-lg font-bold text-[#e7711b]">4.6</span>
                <div className="flex items-center text-[#e7711b]">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#e7711b]" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-slate-600 mt-1">Based on 38 reviews</p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                powered by <span className="font-bold text-[#4285F4]">G</span>
                <span className="font-bold text-[#EA4335]">o</span>
                <span className="font-bold text-[#FBBC05]">o</span>
                <span className="font-bold text-[#4285F4]">g</span>
                <span className="font-bold text-[#34A853]">l</span>
                <span className="font-bold text-[#EA4335]">e</span>
              </p>
              <button
                type="button"
                onClick={() => setShowRequestModal(true)}
                className="mt-3 px-4 py-1.5 rounded-full bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-semibold shadow-sm cursor-pointer"
              >
                review us on G
              </button>
            </div>

            {/* Carousel Controls + Cards */}
            <div className="relative flex items-center gap-2">
              <button
                type="button"
                onClick={prevReviews}
                aria-label="Previous reviews"
                className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#002F55] shadow-xs shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
                {visibleReviews.map((r) => (
                  <div
                    key={r.name}
                    className="bg-white rounded-lg border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between min-h-[175px]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-full ${r.bg} text-white font-bold text-sm flex items-center justify-center shrink-0`}
                          >
                            {r.initials}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#1a73e8] leading-tight">
                              {r.name}
                            </p>
                            <p className="text-[11px] text-slate-500">{r.time}</p>
                          </div>
                        </div>
                        <span className="text-xs font-black text-[#4285F4]">G</span>
                      </div>

                      <div className="flex items-center gap-0.5 text-[#e7711b] mt-3">
                        {[...Array(5)].map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-[#e7711b]" />
                        ))}
                      </div>

                      <p className="text-xs text-[#1E293B]/90 leading-relaxed mt-2.5 line-clamp-4">
                        {r.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={nextReviews}
                aria-label="Next reviews"
                className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#002F55] shadow-xs shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ROBERT'S PLUMBING & HEATING ================= */}
      <section id="rp-about" className="w-full bg-white py-14 sm:py-20 px-5 sm:px-8 shrink-0">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <h2
              className="text-3xl sm:text-[36px] font-medium text-[#1E293B] leading-tight"
              style={{ fontFamily: 'var(--font-work-sans), "Work Sans", sans-serif' }}
            >
              About Robert’s Plumbing &amp; Heating
            </h2>
            <div className="w-12 h-[3px] bg-[#B2CF59] my-4" />

            <p className="text-sm sm:text-base text-[#1E293B]/90 leading-relaxed">
              Established in 2003, Robert’s Plumbing &amp; Heating has always been a family-owned and operated business and takes pride in the fact that all of our employees are part of that family.
            </p>
            <p className="text-sm sm:text-base text-[#1E293B]/90 leading-relaxed mt-4">
              Based in <span className="text-[#002F55] underline">Madison</span> and{' '}
              <span className="text-[#002F55] underline">Janesville</span>, the team has established an excellent track record over the years with record customer satisfaction. We never compromise on the quality and services we offer to our customers. We believe in keeping our customers happy and providing them each and every service at a competitive price. We have a dedicated team that will work and perform each job with professionalism.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setShowRequestModal(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#002F55] hover:bg-[#0D6986] text-white text-sm font-semibold shadow-[3px_3px_0_#B2CF59] transition-all cursor-pointer"
              >
                <span>Request Service</span>
                <span>→</span>
              </button>
              <a
                href="tel:+16084165646"
                className="text-base font-medium text-[#002F55] underline underline-offset-4 hover:text-[#0D6986]"
              >
                (608) 416-5646
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <img
              src="/plumbing/boiler-valves.jpg"
              alt="Hands repairing valves in boiler room"
              className="w-full max-w-[460px] aspect-[4/3] object-cover border-[3px] border-[#B2CF59] shadow-md"
            />
          </div>
        </div>
      </section>

      {/* ================= FREQUENTLY ASKED QUESTIONS (#F8FAFC) ================= */}
      <section
        id="rp-faq"
        className="w-full bg-[#F8FAFC] border-y border-[#E2E8F0] py-14 sm:py-20 px-5 sm:px-8 shrink-0"
      >
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <h2
              className="text-3xl sm:text-[36px] font-medium text-[#1E293B] leading-tight"
              style={{ fontFamily: 'var(--font-work-sans), "Work Sans", sans-serif' }}
            >
              Frequently Asked Questions
            </h2>
            <div className="w-12 h-[3px] bg-[#B2CF59] my-4" />
            <p className="text-sm sm:text-base text-[#1E293B]/90 leading-relaxed">
              Learn more about our company and get answers to questions you should be asking before you hire a plumber. Understand licensing, warranties, emergency response, payment options, and more to help you make informed decisions with Robert’s Plumbing &amp; Heating. Trust our experts with 20+ years of family-owned expertise.
            </p>
            <p className="text-sm sm:text-base text-[#1E293B] font-medium mt-4">
              Got a question? Give us a call at{' '}
              <a href="tel:+16084165646" className="text-[#002F55] font-bold underline">
                608-416-5646
              </a>{' '}
              or{' '}
              <button
                type="button"
                onClick={() => setShowRequestModal(true)}
                className="text-[#002F55] font-bold underline cursor-pointer"
              >
                Contact Us.
              </button>
            </p>
          </div>

          <div className="lg:col-span-7 space-y-2.5">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q} className="bg-white border border-[#e0e0e0]">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center gap-3 text-left text-sm sm:text-base font-medium text-[#1E293B] hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#1E293B] shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#1E293B] shrink-0" />
                    )}
                    <span>{item.q}</span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pl-12 text-sm text-[#1E293B]/85 leading-relaxed border-t border-slate-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SERVICE AREAS (WHITE) ================= */}
      <section id="rp-areas" className="w-full bg-white py-14 sm:py-20 px-5 sm:px-8 shrink-0">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <h2
              className="text-3xl sm:text-[36px] font-medium text-[#1E293B]"
              style={{ fontFamily: 'var(--font-work-sans), "Work Sans", sans-serif' }}
            >
              Service Areas
            </h2>
            <div className="w-12 h-[3px] bg-[#B2CF59] my-4" />
            <p className="text-sm sm:text-base text-[#1E293B]/90 leading-relaxed max-w-lg">
              We currently serve clients throughout Dane, Waukesha, Jefferson, Dodge, Milwaukee, Columbia, Washington, Racine, Kenosha, Fond du Lac, Sauk, Ozaukee, Rock, and Walworth Counties.
            </p>
          </div>

          <div className="flex justify-center lg:justify-end">
            <img
              src="/plumbing/service-areas.webp"
              alt="Southeastern Wisconsin Service Areas Map"
              className="w-full max-w-[520px] border-[3px] border-[#B2CF59] bg-white p-2 shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* ================= FOOTER (#F8FAFC + #002F55 BOTTOM BAR) ================= */}
      <footer id="rp-footer" className="w-full bg-[#F8FAFC] border-t border-[#E2E8F0] mt-auto shrink-0">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {/* Col 1: 24 Hour Badge */}
          <div className="flex justify-center md:justify-start">
            <img
              src="/plumbing/emergency-badge.webp"
              alt="24 Hour Emergency Service"
              className="w-44 h-44 object-contain"
            />
          </div>

          {/* Col 2: Contact Info */}
          <div className="space-y-3 text-sm text-[#1E293B]">
            <h4
              className="text-xl font-medium text-[#1E293B]"
              style={{ fontFamily: 'var(--font-work-sans), "Work Sans", sans-serif' }}
            >
              Contact
            </h4>
            <div className="w-12 h-[3px] bg-[#B2CF59]" />

            <div className="pt-2 space-y-2.5">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#002F55] shrink-0 mt-0.5" />
                <span>4430 Robertson Road | Madison, WI 53714</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#002F55] shrink-0" />
                <a href="tel:+16084165646" className="text-[#002F55] underline">
                  (608) 416-5646
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#002F55] shrink-0 mt-0.5" />
                <span className="text-[#002F55] underline">
                  1702 West Court Street | Janesville, WI 53548
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#002F55] shrink-0" />
                <a href="tel:+16082475311" className="text-[#002F55] underline">
                  (608) 247-5311
                </a>
              </p>
            </div>

            <div className="pt-3">
              <button
                type="button"
                onClick={() => setShowRequestModal(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#002F55] hover:bg-[#0D6986] text-white text-sm font-semibold shadow-[3px_3px_0_#B2CF59] transition-all cursor-pointer"
              >
                <span>Request Service</span>
                <span>→</span>
              </button>
            </div>
          </div>

          {/* Col 3: Hours */}
          <div className="space-y-3 text-sm text-[#1E293B]">
            <h4
              className="text-xl font-medium text-[#1E293B]"
              style={{ fontFamily: 'var(--font-work-sans), "Work Sans", sans-serif' }}
            >
              Hours
            </h4>
            <div className="w-12 h-[3px] bg-[#B2CF59]" />

            <div className="pt-2 space-y-2">
              {HOURS_DAYS.map((day) => (
                <div key={day} className="flex items-center gap-2 text-sm">
                  <span className="shrink-0">{day}</span>
                  <span className="flex-1 border-b border-dotted border-slate-400 mx-1" />
                  <span className="shrink-0 font-medium">7:30 – 4:00</span>
                </div>
              ))}
              <p className="pt-2 font-bold text-[#1E293B]">
                Emergency Service &nbsp; 24 hours a day 7 days a week
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Navy Bar */}
        <div className="w-full bg-[#002F55] border-t-4 border-[#B2CF59] text-white py-4 px-5 sm:px-8">
          <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
            <p>© Copyright 2021-2026 Robert’s Plumbing &amp; Heating</p>
            <div className="flex flex-wrap items-center gap-5 underline underline-offset-4">
              <button onClick={() => scrollToSection('rp-services')} className="hover:text-[#B2CF59] cursor-pointer">
                Services
              </button>
              <button onClick={() => scrollToSection('rp-areas')} className="hover:text-[#B2CF59] cursor-pointer">
                Service Areas
              </button>
              <button onClick={() => scrollToSection('rp-reviews')} className="hover:text-[#B2CF59] cursor-pointer">
                Reviews
              </button>
              <button onClick={() => scrollToSection('rp-about')} className="hover:text-[#B2CF59] cursor-pointer">
                Careers
              </button>
              <button onClick={() => setShowRequestModal(true)} className="hover:text-[#B2CF59] cursor-pointer">
                Contact
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* ================= REQUEST SERVICE MODAL ================= */}
      {showRequestModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl border-t-4 border-[#B2CF59] relative">
            <button
              type="button"
              onClick={() => {
                setShowRequestModal(false);
                setServiceFormSubmitted(false);
              }}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-[#002F55] cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <h3
              className="text-2xl font-semibold text-[#002F55]"
              style={{ fontFamily: 'var(--font-work-sans), "Work Sans", sans-serif' }}
            >
              Request Plumbing Service
            </h3>
            <div className="w-12 h-[3px] bg-[#B2CF59] my-3" />

            {serviceFormSubmitted ? (
              <div className="py-6 text-center space-y-3">
                <p className="text-base font-semibold text-emerald-700">
                  Request Received!
                </p>
                <p className="text-sm text-slate-600">
                  A licensed Robert&apos;s Plumbing &amp; Heating technician will follow up shortly. For immediate emergencies call{' '}
                  <a href="tel:+16084165646" className="text-[#002F55] font-bold underline">
                    (608) 416-5646
                  </a>.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setServiceFormSubmitted(true);
                }}
                className="space-y-3 mt-4"
              >
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#002F55]"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#002F55]"
                />
                <textarea
                  rows={3}
                  required
                  placeholder="Describe your plumbing issue (leak, clog, water heater)..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#002F55]"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#002F55] hover:bg-[#0D6986] text-white text-sm font-semibold shadow-[3px_3px_0_#B2CF59] cursor-pointer"
                >
                  Submit Request →
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
