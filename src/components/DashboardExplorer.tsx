import React, { useState } from 'react';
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
  ExternalLink,
  Layers,
} from 'lucide-react';
import { DASHBOARD_ROLES, type DashboardRole } from '../data/nexacareData';
import { Reveal, SpotlightCard, TiltFrame } from './Effects';

interface DashboardExplorerProps {
  onOpenLightbox: (src: string, title: string, subtitle: string) => void;
}

const ROLE_ICONS: Record<string, React.ReactNode> = {
  admin: <Building2 size={18} />,
  doctor: <Stethoscope size={18} />,
  nurse: <HeartPulse size={18} />,
  pharmacy: <Pill size={18} />,
  laboratory: <FlaskConical size={18} />,
  accountant: <Calculator size={18} />,
};

export const DashboardExplorer: React.FC<DashboardExplorerProps> = ({ onOpenLightbox }) => {
  const [activeId, setActiveId] = useState<string>('admin');
  const [showSecondary, setShowSecondary] = useState<boolean>(false);

  const activeRole: DashboardRole =
    DASHBOARD_ROLES.find((r) => r.id === activeId) || DASHBOARD_ROLES[0];

  const handleSelectRole = (id: string) => {
    setActiveId(id);
    setShowSecondary(false);
  };

  const currentImage =
    showSecondary && activeRole.secondaryImage
      ? activeRole.secondaryImage
      : activeRole.primaryImage;

  return (
    <section id="dashboards" className="dashboards-section">
      <div className="container">
        <Reveal>
          <div className="section-header-center">
            <span className="section-pill">
              <Layers size={15} /> 6 Role-Based Live Workspaces
            </span>
            <h2 className="section-title">
              One Unified Platform. <span className="gradient-text">Six Specialized Dashboards.</span>
            </h2>
            <p className="section-subtitle">
              Every hospital team gets a purpose-built command center—synchronized in real time so
              administrators, doctors, nurses, pharmacists, lab technicians, and accountants work in
              perfect harmony.
            </p>
          </div>
        </Reveal>

        {/* Interactive Role Tabs */}
        <Reveal delay={100}>
          <div className="role-tabs-wrapper" role="tablist" aria-label="Hospital Dashboard Roles">
            {DASHBOARD_ROLES.map((role) => {
              const isActive = role.id === activeId;
              return (
                <button
                  key={role.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectRole(role.id)}
                  className={`role-tab-btn ${isActive ? 'active' : ''}`}
                  style={
                    isActive
                      ? ({ '--role-accent': role.accent } as React.CSSProperties)
                      : undefined
                  }
                >
                  <span className="role-tab-icon">{ROLE_ICONS[role.id]}</span>
                  <span>{role.shortName}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Dashboard Stage */}
        <div className="dashboard-stage" key={activeRole.id}>
          <div className="dashboard-stage-grid">
            {/* Left Column: Details & Modules */}
            <div className="dashboard-info-col">
              <div
                className="role-badge"
                style={{
                  background: `${activeRole.accent}15`,
                  color: activeRole.accent,
                  borderColor: `${activeRole.accent}35`,
                }}
              >
                <Sparkles size={14} />
                {activeRole.badgeText}
              </div>

              <h3 className="dashboard-role-title">{activeRole.name}</h3>
              <p className="dashboard-role-tagline">{activeRole.tagline}</p>
              <p className="dashboard-role-desc">{activeRole.description}</p>

              {/* 3 Key Metrics */}
              <div className="dashboard-metrics-grid">
                {activeRole.metrics.map((m) => (
                  <SpotlightCard
                    key={m.label}
                    className="dashboard-metric-card"
                    spotlightColor={`${activeRole.accent}22`}
                    enableTilt={false}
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
                  {activeRole.modules.map((mod) => (
                    <div key={mod} className="module-item">
                      <CheckCircle2 size={16} style={{ color: activeRole.accent, flexShrink: 0 }} />
                      <span>{mod}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Advantages */}
              <div className="dashboard-advantages">
                <h4>Key Operational Advantages</h4>
                <ul>
                  {activeRole.advantages.map((adv) => (
                    <li key={adv}>{adv}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Interactive Browser Mockup */}
            <div className="dashboard-preview-col">
              <TiltFrame maxTilt={4}>
                <div className="browser-mockup">
                  <div className="browser-topbar">
                    <div className="browser-dots">
                      <span className="dot red" />
                      <span className="dot yellow" />
                      <span className="dot green" />
                    </div>
                    <div className="browser-url">
                      nexacare360hms.netlify.app/{activeRole.id}
                    </div>
                    <button
                      className="browser-zoom-btn"
                      onClick={() =>
                        onOpenLightbox(currentImage, activeRole.name, activeRole.tagline)
                      }
                      title="Inspect Fullscreen"
                    >
                      <Maximize2 size={15} />
                      <span>Zoom</span>
                    </button>
                  </div>

                  <div
                    className="browser-screen"
                    onClick={() =>
                      onOpenLightbox(currentImage, activeRole.name, activeRole.tagline)
                    }
                  >
                    <img
                      src={currentImage}
                      alt={`${activeRole.name} screenshot`}
                      className="dashboard-screenshot"
                    />
                    <div className="screen-hover-overlay">
                      <span className="zoom-pill">
                        <Maximize2 size={16} /> Click to inspect high-res dashboard
                      </span>
                    </div>
                  </div>
                </div>
              </TiltFrame>

              {/* Secondary View Toggle (Pharmacy & Accountant) */}
              {activeRole.secondaryImage && (
                <div className="secondary-toggle-bar">
                  <button
                    className={`view-switch-btn ${!showSecondary ? 'active' : ''}`}
                    onClick={() => setShowSecondary(false)}
                  >
                    Overview Dashboard
                  </button>
                  <button
                    className={`view-switch-btn ${showSecondary ? 'active' : ''}`}
                    onClick={() => setShowSecondary(true)}
                  >
                    {activeRole.id === 'pharmacy'
                      ? 'Inventory Health & Sales'
                      : 'AI Revenue & Expense Forecast'}
                  </button>
                </div>
              )}

              <div className="preview-footer-link">
                <a
                  href="https://nexacare360hms.netlify.app/login"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Try {activeRole.shortName} Portal on Live Web App <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
