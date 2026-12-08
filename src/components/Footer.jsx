import { Globe, Layers, Linkedin, Mail, Share2 } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id) => (e) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#hero" className="footer-brand-name" onClick={scrollToSection('hero')}>
              <span className="navbar-brand-mark" aria-hidden="true">
                <Layers size={18} strokeWidth={2.4} />
              </span>
              <span>SoftLand</span>
            </a>
            <p className="footer-desc">
              SoftLand helps modern app teams plan roadmaps, collaborate on digital whiteboards,
              and ship mobile products smoothly across every platform.
            </p>
            <div className="footer-socials" aria-label="Social links">
              <a
                href="#hero"
                className="footer-social-btn"
                aria-label="SoftLand Website"
                onClick={scrollToSection('hero')}
              >
                <Globe size={17} />
              </a>
              <a
                href="#showcase"
                className="footer-social-btn"
                aria-label="Share SoftLand"
                onClick={scrollToSection('showcase')}
              >
                <Share2 size={17} />
              </a>
              <a
                href="#testimonials"
                className="footer-social-btn"
                aria-label="SoftLand LinkedIn"
                onClick={scrollToSection('testimonials')}
              >
                <Linkedin size={17} />
              </a>
              <a
                href="#contact"
                className="footer-social-btn"
                aria-label="Email SoftLand"
                onClick={scrollToSection('contact')}
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Useful Links</h4>
            <ul className="footer-links">
              <li>
                <a href="#hero" onClick={scrollToSection('hero')}>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={scrollToSection('about')}>
                  About us
                </a>
              </li>
              <li>
                <a href="#features" onClick={scrollToSection('features')}>
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" onClick={scrollToSection('pricing')}>
                  Pricing
                </a>
              </li>
              <li>
                <a href="#faq" onClick={scrollToSection('faq')}>
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Services</h4>
            <ul className="footer-links">
              <li>
                <a href="#showcase" onClick={scrollToSection('showcase')}>
                  Team Collaboration
                </a>
              </li>
              <li>
                <a href="#showcase" onClick={scrollToSection('showcase')}>
                  Digital Whiteboard
                </a>
              </li>
              <li>
                <a href="#showcase" onClick={scrollToSection('showcase')}>
                  Design to Development
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={scrollToSection('gallery')}>
                  App Gallery
                </a>
              </li>
              <li>
                <a href="#how-it-works" onClick={scrollToSection('how-it-works')}>
                  Workflow Automation
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <div className="footer-contact-text">
              <span>A108 Adam Street</span>
              <span>New York, NY 535022</span>
              <span>United States</span>
              <span style={{ marginTop: '8px' }}>
                <strong>Phone:</strong> +1 5589 55488 55
              </span>
              <span>
                <strong>Email:</strong> contact@softland.app
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} <strong>SoftLand</strong>. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
