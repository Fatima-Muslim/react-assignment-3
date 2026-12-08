import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Contact({ selectedPlan }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [ref, isVisible] = useScrollReveal(0.12);

  useEffect(() => {
    if (selectedPlan) {
      setFormData((prev) => ({
        ...prev,
        subject: `Inquiry regarding ${selectedPlan}`,
      }));
      setSubmitted(false);
    }
  }, [selectedPlan]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Contact</h2>
          <p>
            Questions about SoftLand plans, team onboarding, or custom integrations? Reach out to
            our team directly.
          </p>
        </div>

        <div ref={ref} className={`contact-grid reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="contact-info-list">
            <div className="contact-info-card">
              <div className="contact-icon-circle" aria-hidden="true">
                <MapPin size={22} />
              </div>
              <div>
                <h3>Address</h3>
                <p>A108 Adam Street, New York, NY 535022</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon-circle" aria-hidden="true">
                <Phone size={22} />
              </div>
              <div>
                <h3>Call Us</h3>
                <p>+1 5589 55488 55</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon-circle" aria-hidden="true">
                <Mail size={22} />
              </div>
              <div>
                <h3>Email Us</h3>
                <p>contact@softland.app</p>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            {submitted && (
              <div className="form-success-banner" role="status">
                <CheckCircle2 size={20} />
                <span>Your message has been sent. Thank you for contacting SoftLand!</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="contact-form-row">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className={`form-control ${errors.name ? 'has-error' : ''}`}
                    placeholder="Alex Morgan"
                    value={formData.name}
                    onChange={handleChange('name')}
                  />
                  {errors.name && <span className="form-error-msg">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className={`form-control ${errors.email ? 'has-error' : ''}`}
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={handleChange('email')}
                  />
                  {errors.email && <span className="form-error-msg">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  className={`form-control ${errors.subject ? 'has-error' : ''}`}
                  placeholder="How can we help?"
                  value={formData.subject}
                  onChange={handleChange('subject')}
                />
                {errors.subject && <span className="form-error-msg">{errors.subject}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className={`form-control ${errors.message ? 'has-error' : ''}`}
                  placeholder="Tell us about your mobile app or workspace goals..."
                  value={formData.message}
                  onChange={handleChange('message')}
                />
                {errors.message && <span className="form-error-msg">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn-gradient">
                <span>Send Message</span>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
