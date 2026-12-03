import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send } from 'lucide-react';
import { PageMeta } from '../components/common/PageMeta';
import { PageHeader } from '../components/common/PageHeader';
import { GlassCard } from '../components/common/GlassCard';
import { PROFILE } from '../data/profile';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Rugmani,\n\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus({ type: 'error', message: 'Please complete all fields before sending.' });
      return;
    }

    const mailtoHref = buildMailtoHref();
    setStatus({
      type: 'info',
      message:
        'Opening your email app with your pre-filled message. If it did not open automatically, click the link below.',
    });
    window.location.href = mailtoHref;
  };

  return (
    <section className="page-section">
      <PageMeta
        title="Contact"
        description="Get in touch with Rugmani RP via email, GitHub, LinkedIn, or the contact form."
      />

      <div className="container">
        <PageHeader
          eyebrow="Get in Touch"
          title="Let's"
          highlight="Connect"
          description="I am interested in learning new things, exploring opportunities, and connecting with people in the technology field."
        />

        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <GlassCard className="contact-info-card">
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.65rem' }}>Contact Information</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Feel free to reach out directly by email or connect on GitHub and LinkedIn.
              </p>

              <div className="contact-info-list">
                <a href={`mailto:${PROFILE.email}`} className="contact-item">
                  <div className="contact-item-icon" aria-hidden="true">
                    <Mail size={19} />
                  </div>
                  <div>
                    <small>Email</small>
                    <span>{PROFILE.email}</span>
                  </div>
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <div className="contact-item-icon" aria-hidden="true">
                    <Github size={19} />
                  </div>
                  <div>
                    <small>GitHub</small>
                    <span>{PROFILE.githubHandle}</span>
                  </div>
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <div className="contact-item-icon" aria-hidden="true">
                    <Linkedin size={19} />
                  </div>
                  <div>
                    <small>LinkedIn</small>
                    <span>{PROFILE.linkedinHandle}</span>
                  </div>
                </a>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <GlassCard className="contact-form-card">
              <h2 style={{ fontSize: '1.35rem', marginBottom: '1.25rem' }}>Send a Message</h2>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder="Subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder="Write your message here..."
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.25rem' }}>
                  <button type="submit" className="btn btn-primary">
                    <Send size={16} /> Send Message
                  </button>
                </div>

                {status.type === 'error' && (
                  <div className="form-status form-status--error" role="alert">
                    {status.message}
                  </div>
                )}

                {status.type === 'info' && (
                  <div className="form-status form-status--info" role="status">
                    <p style={{ marginBottom: '0.6rem' }}>{status.message}</p>
                    <a href={buildMailtoHref()} className="btn btn-outline">
                      Open Email Client
                    </a>
                  </div>
                )}
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
