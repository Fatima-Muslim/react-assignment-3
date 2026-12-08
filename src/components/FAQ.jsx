import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const FAQ_ITEMS = [
  {
    question: 'How quickly can my team set up SoftLand for a new app launch?',
    answer:
      'Most teams get started in under five minutes. Sign up, select a workspace template, and invite your designers and developers to begin collaborating on the digital whiteboard right away.',
  },
  {
    question: 'Can we switch between the Free, Business, and Developer plans anytime?',
    answer:
      'Yes. You can upgrade, downgrade, or adjust seats at any moment from your workspace settings. Changes take effect immediately and billing adjusts on a prorated basis.',
  },
  {
    question: 'Does SoftLand work across iOS, Android, and desktop web browsers?',
    answer:
      'Every SoftLand workspace stays continuously synced across iOS, Android, and modern desktop browsers so you can review prototypes, approve tasks, and track release metrics from anywhere.',
  },
  {
    question: 'How does the Design to Development handoff feature work?',
    answer:
      'Designers can publish color tokens, spacing scales, and annotated mobile screens directly inside SoftLand, allowing engineers to inspect exact measurements and export clean specs.',
  },
  {
    question: 'Is our product roadmap and customer data encrypted?',
    answer:
      'Yes. All SoftLand workspaces use end-to-end TLS encryption in transit and AES-256 encryption at rest, backed by role-based access controls and single sign-on support on Business and Developer plans.',
  },
  {
    question: 'Do you offer a trial or onboarding support for larger teams?',
    answer:
      'Every team can start on the Free Plan with no credit card required, or reach out via our contact form below for a guided walkthrough of Business and Developer workflows.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const [ref, isVisible] = useScrollReveal(0.12);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Frequently Asked Questions</h2>
          <p>
            Find quick answers to common questions about workspaces, pricing plans, and security.
          </p>
        </div>

        <div ref={ref} className={`faq-container reveal ${isVisible ? 'is-visible' : ''}`}>
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(idx)}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon-box" aria-hidden="true">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                <div className="faq-answer-wrap">
                  <div className="faq-answer-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
