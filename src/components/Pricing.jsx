import { Box, Check, Send, Sparkles, X } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const PRICING_PLANS = [
  {
    name: 'Free Plan',
    price: 0,
    icon: Box,
    featured: false,
    features: [
      { label: 'Up to 3 active mobile workspaces', included: true },
      { label: 'Interactive digital whiteboard', included: true },
      { label: 'Real-time team comments', included: true },
      { label: 'Custom domain & SSO integration', included: false },
      { label: 'Priority release analytics SLA', included: false },
    ],
  },
  {
    name: 'Business Plan',
    price: 29,
    icon: Sparkles,
    featured: true,
    features: [
      { label: 'Unlimited active mobile workspaces', included: true },
      { label: 'Interactive digital whiteboard', included: true },
      { label: 'Real-time team comments & specs', included: true },
      { label: 'Custom domain & SSO integration', included: true },
      { label: 'Automated sprint velocity reports', included: true },
    ],
  },
  {
    name: 'Developer Plan',
    price: 49,
    icon: Send,
    featured: false,
    features: [
      { label: 'Unlimited workspaces & sandboxes', included: true },
      { label: 'Full REST & Webhook API access', included: true },
      { label: 'CI/CD App Store pipeline triggers', included: true },
      { label: 'Custom domain & SSO integration', included: true },
      { label: 'Dedicated 24/7 engineering support', included: true },
    ],
  },
];

export default function Pricing({ onSelectPlan }) {
  const [ref, isVisible] = useScrollReveal(0.12);

  const handlePlanClick = (plan) => {
    if (onSelectPlan) {
      onSelectPlan(`${plan.name} ($${plan.price}/month)`);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Pricing</h2>
          <p>
            Clear, predictable plans tailored for solo makers, scaling product teams, and developer
            organizations.
          </p>
        </div>

        <div ref={ref} className="pricing-grid">
          {PRICING_PLANS.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <article
                key={plan.name}
                className={`pricing-card ${plan.featured ? 'featured' : ''} reveal reveal-delay-${
                  index + 1
                } ${isVisible ? 'is-visible' : ''}`}
              >
                <h3>{plan.name}</h3>

                <div className="pricing-icon-circle" aria-hidden="true">
                  <Icon size={26} />
                </div>

                <div className="pricing-price">
                  <span className="pricing-currency">$</span>
                  <span className="pricing-amount">{plan.price}</span>
                  <span className="pricing-period"> / month</span>
                </div>

                <ul className="pricing-features">
                  {plan.features.map((feat) => (
                    <li key={feat.label} className={feat.included ? '' : 'excluded'}>
                      {feat.included ? (
                        <Check size={17} className="pricing-icon-check" aria-hidden="true" />
                      ) : (
                        <X size={17} className="pricing-icon-x" aria-hidden="true" />
                      )}
                      <span>{feat.label}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`btn pricing-cta ${plan.featured ? 'btn-gradient' : 'btn-outline'}`}
                  onClick={() => handlePlanClick(plan)}
                >
                  Buy Now
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
