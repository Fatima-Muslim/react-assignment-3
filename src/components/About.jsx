import { useState } from 'react';
import { ArrowRight, Building2, ClipboardCheck, Command, TrendingUp } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ABOUT_CARDS = [
  {
    icon: Building2,
    title: 'Unified Workspace',
    description:
      'Keep roadmaps, design systems, and release schedules connected across desktop and mobile teams.',
  },
  {
    icon: ClipboardCheck,
    title: 'Smart Automation',
    description:
      'Eliminate manual handoffs with instant milestone updates, sprint checklists, and status alerts.',
  },
  {
    icon: Command,
    title: 'Visual Collaboration',
    description:
      'Co-create flows on interactive boards, review live prototypes, and capture stakeholder feedback.',
  },
  {
    icon: TrendingUp,
    title: 'Reliable Performance',
    description:
      'Monitor user adoption, retention trends, and cloud stability from one intuitive dashboard.',
  },
];

export default function About() {
  const [expanded, setExpanded] = useState(false);
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section">
      <div className="container">
        <div ref={ref} className={`about-grid reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="about-copy">
            <span className="about-kicker">About Us</span>
            <h2>Built to streamline how modern teams launch mobile apps</h2>
            <p>
              SoftLand unites product planning, collaborative whiteboarding, and real-time analytics
              in a lightweight workspace. Whether you are shipping your first release or scaling
              across global teams, every workflow stays clear and fast.
            </p>

            <div className={`about-extra ${expanded ? 'expanded' : ''}`}>
              <div className="about-extra-box">
                Designed around calm, distraction-free collaboration, SoftLand helps product
                managers, designers, and developers cut review cycles in half while maintaining
                pixel-accurate handoffs from concept to App Store launch.
              </div>
            </div>

            <button
              type="button"
              className="btn btn-gradient"
              onClick={() => setExpanded((prev) => !prev)}
            >
              <span>{expanded ? 'Show Less' : 'Read More'}</span>
              <ArrowRight size={17} />
            </button>
          </div>

          <div className="about-cards-grid">
            {ABOUT_CARDS.map((card, index) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className={`about-card reveal reveal-delay-${(index % 3) + 1} ${
                    isVisible ? 'is-visible' : ''
                  }`}
                >
                  <div className="about-card-icon" aria-hidden="true">
                    <Icon size={26} strokeWidth={1.9} />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
