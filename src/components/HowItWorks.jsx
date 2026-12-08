import { useScrollReveal } from '../hooks/useScrollReveal';

const STEPS = [
  {
    number: '01',
    title: 'Sign Up',
    description:
      'Create your SoftLand workspace in seconds using your work email and invite your product, design, and engineering teammates.',
  },
  {
    number: '02',
    title: 'Configure Workspace',
    description:
      'Import existing design boards, connect your release checklist, and customize notifications for every sprint milestone.',
  },
  {
    number: '03',
    title: 'Enjoy the App',
    description:
      'Track adoption metrics, collaborate on the digital whiteboard, and ship polished app updates with confidence.',
  },
];

export default function HowItWorks() {
  const [ref, isVisible] = useScrollReveal(0.14);

  return (
    <section id="how-it-works" className="section">
      <div className="container">
        <div className="section-header">
          <h2>How SoftLand Works</h2>
          <p>
            Get your entire team onboarded and shipping faster in three straightforward steps.
          </p>
        </div>

        <div ref={ref} className="steps-grid">
          {STEPS.map((step, index) => (
            <article
              key={step.number}
              className={`step-card reveal reveal-delay-${index + 1} ${
                isVisible ? 'is-visible' : ''
              }`}
            >
              <span className="step-number">Step {step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
