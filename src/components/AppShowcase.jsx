import { ArrowRight, Check } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const SHOWCASE_ITEMS = [
  {
    title: 'Save Your Time to Using SoftLand',
    description:
      'Automate recurring project check-ins, consolidate design approvals, and keep every launch milestone visible in one intuitive mobile and web workspace.',
    points: [
      'Smart sprint scheduling with automated team reminders',
      'One-tap approval workflows across iOS, Android, and desktop',
      'Instant daily progress digests tailored to your role',
    ],
    image: '/src/assets/images/showcase_save_time_1796750211690.jpg',
    alt: 'SoftLand mobile productivity dashboard, calendar, and time-saving checklist illustration',
    reverse: false,
  },
  {
    title: 'Explore Your Team',
    description:
      'Gain instant clarity into who is working on what. Coordinate across product, design, and engineering with live presence indicators and shared task boards.',
    points: [
      'Real-time workload balance across active product squads',
      'Contextual comment threads pinned directly to tasks',
      'Role-based workspace permissions with zero setup friction',
    ],
    image: '/src/assets/images/showcase_explore_team_1796750212820.jpg',
    alt: 'Team collaboration workspace illustration with connected profile cards and charts',
    reverse: true,
  },
  {
    title: 'Digital Whiteboard',
    description:
      'Turn early ideas into structured user journeys together. Sketch wireframes, arrange sticky notes, and map app flows on an infinite collaborative canvas.',
    points: [
      'Multiplayer cursors with lag-free live drawing and sticky notes',
      'Built-in mobile wireframe templates and flowchart connectors',
      'Convert whiteboard cards directly into tracked sprint tasks',
    ],
    image: '/src/assets/images/showcase_digital_whiteboard_1796750213038.jpg',
    alt: 'Interactive digital whiteboard illustration with sticky notes, flowcharts, and cursors',
    reverse: false,
  },
  {
    title: 'Design to Development',
    description:
      'Bridge the gap between visual prototypes and production code. Inspect spacing, color tokens, and responsive breakpoints without switching tools.',
    points: [
      'Live design token sync for typography, spacing, and palettes',
      'Clean component specs ready for React and native mobile builds',
      'Side-by-side preview comparing design artboards with live builds',
    ],
    image: '/src/assets/images/showcase_design_dev_1796750213405.jpg',
    alt: 'Design artboards transforming into code blocks and mobile interface illustration',
    reverse: true,
  },
];

function ShowcaseRow({ item }) {
  const [ref, isVisible] = useScrollReveal(0.12);

  const scrollToPricing = () => {
    const el = document.getElementById('pricing');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <article
      ref={ref}
      className={`showcase-row ${item.reverse ? 'reverse' : ''} reveal ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="showcase-text">
        <h3>{item.title}</h3>
        <p className="showcase-lead">{item.description}</p>

        <ul className="showcase-points">
          {item.points.map((point) => (
            <li key={point}>
              <span className="check-badge" aria-hidden="true">
                <Check size={14} strokeWidth={2.6} />
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <button type="button" className="btn btn-outline" onClick={scrollToPricing}>
          <span>Explore Plans</span>
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="showcase-media">
        <div className="showcase-img-frame">
          <img src={item.image} alt={item.alt} loading="lazy" referrerPolicy="no-referrer" />
        </div>
      </div>
    </article>
  );
}

export default function AppShowcase() {
  return (
    <section id="showcase" className="section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Save Your Time to Using SoftLand</h2>
          <p>
            From initial brainstorms on a digital whiteboard to polished app releases, every stage of
            your product lifecycle lives in one place.
          </p>
        </div>

        <div className="showcase-list">
          {SHOWCASE_ITEMS.map((item) => (
            <ShowcaseRow key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
