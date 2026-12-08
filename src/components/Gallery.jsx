import { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lock,
  MessageSquare,
  PenTool,
  Rocket,
  X,
  ZoomIn,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const GALLERY_SCREENS = [
  {
    id: 'workspace',
    title: 'Workspace Overview',
    category: 'Home Feed',
    description: 'Track daily sprint momentum, active tasks, and team milestones at a glance.',
    accent: '#A78BFA',
    tint: 'rgba(167, 139, 250, 0.14)',
    icon: BarChart3,
    metrics: [
      { label: 'Active Tasks', val: '24' },
      { label: 'Completed', val: '92%' },
    ],
    rows: ['Design System Review', 'Mobile Onboarding v3', 'Release Candidate QA'],
  },
  {
    id: 'team-chat',
    title: 'Team Collaboration',
    category: 'Messaging',
    description: 'Threaded discussions attached directly to product screens and sprint cards.',
    accent: '#8EC5FC',
    tint: 'rgba(142, 197, 252, 0.2)',
    icon: MessageSquare,
    metrics: [
      { label: 'Online', val: '14' },
      { label: 'Threads', val: '8' },
    ],
    rows: ['Hannah shared wireframes', 'Marcus approved UI kit', 'Priya updated API docs'],
  },
  {
    id: 'whiteboard',
    title: 'Digital Whiteboard',
    category: 'Canvas',
    description: 'Sketch user journeys, sticky notes, and interface flows from any mobile device.',
    accent: '#34D399',
    tint: 'rgba(167, 232, 211, 0.35)',
    icon: PenTool,
    metrics: [
      { label: 'Boards', val: '12' },
      { label: 'Editors', val: '6' },
    ],
    rows: ['Onboarding Flow Map', 'Checkout Wireframe', 'Navigation Architecture'],
  },
  {
    id: 'analytics',
    title: 'Growth Analytics',
    category: 'Telemetry',
    description: 'Live conversion funnels, retention cohorts, and weekly active user growth.',
    accent: '#A78BFA',
    tint: 'rgba(167, 139, 250, 0.14)',
    icon: Rocket,
    metrics: [
      { label: 'Installs', val: '42.6k' },
      { label: 'Retention', val: '86%' },
    ],
    rows: ['iOS App Store +18%', 'Google Play +24%', 'Referral Invites +31%'],
  },
  {
    id: 'checklist',
    title: 'Launch Checklist',
    category: 'Releases',
    description: 'Automated pre-flight verification before pushing builds to production stores.',
    accent: '#8EC5FC',
    tint: 'rgba(142, 197, 252, 0.2)',
    icon: CheckCircle2,
    metrics: [
      { label: 'Checks', val: '16/16' },
      { label: 'Status', val: 'Ready' },
    ],
    rows: ['Asset Compression', 'Accessibility Audit', 'Store Metadata Sync'],
  },
  {
    id: 'security',
    title: 'Security & Access',
    category: 'Admin',
    description: 'Manage team roles, encrypted keys, and single sign-on policies from mobile.',
    accent: '#34D399',
    tint: 'rgba(167, 232, 211, 0.35)',
    icon: Lock,
    metrics: [
      { label: '2FA Users', val: '100%' },
      { label: 'Sessions', val: 'Secure' },
    ],
    rows: ['SSO Policy Enforced', 'Audit Trail Exported', 'API Tokens Rotated'],
  },
];

function AppScreenMockup({ screen }) {
  const Icon = screen.icon;
  return (
    <div className="gallery-preview-frame">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: '8px',
          borderBottom: '1px solid rgba(38, 50, 72, 0.08)',
        }}
      >
        <span style={{ fontWeight: 700, fontSize: '0.82rem', color: '#263248' }}>
          {screen.title}
        </span>
        <span
          style={{
            width: '26px',
            height: '26px',
            borderRadius: '8px',
            background: screen.tint,
            color: '#263248',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon size={14} />
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
        {screen.metrics.map((m) => (
          <div
            key={m.label}
            style={{
              background: '#F7F8FF',
              borderRadius: '10px',
              padding: '10px',
              border: '1px solid rgba(167, 139, 250, 0.14)',
            }}
          >
            <div style={{ fontSize: '0.68rem', color: '#7A8498' }}>{m.label}</div>
            <div
              style={{
                fontWeight: 800,
                fontSize: '1.02rem',
                color: '#263248',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {m.val}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
        {screen.rows.map((row, idx) => (
          <div
            key={row}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '9px 10px',
              borderRadius: '10px',
              background: idx === 0 ? screen.tint : '#F7F8FF',
              fontSize: '0.75rem',
              fontWeight: 600,
              color: '#263248',
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: screen.accent,
                flexShrink: 0,
              }}
            />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {row}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [ref, isVisible] = useScrollReveal(0.1);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_SCREENS.length) % GALLERY_SCREENS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_SCREENS.length));
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeScreen = selectedIndex !== null ? GALLERY_SCREENS[selectedIndex] : null;

  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Gallery</h2>
          <p>
            Explore responsive SoftLand screens designed for fast mobile workflows. Click any
            screen to inspect it in detail.
          </p>
        </div>

        <div ref={ref} className="gallery-grid">
          {GALLERY_SCREENS.map((screen, idx) => (
            <div
              key={screen.id}
              role="button"
              tabIndex={0}
              className={`gallery-item reveal reveal-delay-${(idx % 3) + 1} ${
                isVisible ? 'is-visible' : ''
              }`}
              onClick={() => setSelectedIndex(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedIndex(idx);
                }
              }}
              aria-label={`Preview ${screen.title} screen`}
            >
              <AppScreenMockup screen={screen} />

              <div className="gallery-caption">
                <div>
                  <h3>{screen.title}</h3>
                  <span>{screen.category}</span>
                </div>
                <span className="gallery-zoom-btn" aria-hidden="true">
                  <ZoomIn size={16} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activeScreen && (
        <div
          className="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeScreen.title} preview`}
          onClick={closeLightbox}
        >
          <div className="lightbox-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={closeLightbox}
              aria-label="Close gallery preview"
            >
              <X size={20} />
            </button>

            <div className="lightbox-stage">
              <button
                type="button"
                className="lightbox-nav-btn"
                onClick={showPrev}
                aria-label="Previous screen"
              >
                <ChevronLeft size={22} />
              </button>

              <div className="lightbox-phone-wrap">
                <AppScreenMockup screen={activeScreen} />
              </div>

              <button
                type="button"
                className="lightbox-nav-btn"
                onClick={showNext}
                aria-label="Next screen"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="lightbox-footer">
              <h3>{activeScreen.title}</h3>
              <p>{activeScreen.description}</p>
              <span className="lightbox-counter">
                {selectedIndex + 1} / {GALLERY_SCREENS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
