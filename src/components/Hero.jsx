import { useState } from 'react';
import { CheckCircle2, Play, Smartphone, TrendingUp, Users, Zap } from 'lucide-react';
import '../styles/Hero.css';

export default function Hero() {
  const [storeNotice, setStoreNotice] = useState('');

  const handleStoreClick = (platform) => {
    setStoreNotice(`SoftLand for ${platform} is ready — explore screens below.`);
    setTimeout(() => {
      setStoreNotice('');
    }, 3500);
  };

  return (
    <section id="hero" className="hero">
      {/* Subtle Decorative Floating Circles */}
      <div className="hero-decor-circle hero-circle-1" aria-hidden="true" />
      <div className="hero-decor-circle hero-circle-2" aria-hidden="true" />
      <div className="hero-decor-circle hero-circle-3" aria-hidden="true" />

      <div className="container">
        <div className="hero-grid">
          {/* Left Copy Column */}
          <div className="hero-content">
            <h1>Promote Your App with SoftLand</h1>
            <p>
              We are a team of talented designers and engineers crafting sleek mobile apps and
              connected workspaces that help your product stand out and grow effortlessly.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="store-btn store-btn-primary"
                onClick={() => handleStoreClick('Google Play')}
              >
                <Play size={20} fill="currentColor" aria-hidden="true" />
                <span className="store-btn-text">
                  <span className="store-btn-sub">Get it on</span>
                  <span className="store-btn-main">Google Play</span>
                </span>
              </button>

              <button
                type="button"
                className="store-btn store-btn-secondary"
                onClick={() => handleStoreClick('App Store')}
              >
                <Smartphone size={20} aria-hidden="true" />
                <span className="store-btn-text">
                  <span className="store-btn-sub">Download on the</span>
                  <span className="store-btn-main">App Store</span>
                </span>
              </button>
            </div>

            {storeNotice && (
              <p
                role="status"
                style={{
                  marginTop: '14px',
                  marginBottom: 0,
                  fontSize: '0.9rem',
                  color: '#5B46D6',
                  fontWeight: 500,
                }}
              >
                {storeNotice}
              </p>
            )}
          </div>

          {/* Right Dual Smartphone Mockup Column */}
          <div className="hero-phones-stage" aria-label="SoftLand mobile app preview mockups">
            <div className="hero-glow-ring" aria-hidden="true" />

            {/* Front Smartphone Mockup */}
            <div className="phone-wrapper phone-wrapper-front">
              <div className="phone-device">
                <div className="phone-notch" />
                <div className="phone-screen">
                  <div className="phone-top-bar">
                    <span className="phone-brand-title">SoftLand</span>
                    <span className="phone-avatar-dot">SL</span>
                  </div>

                  <div className="phone-hero-card">
                    <div className="phone-hero-label">Monthly Active Growth</div>
                    <div className="phone-hero-value">+148.4%</div>
                    <div className="phone-progress-track">
                      <div className="phone-progress-fill" />
                    </div>
                  </div>

                  <div className="phone-mini-chart">
                    <div className="phone-mini-chart-header">
                      <span>Weekly Engagement</span>
                      <TrendingUp size={13} color="#8B5CF6" />
                    </div>
                    <div className="phone-bars">
                      <div className="phone-bar" style={{ height: '42%' }} />
                      <div className="phone-bar" style={{ height: '60%' }} />
                      <div className="phone-bar" style={{ height: '48%' }} />
                      <div className="phone-bar" style={{ height: '78%' }} />
                      <div className="phone-bar active" style={{ height: '94%' }} />
                      <div className="phone-bar" style={{ height: '70%' }} />
                    </div>
                  </div>

                  <div className="phone-task-list">
                    <div className="phone-task-item">
                      <span className="phone-task-icon mint">
                        <CheckCircle2 size={14} />
                      </span>
                      <div className="phone-task-lines">
                        <span className="phone-line-title">UI Kit Synced</span>
                        <span className="phone-line-sub">24 components updated</span>
                      </div>
                    </div>

                    <div className="phone-task-item">
                      <span className="phone-task-icon lavender">
                        <Zap size={14} />
                      </span>
                      <div className="phone-task-lines">
                        <span className="phone-line-title">Sprint Release v2.4</span>
                        <span className="phone-line-sub">Ready for deployment</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Back Smartphone Mockup */}
            <div className="phone-wrapper phone-wrapper-back">
              <div className="phone-device phone-device-secondary">
                <div className="phone-notch" />
                <div className="phone-screen phone-screen-alt">
                  <div className="phone-top-bar">
                    <span className="phone-brand-title">Team Hub</span>
                    <Users size={15} color="#8B5CF6" />
                  </div>

                  <div className="phone-stat-grid">
                    <div className="phone-stat-box">
                      <div className="phone-stat-num">18.2k</div>
                      <div className="phone-stat-lbl">App Installs</div>
                    </div>
                    <div className="phone-stat-box">
                      <div className="phone-stat-num">99.9%</div>
                      <div className="phone-stat-lbl">Cloud Uptime</div>
                    </div>
                  </div>

                  <div className="phone-task-list">
                    <div className="phone-task-item">
                      <span className="phone-task-icon sky">
                        <Users size={14} />
                      </span>
                      <div className="phone-task-lines">
                        <span className="phone-line-title">Design Review</span>
                        <span className="phone-line-sub">5 members active</span>
                      </div>
                    </div>

                    <div className="phone-task-item">
                      <span className="phone-task-icon mint">
                        <CheckCircle2 size={14} />
                      </span>
                      <div className="phone-task-lines">
                        <span className="phone-line-title">Whiteboard Flow</span>
                        <span className="phone-line-sub">Approved by lead</span>
                      </div>
                    </div>

                    <div className="phone-task-item">
                      <span className="phone-task-icon lavender">
                        <TrendingUp size={14} />
                      </span>
                      <div className="phone-task-lines">
                        <span className="phone-line-title">Conversion Funnel</span>
                        <span className="phone-line-sub">+24% this week</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature SoftLand Bottom Wave Curve */}
      <div className="hero-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path
            d="M0,45 C240,95 480,0 720,42 C960,84 1200,15 1440,52 L1440,90 L0,90 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
