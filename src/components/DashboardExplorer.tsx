import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Building2,
  Stethoscope,
  HeartPulse,
  Pill,
  FlaskConical,
  Calculator,
  CheckCircle2,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import { DASHBOARD_ROLES, type DashboardRole } from '../data/nexacareData';
import { Reveal, SpotlightCard } from './Effects';
import { DashboardMotionBackground } from './DashboardMotionBackground';

interface DashboardExplorerProps {
  onOpenLightbox: (src: string, title: string, subtitle: string) => void;
}

interface DashboardLayer {
  key: string;
  roleIndex: number;
  isSecondary: boolean;
  src: string;
  title: string;
  subtitle: string;
  urlSlug: string;
  accent: string;
}

const SLIDE_INTERVAL_MS = 5500;

const ROLE_ICONS: Record<string, React.ReactNode> = {
  admin: <Building2 size={18} />,
  doctor: <Stethoscope size={18} />,
  nurse: <HeartPulse size={18} />,
  pharmacy: <Pill size={18} />,
  laboratory: <FlaskConical size={18} />,
  accountant: <Calculator size={18} />,
};

export const DashboardExplorer: React.FC<DashboardExplorerProps> = ({ onOpenLightbox }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const [showSecondary, setShowSecondary] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const sectionRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const totalSlides = DASHBOARD_ROLES.length;
  const activeRole: DashboardRole = DASHBOARD_ROLES[activeIndex] || DASHBOARD_ROLES[0];

  const allLayers = useMemo<DashboardLayer[]>(() => {
    const items: DashboardLayer[] = [];
    DASHBOARD_ROLES.forEach((role, roleIndex) => {
      items.push({
        key: `${role.id}-primary`,
        roleIndex,
        isSecondary: false,
        src: role.primaryImage,
        title: role.name,
        subtitle: role.tagline,
        urlSlug: role.id,
        accent: role.accent,
      });
      if (role.secondaryImage) {
        items.push({
          key: `${role.id}-secondary`,
          roleIndex,
          isSecondary: true,
          src: role.secondaryImage,
          title: role.secondaryCaption || role.name,
          subtitle: role.tagline,
          urlSlug: `${role.id}/analytics`,
          accent: role.accent,
        });
      }
    });
    return items;
  }, []);

  const frontLayerIndex = useMemo(() => {
    const matchIdx = allLayers.findIndex(
      (layer) => layer.roleIndex === activeIndex && layer.isSecondary === showSecondary
    );
    return matchIdx >= 0 ? matchIdx : 0;
  }, [allLayers, activeIndex, showSecondary]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const goToIndex = useCallback(
    (targetIdx: number, explicitDir?: 'next' | 'prev') => {
      const normalized = ((targetIdx % totalSlides) + totalSlides) % totalSlides;
      if (normalized === activeIndex) {
        setShowSecondary(false);
        return;
      }
      const dir = explicitDir ?? (normalized > activeIndex ? 'next' : 'prev');
      setSlideDir(dir);
      setActiveIndex(normalized);
      setShowSecondary(false);
    },
    [activeIndex, totalSlides]
  );

  const goNext = useCallback(() => {
    goToIndex(activeIndex + 1, 'next');
  }, [activeIndex, goToIndex]);

  const goPrev = useCallback(() => {
    goToIndex(activeIndex - 1, 'prev');
  }, [activeIndex, goToIndex]);

  const selectLayer = (layer: DashboardLayer) => {
    if (layer.roleIndex === activeIndex) {
      setShowSecondary(layer.isSecondary);
    } else {
      const dir = layer.roleIndex > activeIndex ? 'next' : 'prev';
      setSlideDir(dir);
      setActiveIndex(layer.roleIndex);
      setShowSecondary(layer.isSecondary);
    }
  };

  const effectivelyPaused = isHovered || !isInView || prefersReducedMotion;

  useEffect(() => {
    if (effectivelyPaused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setSlideDir('next');
        setActiveIndex((prev) => (prev + 1) % totalSlides);
        setShowSecondary(false);
      }
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [effectivelyPaused, totalSlides]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <section
      id="dashboards"
      ref={sectionRef}
      className="dashboards-section"
      style={{ '--role-accent': activeRole.accent } as React.CSSProperties}
    >
      {/* Creative Soft Animated Liquid-Aurora + Live Canvas Motion Backdrop */}
      <div className="liquid-glass-ambient" aria-hidden="true">
        <div className="dashboards-soft-mesh" />
        <div className="dashboards-aurora-ribbon dashboards-aurora-ribbon-1" />
        <div className="dashboards-aurora-ribbon dashboards-aurora-ribbon-2" />
        <div className="liquid-orb liquid-orb-1" />
        <div className="liquid-orb liquid-orb-2" />
        <div className="liquid-orb liquid-orb-3" />
        <DashboardMotionBackground containerRef={sectionRef} accentColor={activeRole.accent} />
      </div>

      <div className="container dashboards-container">
        <Reveal>
          <div className="section-header-center">
            <h2 className="section-title">
              One Unified Platform. <span className="gradient-text">Six Specialized Dashboards.</span>
            </h2>
          </div>
        </Reveal>

        {/* Interactive Liquid Glass Role Tabs */}
        <Reveal delay={100}>
          <div className="role-tabs-wrapper" role="tablist" aria-label="Hospital Dashboard Roles">
            {DASHBOARD_ROLES.map((role, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={role.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goToIndex(idx)}
                  className={`role-tab-btn ${isActive ? 'active' : ''}`}
                  style={
                    isActive
                      ? ({ '--role-accent': role.accent } as React.CSSProperties)
                      : undefined
                  }
                >
                  <span className="role-tab-icon">{ROLE_ICONS[role.id]}</span>
                  <span>{role.shortName}</span>
                  {isActive && !effectivelyPaused && (
                    <span
                      key={`tab-progress-${activeIndex}`}
                      className="role-tab-progress"
                      style={{ animationDuration: `${SLIDE_INTERVAL_MS}ms` }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Liquid Glass Slideshow Stage */}
        <div
          className="dashboard-slideshow-shell"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onKeyDown={handleStageKeyDown}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Six Specialized Hospital Dashboards Slideshow"
        >
          <div
            className="dashboard-stage liquid-glass-stage"
            style={{ '--role-accent': activeRole.accent } as React.CSSProperties}
          >
            {/* Specular Glass Highlight Sweep */}
            <div key={`sheen-${activeRole.id}`} className="liquid-glass-sheen" aria-hidden="true" />

            <div className="dashboard-stage-grid">
              {/* Left Column: Details & Modules */}
              <div
                key={`${activeRole.id}-${slideDir}`}
                className={`dashboard-info-col info-slide-${slideDir}`}
              >
                <div
                  className="role-badge motion-stagger"
                  style={{
                    '--stagger': '40ms',
                    background: `${activeRole.accent}18`,
                    color: activeRole.accent,
                    borderColor: `${activeRole.accent}40`,
                  } as React.CSSProperties}
                >
                  <Sparkles size={14} />
                  {activeRole.badgeText}
                </div>

                <h3
                  className="dashboard-role-title motion-stagger"
                  style={{ '--stagger': '90ms' } as React.CSSProperties}
                >
                  {activeRole.name}
                </h3>
                <p
                  className="dashboard-role-tagline motion-stagger"
                  style={{ '--stagger': '140ms', color: activeRole.accent } as React.CSSProperties}
                >
                  {activeRole.tagline}
                </p>

                {/* 3 Key Metrics */}
                <div className="dashboard-metrics-grid">
                  {activeRole.metrics.map((m, idx) => (
                    <SpotlightCard
                      key={m.label}
                      className="dashboard-metric-card liquid-glass-tile motion-stagger"
                      spotlightColor={`${activeRole.accent}24`}
                      enableTilt={false}
                      style={{ '--stagger': `${180 + idx * 55}ms` } as React.CSSProperties}
                    >
                      <div className="metric-val" style={{ color: activeRole.accent }}>
                        {m.value}
                      </div>
                      <div className="metric-lbl">{m.label}</div>
                      <div className="metric-note">{m.note}</div>
                    </SpotlightCard>
                  ))}
                </div>

                {/* Modules Checklist */}
                <div className="dashboard-modules-box">
                  <h4>Included Modules & Capabilities</h4>
                  <div className="modules-grid">
                    {activeRole.modules.map((mod, idx) => (
                      <div
                        key={mod}
                        className="module-item liquid-glass-pill motion-stagger"
                        style={{ '--stagger': `${260 + idx * 35}ms` } as React.CSSProperties}
                      >
                        <CheckCircle2 size={16} style={{ color: activeRole.accent, flexShrink: 0 }} />
                        <span>{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: All Dashboard Images Stacked in Interactive 3D Layers */}
              <div className="dashboard-preview-col">
                <div className="layers-3d-deck" aria-label="3D Layered Dashboard Showcase">
                  <div className="layers-3d-stage">
                    {allLayers.map((layer, idx) => {
                      const offset = (idx - frontLayerIndex + allLayers.length) % allLayers.length;
                      const isFront = offset === 0;

                      return (
                        <div
                          key={layer.key}
                          className={`layer-3d-card ${isFront ? 'is-front' : 'is-behind'}`}
                          style={
                            {
                              '--layer-offset': offset,
                              '--layer-accent': layer.accent,
                              zIndex: allLayers.length - offset,
                              opacity: isFront ? 1 : Math.max(0.68, 1 - offset * 0.045),
                            } as React.CSSProperties
                          }
                          onClick={() => {
                            if (isFront) {
                              onOpenLightbox(layer.src, layer.title, layer.subtitle);
                            } else {
                              selectLayer(layer);
                            }
                          }}
                          role="button"
                          tabIndex={0}
                          aria-label={
                            isFront
                              ? `Inspect ${layer.title} in fullscreen`
                              : `Bring ${layer.title} to front`
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              if (isFront) {
                                onOpenLightbox(layer.src, layer.title, layer.subtitle);
                              } else {
                                selectLayer(layer);
                              }
                            }
                          }}
                        >
                          <div className="browser-glass-bezel">
                            <div className="browser-mockup">
                              <div className="browser-topbar">
                                <div className="browser-dots">
                                  <span className="dot red" />
                                  <span className="dot yellow" />
                                  <span className="dot green" />
                                </div>
                                <div className="browser-url">
                                  nexacare360hms.netlify.app/{layer.urlSlug}
                                </div>
                                {isFront && (
                                  <button
                                    type="button"
                                    className="browser-zoom-btn"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onOpenLightbox(layer.src, layer.title, layer.subtitle);
                                    }}
                                    title="Inspect Fullscreen"
                                  >
                                    <Maximize2 size={15} />
                                    <span>Zoom</span>
                                  </button>
                                )}
                              </div>

                              <div className="browser-screen">
                                <img
                                  src={layer.src}
                                  alt={`${layer.title} screenshot`}
                                  className="dashboard-screenshot"
                                  draggable={false}
                                />
                                {isFront && (
                                  <div className="screen-hover-overlay">
                                    <span className="zoom-pill">
                                      <Maximize2 size={16} /> Click to inspect high-res dashboard
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
