import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const TESTIMONIALS = [
  {
    name: 'Saul Goodman',
    role: 'CEO & Founder, Meridian Labs',
    bg: '#EDE9FE',
    shirt: '#A78BFA',
    skin: '#F3C6A5',
    hair: '#3B2F2F',
    quote:
      'SoftLand streamlined how our mobile product squad moves from initial whiteboard sketches to App Store releases. Our weekly sprint cycle is noticeably calmer and twice as fast.',
  },
  {
    name: 'Sara Wilsson',
    role: 'Lead Product Designer, Northstar Apps',
    bg: '#E0F2FE',
    shirt: '#8EC5FC',
    skin: '#F8D4BA',
    hair: '#5B3A29',
    quote:
      'Having the digital whiteboard, component specs, and release checklist inside one cohesive interface eliminated endless status meetings for our distributed design team.',
  },
  {
    name: 'Jena Karlis',
    role: 'Product Manager, BrightPath Tech',
    bg: '#D1FAE5',
    shirt: '#6EE7B7',
    skin: '#E6B48F',
    hair: '#1F2937',
    quote:
      'We migrated our entire onboarding roadmap to SoftLand in one afternoon. Stakeholders love inspecting progress on mobile without waiting for slide decks.',
  },
  {
    name: 'Matt Brandon',
    role: 'Mobile Architect, CloudScale',
    bg: '#EDE9FE',
    shirt: '#8EC5FC',
    skin: '#F1C29B',
    hair: '#4A3728',
    quote:
      'The design-to-development handoff tools save our engineering team hours every sprint. Color tokens, spacing specs, and QA checks stay perfectly synchronized.',
  },
  {
    name: 'John Larson',
    role: 'Co-Founder, Veloce Studio',
    bg: '#E0F2FE',
    shirt: '#A78BFA',
    skin: '#DFAA84',
    hair: '#263248',
    quote:
      'Clean typography, fast cloud sync, and dependable customer support. SoftLand quickly became the central hub for every client app we ship.',
  },
];

function IllustratedAvatar({ person }) {
  return (
    <svg viewBox="0 0 80 80" width="78" height="78" aria-hidden="true">
      <rect width="80" height="80" fill={person.bg} />
      <circle cx="40" cy="31" r="14" fill={person.skin} />
      <path
        d="M26 28 C26 17, 54 17, 54 28 C51 23, 29 23, 26 28 Z"
        fill={person.hair}
      />
      <path d="M16 78 C16 57, 64 57, 64 78 Z" fill={person.shirt} />
      <circle cx="35" cy="32" r="1.6" fill="#263248" />
      <circle cx="45" cy="32" r="1.6" fill="#263248" />
      <path
        d="M36 38 Q40 41 44 38"
        fill="none"
        stroke="#263248"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [ref, isVisible] = useScrollReveal(0.14);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section id="testimonials" className="section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Testimonials</h2>
          <p>
            Hear how product teams, designers, and engineers use SoftLand to collaborate and launch
            with confidence.
          </p>
        </div>

        <div
          ref={ref}
          className={`testimonials-wrapper reveal ${isVisible ? 'is-visible' : ''}`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="testimonials-viewport">
            <div
              className="testimonials-track"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {TESTIMONIALS.map((item) => (
                <div key={item.name} className="testimonial-slide">
                  <article className="testimonial-card">
                    <div className="testimonial-avatar">
                      <div className="testimonial-avatar-inner">
                        <IllustratedAvatar person={item} />
                      </div>
                    </div>

                    <h3>{item.name}</h3>
                    <span className="testimonial-role">{item.role}</span>

                    <div className="testimonial-stars" aria-label="5 out of 5 stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={17} fill="#FBBF24" stroke="#FBBF24" />
                      ))}
                    </div>

                    <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="testimonials-controls">
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={prevSlide}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="carousel-dots" role="tablist" aria-label="Testimonial slides">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === idx}
                  aria-label={`Show testimonial from ${item.name}`}
                  className={`carousel-dot ${activeIndex === idx ? 'active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>

            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={nextSlide}
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
