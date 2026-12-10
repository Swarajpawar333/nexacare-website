import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bell,
  Bot,
  Brain,
  CheckCircle2,
  ChevronDown,
  Cloud,
  ExternalLink,
  FileScan,
  FileText,
  HeartHandshake,
  Menu,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react';
import './App.css';
import {
  AI_FEATURES,
  CLINICAL_DEPARTMENTS,
  HOSPITAL_ADVANTAGES,
  PATIENT_JOURNEY_STEPS,
  PATIENT_PLATFORM_PILLARS,
} from './data/nexacareData';
import { CountUp, Reveal, SpotlightCard, TiltFrame } from './components/Effects';
import { HeroMotionBackground } from './components/HeroMotionBackground';
import { HeroDevicesAssembly } from './components/HeroDevicesAssembly';
import { DashboardExplorer } from './components/DashboardExplorer';
import { DemoModal, LightboxModal } from './components/Modals';

const AI_ICON_MAP: Record<string, React.ReactNode> = {
  assistant: <Bot size={22} />,
  cds: <Brain size={22} />,
  ocr: <FileScan size={22} />,
  reports: <FileText size={22} />,
  notifications: <Bell size={22} />,
  analytics: <BarChart3 size={22} />,
};

const CURRENT_YEAR = new Date().getFullYear();

const SERVICE_NAV_ITEMS = [
  { label: 'Dashboards', href: '#dashboards', note: 'Six role-based hospital workspaces' },
  { label: 'AI Features', href: '#ai-features', note: 'Assistant, OCR & predictive BI' },
  { label: 'Patient Journey', href: '#journey', note: '7-step connected care workflow' },
  { label: 'Departments', href: '#departments', note: 'OT, PACS, lab & clinical units' },
  { label: 'Advantages', href: '#advantages', note: 'Hospital safety, speed & ROI' },
];

export function App() {
  const heroSectionRef = useRef<HTMLElement>(null);
  const serviceMenuRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);
  const [mobileServiceOpen, setMobileServiceOpen] = useState(true);
  const [demoOpen, setDemoOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{
    src: string;
    title: string;
    subtitle: string;
  } | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
      setScrolled(scrollTop > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1024) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!serviceMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (serviceMenuRef.current && !serviceMenuRef.current.contains(e.target as Node)) {
        setServiceMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServiceMenuOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [serviceMenuOpen]);

  const openLightbox = (src: string, title: string, subtitle: string) => {
    setLightbox({ src, title, subtitle });
  };

  return (
    <div className="app-root">
      {/* Top Scroll Progress Bar */}
      <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />

      {/* Sticky Glassmorphic Navbar */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="#top" className="brand-link">
            <img src="/images/brand-logo.jpg" alt="NexaCare 360 AI Logo" className="brand-logo-img" />
            <div className="brand-text-wrap">
              <span className="brand-title">
                NexaCare <span>360 AI</span>
              </span>
              <span className="brand-tagline">Smarter Care. Better Outcomes.</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            <a href="#top">Home</a>

            <div
              ref={serviceMenuRef}
              className={`nav-dropdown ${serviceMenuOpen ? 'is-open' : ''}`}
              onMouseEnter={() => setServiceMenuOpen(true)}
              onMouseLeave={() => setServiceMenuOpen(false)}
            >
              <button
                type="button"
                className="nav-dropdown-trigger"
                aria-expanded={serviceMenuOpen}
                aria-haspopup="true"
                onClick={() => setServiceMenuOpen((v) => !v)}
              >
                Service
                <ChevronDown size={15} className="nav-dropdown-chevron" />
              </button>

              <div className="nav-dropdown-menu" role="menu" aria-label="Service Sections">
                {SERVICE_NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    className="nav-dropdown-item"
                    onClick={() => setServiceMenuOpen(false)}
                  >
                    <span className="nav-dropdown-item-title">{item.label}</span>
                    <span className="nav-dropdown-item-note">{item.note}</span>
                  </a>
                ))}
              </div>
            </div>

            <a href="#contact-us">Contact Us</a>
            <a href="#about-us">About Us</a>
          </nav>

          <div className="nav-actions">
            <a
              href="https://nexacare360hms.netlify.app/login"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-login-btn"
            >
              Live Web App <ExternalLink size={14} />
            </a>
            <button className="btn-primary nav-demo-btn" onClick={() => setDemoOpen(true)}>
              Book Demo
            </button>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-nav-drawer" className="mobile-drawer">
            <div className="mobile-drawer-links">
              <a href="#top" onClick={() => setMobileMenuOpen(false)}>
                Home
              </a>

              <div className="mobile-drawer-group">
                <button
                  type="button"
                  className="mobile-drawer-group-btn"
                  aria-expanded={mobileServiceOpen}
                  onClick={() => setMobileServiceOpen((v) => !v)}
                >
                  <span>Service</span>
                  <ChevronDown
                    size={16}
                    className={`nav-dropdown-chevron ${mobileServiceOpen ? 'is-rotated' : ''}`}
                  />
                </button>
                {mobileServiceOpen && (
                  <div className="mobile-drawer-sublinks">
                    {SERVICE_NAV_ITEMS.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a href="#contact-us" onClick={() => setMobileMenuOpen(false)}>
                Contact Us
              </a>
              <a href="#about-us" onClick={() => setMobileMenuOpen(false)}>
                About Us
              </a>
            </div>
            <div className="mobile-drawer-actions">
              <a
                href="https://nexacare360hms.netlify.app/login"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Launch Live Web App <ExternalLink size={15} />
              </a>
              <button
                className="btn-primary"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setDemoOpen(true);
                }}
              >
                Book Live Demo
              </button>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <main id="top">
        <section ref={heroSectionRef} className="hero-section">
          <HeroMotionBackground containerRef={heroSectionRef} />

          <div className="container hero-grid">
            <Reveal direction="left">
              <div className="hero-badge">
                <span className="pulse-dot" />
                Pure AI-Based Hospital Management Platform
              </div>

              <h1 className="hero-title">
                Smarter Care. <span className="gradient-text-light">Better Outcomes.</span>
                <br />
                One 360° Hospital OS.
              </h1>

              <p className="hero-subtitle">
                NexaCare 360 AI unifies Hospital Admin, Doctors, Nurse Stations, Pharmacy,
                Laboratory, and Finance into a single intelligent, cloud-based healthcare platform—with
                built-in AI forecasting, OCR automation, and real-time patient care tracking.
              </p>

              <div className="hero-cta-row">
                <a href="#dashboards" className="btn-primary">
                  Explore 6 Live Dashboards <ArrowRight size={18} />
                </a>
                <a
                  href="https://nexacare360hms.netlify.app/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Open Web App <ExternalLink size={16} />
                </a>
              </div>

              <div className="hero-stats-row">
                <div className="hero-stat-item">
                  <span className="hero-stat-num">
                    <CountUp end={6} suffix=" Portals" />
                  </span>
                  <span className="hero-stat-label">Role-Specific Dashboards</span>
                </div>
                <div className="hero-stat-item">
                  <span className="hero-stat-num">
                    <CountUp end={360} suffix="°" />
                  </span>
                  <span className="hero-stat-label">Patient Journey Visibility</span>
                </div>
                <div className="hero-stat-item">
                  <span className="hero-stat-num">
                    <CountUp end={100} suffix="%" />
                  </span>
                  <span className="hero-stat-label">Cloud &amp; Paperless Sync</span>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={140} className="hero-visual-col">
              <div className="floating-kpi floating-kpi-1">
                <div
                  className="floating-kpi-icon"
                  style={{ background: 'linear-gradient(135deg, #0057ff, #06b6d4)' }}
                >
                  <TrendingUp size={19} />
                </div>
                <div>
                  <strong>AI Revenue Forecast</strong>
                  <span>Real-time &amp; predictive BI</span>
                </div>
              </div>

              <div className="floating-kpi floating-kpi-2">
                <div
                  className="floating-kpi-icon"
                  style={{ background: 'linear-gradient(135deg, #10b981, #22c55e)' }}
                >
                  <Activity size={19} />
                </div>
                <div>
                  <strong>Emergency Code Blue</strong>
                  <span>Instant Nurse &amp; Bed Sync</span>
                </div>
              </div>

              <TiltFrame maxTilt={5} className="hero-visual-tilt">
                <HeroDevicesAssembly
                  onOpenLightbox={() =>
                    openLightbox(
                      '/images/devices-mockup.jpg',
                      'NexaCare 360 AI Multi-Device Experience',
                      'Seamless access across Desktop, Tablet, and Mobile for every hospital role'
                    )
                  }
                />
              </TiltFrame>
            </Reveal>
          </div>
        </section>

        {/* MARQUEE CAPABILITIES STRIP */}
        <div className="marquee-strip" aria-label="Platform Highlights">
          <div className="marquee-track">
            {[
              { icon: <ShieldCheck size={17} />, text: 'Secure & Compliant Healthcare Architecture' },
              { icon: <Cloud size={17} />, text: 'Cloud-Based & Infinitely Scalable' },
              { icon: <Sparkles size={17} />, text: 'AI Revenue & Expense Forecasting' },
              { icon: <HeartHandshake size={17} />, text: 'Better Patient Engagement & Portal' },
              { icon: <Zap size={17} />, text: '40% Faster Lab & Discharge Turnaround' },
              { icon: <Activity size={17} />, text: 'Real-Time Bed Census & Code Blue Alerts' },
              { icon: <ShieldCheck size={17} />, text: 'Secure & Compliant Healthcare Architecture' },
              { icon: <Cloud size={17} />, text: 'Cloud-Based & Infinitely Scalable' },
              { icon: <Sparkles size={17} />, text: 'AI Revenue & Expense Forecasting' },
              { icon: <HeartHandshake size={17} />, text: 'Better Patient Engagement & Portal' },
              { icon: <Zap size={17} />, text: '40% Faster Lab & Discharge Turnaround' },
              { icon: <Activity size={17} />, text: 'Real-Time Bed Census & Code Blue Alerts' },
            ].map((item, idx) => (
              <div key={idx} className="marquee-item">
                {item.icon}
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 6-DASHBOARD ROLE EXPLORER */}
        <DashboardExplorer onOpenLightbox={openLightbox} />

        {/* AI-POWERED SMART FEATURES (DARK NEON SECTION) */}
        <section id="ai-features" className="ai-section">
          <div className="container">
            <Reveal>
              <div className="section-header-center">
                <h2 className="section-title">
                  AI-Powered <span className="gradient-text-light">Smart Features</span>
                </h2>
              </div>
            </Reveal>

            <div className="ai-layout-grid">
              <Reveal direction="left">
                <TiltFrame maxTilt={4}>
                  <div
                    className="ai-promo-frame"
                    onClick={() =>
                      openLightbox(
                        '/images/promo-ai-features.jpg',
                        'NexaCare 360° AI-Powered Smart Features',
                        'AI Assistant, Clinical Decision Support, OCR, Automated Reports & Real-Time Analytics'
                      )
                    }
                  >
                    <img
                      src="/images/promo-ai-features.jpg"
                      alt="NexaCare 360 AI-Powered Smart Features Overview"
                    />
                  </div>
                </TiltFrame>
              </Reveal>

              <div className="ai-cards-grid">
                {AI_FEATURES.map((feat, i) => (
                  <Reveal key={feat.id} delay={i * 75}>
                    <SpotlightCard
                      className="ai-feature-card"
                      spotlightColor={`${feat.color}30`}
                    >
                      <div className="ai-card-top">
                        <div
                          className="ai-icon-box"
                          style={{
                            background: `${feat.color}22`,
                            color: feat.color,
                          }}
                        >
                          {AI_ICON_MAP[feat.id]}
                        </div>
                        <span className="ai-tag">{feat.tag}</span>
                      </div>
                      <h3>{feat.title}</h3>
                      <p>{feat.description}</p>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* COMPLETE 7-STEP PATIENT JOURNEY */}
        <section id="journey" className="journey-section">
          <div className="container">
            <Reveal>
              <div className="section-header-center">
                <h2 className="section-title">
                  Smart Care. <span className="gradient-text">Seamless Journey.</span>
                </h2>
              </div>
            </Reveal>

            <div className="journey-grid">
              <div className="journey-steps-list">
                {PATIENT_JOURNEY_STEPS.map((item, idx) => (
                  <Reveal key={item.step} direction="left" delay={idx * 65}>
                    <div className="journey-step-card">
                      <div className="journey-num" style={{ background: item.color }}>
                        {item.step}
                      </div>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal direction="right" delay={150}>
                <TiltFrame maxTilt={4}>
                  <div
                    className="promo-poster-card"
                    onClick={() =>
                      openLightbox(
                        '/images/promo-patient-journey.jpg',
                        'Complete Patient Journey Management',
                        '7-Stage Connected Care from Online Booking to Digital Patient Records'
                      )
                    }
                  >
                    <img
                      src="/images/promo-patient-journey.jpg"
                      alt="NexaCare AI 360 Complete Patient Journey"
                    />
                  </div>
                </TiltFrame>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SPECIALIZED CLINICAL DEPARTMENTS & PATIENT CARE PLATFORM */}
        <section id="departments" className="departments-section">
          <div className="container">
            <Reveal>
              <div className="section-header-center">
                <h2 className="section-title">
                  Specialized <span className="gradient-text">Clinical Departments</span>
                </h2>
              </div>
            </Reveal>

            <div className="departments-layout">
              <Reveal direction="left">
                <TiltFrame maxTilt={4}>
                  <div
                    className="promo-poster-card"
                    onClick={() =>
                      openLightbox(
                        '/images/promo-departments.jpg',
                        'Specialized Clinical Departments',
                        'Doctor & Nursing, OT Scheduling, Lab Automation, Radiology, PACS & EMR/EHR'
                      )
                    }
                  >
                    <img
                      src="/images/promo-departments.jpg"
                      alt="NexaCare 360 Specialized Clinical Departments"
                    />
                  </div>
                </TiltFrame>
              </Reveal>

              <div className="departments-cards-grid">
                {CLINICAL_DEPARTMENTS.map((dept, idx) => (
                  <Reveal key={dept.num} delay={idx * 70}>
                    <SpotlightCard
                      className="dept-card"
                      spotlightColor={`${dept.color}1e`}
                    >
                      <span className="dept-num-badge" style={{ background: dept.color }}>
                        {dept.num}
                      </span>
                      <h3>{dept.title}</h3>
                      <p>{dept.description}</p>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ALL-IN-ONE PATIENT CARE PLATFORM */}
        <section className="patient-care-section">
          <div className="container">
            <Reveal>
              <div className="patient-care-block">
                <div className="patient-care-grid">
                  <div>
                    <h3 className="section-title" style={{ fontSize: 'clamp(1.45rem, 2.2vw, 1.95rem)' }}>
                      Complete Patient Care <span className="gradient-text">Management Platform</span>
                    </h3>

                    <div className="pillars-mini-grid">
                      {PATIENT_PLATFORM_PILLARS.map((pillar) => (
                        <div key={pillar.title} className="pillar-mini-card">
                          <h4>{pillar.title}</h4>
                          <p>{pillar.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <TiltFrame maxTilt={4}>
                    <div
                      className="promo-poster-card"
                      onClick={() =>
                        openLightbox(
                          '/images/promo-patient-care.jpg',
                          'AI-Powered Complete Patient Care Management Platform',
                          'Patient History, Doctor Assignment, Video Counselling, Online Reports & Patient Portal'
                        )
                      }
                    >
                      <img
                        src="/images/promo-patient-care.jpg"
                        alt="NexaCare 360 AI Complete Patient Care Management Platform"
                      />
                    </div>
                  </TiltFrame>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ADVANTAGES */}
        <section id="advantages" className="advantages-section">
          <div className="container">
            <Reveal>
              <div className="section-header-center">
                <h2 className="section-title">
                  Why Modern Hospitals Choose <span className="gradient-text">NexaCare 360 AI</span>
                </h2>
              </div>
            </Reveal>

            <div className="advantages-grid">
              {HOSPITAL_ADVANTAGES.map((adv, idx) => (
                <Reveal key={adv.title} delay={idx * 80}>
                  <SpotlightCard className="advantage-card" spotlightColor="rgba(16, 185, 129, 0.16)">
                    <div className="advantage-metric gradient-text">{adv.metric}</div>
                    <div className="advantage-label">{adv.label}</div>
                    <h3>{adv.title}</h3>
                    <p>{adv.description}</p>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* REAL-WORLD RECEPTION SHOWCASE */}
        <section className="reception-section">
          <div className="container">
            <Reveal>
              <div className="reception-showcase">
                <div
                  className="reception-photo-wrap"
                  onClick={() =>
                    openLightbox(
                      '/images/hospital-reception.jpg',
                      'NexaCare 360 in Action at Hospital Reception',
                      'Real-time appointment scheduling, patient check-in, and queue coordination'
                    )
                  }
                >
                  <img
                    src="/images/hospital-reception.jpg"
                    alt="Hospital receptionist using NexaCare 360 scheduler with a patient"
                  />
                </div>

                <div>
                  <span className="section-pill">Built for Real Hospital Frontlines</span>
                  <h3 className="dashboard-role-title" style={{ marginBottom: 12 }}>
                    Effortless Front-Desk &amp; Ward Coordination
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
                    From the moment a patient walks up to reception, NexaCare 360 AI streamlines
                    check-in, doctor slot scheduling, ward direction, billing, and pharmacy handoffs
                    with zero paper bottlenecks.
                  </p>
                  <div className="modules-grid" style={{ marginBottom: 22 }}>
                    {[
                      'Instant Slot & Ward Scheduling',
                      'Zero Paper File Bottlenecks',
                      'Real-Time Doctor Queue Sync',
                      'Automated SMS & Portal Alerts',
                    ].map((pt) => (
                      <div key={pt} className="module-item">
                        <CheckCircle2 size={16} color="#10b981" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                  <button className="btn-primary" onClick={() => setDemoOpen(true)}>
                    Schedule a Hospital Walkthrough <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FINAL CTA BANNER / CONTACT US */}
        <section id="contact-us" className="cta-banner-section">
          <div className="container">
            <Reveal direction="scale">
              <div className="cta-banner-box">
                <h2>Ready to Transform Your Hospital with NexaCare 360 AI?</h2>
                <p>
                  Unite your Admin, Doctors, Nurses, Pharmacy, Laboratory, and Finance teams on one
                  AI-powered platform—and experience smarter care with better outcomes.
                </p>
                <div className="cta-banner-actions">
                  <button className="btn-primary" onClick={() => setDemoOpen(true)}>
                    Book a Personalized Demo <ArrowRight size={18} />
                  </button>
                  <a
                    href="https://nexacare360hms.netlify.app/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-white-outline"
                  >
                    Launch Live Web App <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER / ABOUT US */}
      <footer id="about-us" className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand-link" style={{ marginBottom: 14 }}>
                <img
                  src="/images/brand-logo.jpg"
                  alt="NexaCare 360 AI"
                  className="brand-logo-img"
                />
                <div className="brand-text-wrap">
                  <span className="brand-title" style={{ color: '#ffffff' }}>
                    NexaCare <span>360 AI</span>
                  </span>
                  <span className="brand-tagline" style={{ color: '#38bdf8' }}>
                    Smarter Care. Better Outcomes.
                  </span>
                </div>
              </div>
              <p style={{ fontSize: '0.88rem', maxWidth: 320 }}>
                AI-Powered Complete Hospital &amp; Patient Care Management Platform connecting every
                clinical and operational department in real time.
              </p>
            </div>

            <div>
              <h4>6 Role Dashboards</h4>
              <ul>
                <li><a href="#dashboards">Hospital Admin</a></li>
                <li><a href="#dashboards">Doctor Workspace</a></li>
                <li><a href="#dashboards">Nurse Station</a></li>
                <li><a href="#dashboards">Pharmacy &amp; Inventory</a></li>
                <li><a href="#dashboards">Laboratory Pipeline</a></li>
                <li><a href="#dashboards">Accountant &amp; AI Finance</a></li>
              </ul>
            </div>

            <div>
              <h4>Platform Capabilities</h4>
              <ul>
                <li><a href="#ai-features">AI Healthcare Assistant</a></li>
                <li><a href="#ai-features">OCR Document Processing</a></li>
                <li><a href="#journey">7-Step Patient Journey</a></li>
                <li><a href="#departments">OT &amp; PACS Integration</a></li>
                <li><a href="#advantages">Hospital ROI &amp; Safety</a></li>
              </ul>
            </div>

            <div>
              <h4>Get Started</h4>
              <ul>
                <li>
                  <a
                    href="https://nexacare360hms.netlify.app/login"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Web App Login
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => setDemoOpen(true)}
                    style={{ color: 'inherit', fontSize: 'inherit' }}
                  >
                    Request Live Demo
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {CURRENT_YEAR} NexaCare 360 AI Healthcare. All rights reserved.</span>
            <span>Built for Smarter Healthcare Operations</span>
          </div>
        </div>
      </footer>

      {/* MODALS */}
      <LightboxModal image={lightbox} onClose={() => setLightbox(null)} />
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}

export default App;
