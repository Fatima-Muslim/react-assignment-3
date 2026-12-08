import { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight, Layers, Menu, X } from 'lucide-react';
import '../styles/Navbar.css';

const NAV_SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'features', label: 'Features' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [mobileDeepOpen, setMobileDeepOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPos = window.scrollY + 140;
      const sectionIds = [
        'hero',
        'about',
        'showcase',
        'how-it-works',
        'features',
        'gallery',
        'testimonials',
        'pricing',
        'faq',
        'contact',
      ];

      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigateTo = (id) => {
    setMobileOpen(false);
    setDropdownOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isDropdownActive = ['showcase', 'how-it-works', 'gallery', 'testimonials', 'faq'].includes(
    activeSection
  );

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a
            href="#hero"
            className="navbar-brand"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('hero');
            }}
          >
            <span className="navbar-brand-mark" aria-hidden="true">
              <Layers size={18} strokeWidth={2.4} />
            </span>
            <span>SoftLand</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-menu">
              <li className="nav-item">
                <a
                  href="#hero"
                  className={`nav-link ${activeSection === 'hero' ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('hero');
                  }}
                >
                  Home
                </a>
              </li>

              <li className="nav-item">
                <a
                  href="#about"
                  className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('about');
                  }}
                >
                  About
                </a>
              </li>

              <li className="nav-item">
                <a
                  href="#features"
                  className={`nav-link ${activeSection === 'features' ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('features');
                  }}
                >
                  Features
                </a>
              </li>

              <li className="nav-item">
                <a
                  href="#pricing"
                  className={`nav-link ${activeSection === 'pricing' ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('pricing');
                  }}
                >
                  Pricing
                </a>
              </li>

              <li
                className={`nav-item ${dropdownOpen ? 'dropdown-open' : ''}`}
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  className={`nav-link ${isDropdownActive ? 'active' : ''}`}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                >
                  <span>Dropdown</span>
                  <ChevronDown size={15} className="nav-chevron" />
                </button>

                <ul className="dropdown-menu">
                  <li className="dropdown-item">
                    <a
                      href="#showcase"
                      className="dropdown-link"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('showcase');
                      }}
                    >
                      App Showcase
                    </a>
                  </li>

                  <li className="dropdown-item">
                    <button
                      type="button"
                      className="dropdown-link"
                      onClick={() => navigateTo('how-it-works')}
                    >
                      <span>Deep Dropdown</span>
                      <ChevronRight size={14} />
                    </button>
                    <ul className="deep-dropdown-menu">
                      <li>
                        <a
                          href="#how-it-works"
                          className="dropdown-link"
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo('how-it-works');
                          }}
                        >
                          How It Works
                        </a>
                      </li>
                      <li>
                        <a
                          href="#gallery"
                          className="dropdown-link"
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo('gallery');
                          }}
                        >
                          App Gallery
                        </a>
                      </li>
                      <li>
                        <a
                          href="#testimonials"
                          className="dropdown-link"
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo('testimonials');
                          }}
                        >
                          Testimonials
                        </a>
                      </li>
                      <li>
                        <a
                          href="#faq"
                          className="dropdown-link"
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo('faq');
                          }}
                        >
                          FAQ
                        </a>
                      </li>
                    </ul>
                  </li>

                  <li className="dropdown-item">
                    <a
                      href="#gallery"
                      className="dropdown-link"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('gallery');
                      }}
                    >
                      Gallery
                    </a>
                  </li>

                  <li className="dropdown-item">
                    <a
                      href="#testimonials"
                      className="dropdown-link"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('testimonials');
                      }}
                    >
                      Testimonials
                    </a>
                  </li>

                  <li className="dropdown-item">
                    <a
                      href="#faq"
                      className="dropdown-link"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('faq');
                      }}
                    >
                      FAQ
                    </a>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <a
                  href="#contact"
                  className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('contact');
                  }}
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="mobile-toggle"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`mobile-backdrop ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
      >
        <div className="mobile-drawer-header">
          <span className="navbar-brand">
            <span className="navbar-brand-mark" aria-hidden="true">
              <Layers size={18} strokeWidth={2.4} />
            </span>
            <span>SoftLand</span>
          </span>
          <button
            type="button"
            className="mobile-toggle"
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {NAV_SECTIONS.slice(0, 4).map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              navigateTo(item.id);
            }}
          >
            {item.label}
          </a>
        ))}

        <div>
          <button
            type="button"
            className={`mobile-nav-link ${isDropdownActive ? 'active' : ''}`}
            onClick={() => setMobileDropdownOpen((prev) => !prev)}
          >
            <span>Dropdown</span>
            <ChevronDown
              size={16}
              style={{
                transform: mobileDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease',
              }}
            />
          </button>

          {mobileDropdownOpen && (
            <div className="mobile-submenu">
              <a
                href="#showcase"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('showcase');
                }}
              >
                App Showcase
              </a>
              <button
                type="button"
                className="mobile-nav-link"
                style={{ padding: '9px 12px', fontSize: '0.92rem' }}
                onClick={() => setMobileDeepOpen((prev) => !prev)}
              >
                <span>Deep Dropdown</span>
                <ChevronDown
                  size={14}
                  style={{
                    transform: mobileDeepOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </button>
              {mobileDeepOpen && (
                <div className="mobile-submenu">
                  <a
                    href="#how-it-works"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('how-it-works');
                    }}
                  >
                    How It Works
                  </a>
                  <a
                    href="#gallery"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('gallery');
                    }}
                  >
                    App Gallery
                  </a>
                  <a
                    href="#testimonials"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('testimonials');
                    }}
                  >
                    Testimonials
                  </a>
                </div>
              )}
              <a
                href="#faq"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('faq');
                }}
              >
                FAQ
              </a>
            </div>
          )}
        </div>

        <a
          href="#contact"
          className={`mobile-nav-link ${activeSection === 'contact' ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            navigateTo('contact');
          }}
        >
          Contact
        </a>
      </aside>
    </>
  );
}
