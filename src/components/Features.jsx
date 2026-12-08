import { Check, Layers, ShieldCheck, Smartphone } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

function FeatureRow({ reverse, media, title, leadItalic, description, checklist }) {
  const [ref, isVisible] = useScrollReveal(0.12);

  return (
    <article
      ref={ref}
      className={`feature-row ${reverse ? 'reverse' : ''} reveal ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="feature-media">
        <div className="feature-media-box">{media}</div>
      </div>

      <div className="feature-content">
        <h3>{title}</h3>
        {leadItalic && <p className="feature-lead-italic">{leadItalic}</p>}
        {description && <p>{description}</p>}
        {checklist && checklist.length > 0 && (
          <ul className="feature-checklist">
            {checklist.map((item) => (
              <li key={item}>
                <Check size={18} className="feature-checklist-icon" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function Features() {
  return (
    <section id="features" className="section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Features</h2>
          <p>
            Thoughtfully crafted capabilities designed to keep mobile launches smooth, secure, and
            always on schedule.
          </p>
        </div>

        <div className="features-list">
          {/* Feature 1 */}
          <FeatureRow
            reverse={false}
            media={
              <img
                src="/src/assets/images/feature_workflow_sync_1796750213893.jpg"
                alt="SoftLand real-time cloud synchronization and analytics dashboard illustration"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            }
            title="Real-Time Cloud Sync & Performance Insights"
            leadItalic="Stay aligned across every workstation and mobile device with instant two-way cloud synchronization."
            checklist={[
              'Live telemetry dashboards tracking active installs and daily retention.',
              'Automatic conflict-free state syncing across web and mobile apps.',
              'Exportable weekly summaries for leadership and product reviews.',
            ]}
          />

          {/* Feature 2 */}
          <FeatureRow
            reverse={true}
            media={
              <img
                src="/src/assets/images/feature_security_mobile_1796750214377.jpg"
                alt="SoftLand mobile security shield and encrypted data protection illustration"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            }
            title="Enterprise-Grade Mobile Security & Privacy"
            leadItalic="Protect sensitive product roadmaps, customer feedback, and API credentials with zero-trust encryption."
            description="Every SoftLand workspace enforces strict role-based permissions, encrypted cloud storage, and detailed audit logs so growing teams can collaborate openly without compromising security."
          />

          {/* Feature 3 */}
          <FeatureRow
            reverse={false}
            media={
              <div className="feature-ui-panel" aria-label="Sprint velocity preview panel">
                <div className="feature-ui-card">
                  <div className="feature-ui-row">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '10px',
                          background: 'linear-gradient(135deg, #A78BFA 0%, #8EC5FC 100%)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#FFFFFF',
                        }}
                      >
                        <Layers size={18} />
                      </span>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#263248' }}>
                          Release Readiness
                        </div>
                        <div style={{ fontSize: '0.76rem', color: '#7A8498' }}>
                          Sprint 14 · Mobile Core
                        </div>
                      </div>
                    </div>
                    <strong style={{ color: '#8B5CF6', fontSize: '1rem' }}>94%</strong>
                  </div>

                  <div className="feature-ui-bar-group">
                    <div>
                      <div className="feature-ui-bar-label">
                        <span>UI Component QA</span>
                        <span>98%</span>
                      </div>
                      <div className="feature-ui-bar-track">
                        <div className="feature-ui-bar-fill" style={{ width: '98%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="feature-ui-bar-label">
                        <span>API Integration</span>
                        <span>91%</span>
                      </div>
                      <div className="feature-ui-bar-track">
                        <div className="feature-ui-bar-fill mint" style={{ width: '91%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="feature-ui-card">
                  <div className="feature-ui-row">
                    <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#263248' }}>
                      Automated Build Checks
                    </span>
                    <span
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        color: '#065F46',
                        background: 'rgba(167, 232, 211, 0.45)',
                        padding: '4px 10px',
                        borderRadius: '8px',
                      }}
                    >
                      All Passing
                    </span>
                  </div>
                </div>
              </div>
            }
            title="Instant Sprint Velocity & Milestone Tracking"
            description="Keep launches predictable with visual readiness meters, automated QA gates, and clear ownership across every release task."
            checklist={[
              'Automated progress bars updated directly from pull requests.',
              'Clear blocker alerts before release deadlines slip.',
              'Custom milestone templates for recurring App Store updates.',
            ]}
          />

          {/* Feature 4 */}
          <FeatureRow
            reverse={true}
            media={
              <div className="feature-ui-panel" aria-label="Cross-platform publishing panel">
                <div className="feature-ui-card">
                  <div className="feature-ui-row" style={{ marginBottom: '12px' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#263248' }}>
                      Distribution Channels
                    </span>
                    <Smartphone size={18} color="#8B5CF6" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div
                      className="feature-ui-row"
                      style={{
                        padding: '10px 12px',
                        background: '#F7F8FF',
                        borderRadius: '10px',
                      }}
                    >
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#263248' }}>
                        iOS App Store Build
                      </span>
                      <span style={{ fontSize: '0.78rem', color: '#8B5CF6', fontWeight: 600 }}>
                        Verified
                      </span>
                    </div>
                    <div
                      className="feature-ui-row"
                      style={{
                        padding: '10px 12px',
                        background: '#F7F8FF',
                        borderRadius: '10px',
                      }}
                    >
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#263248' }}>
                        Google Play Bundle
                      </span>
                      <span style={{ fontSize: '0.78rem', color: '#15803D', fontWeight: 600 }}>
                        Published
                      </span>
                    </div>
                  </div>
                </div>

                <div className="feature-ui-card">
                  <div className="feature-ui-row">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ShieldCheck size={18} color="#8B5CF6" />
                      <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#263248' }}>
                        Zero-Downtime Rollout Active
                      </span>
                    </div>
                    <span style={{ fontSize: '0.78rem', color: '#7A8498' }}>100%</span>
                  </div>
                </div>
              </div>
            }
            title="Seamless Multi-Platform App Publishing"
            leadItalic="Ship consistent experiences to iOS, Android, and desktop users from one unified release pipeline."
            description="Preview store screenshots, coordinate staged rollouts, and monitor post-launch crash-free rates in real time without juggling separate dashboards."
          />
        </div>
      </div>
    </section>
  );
}
