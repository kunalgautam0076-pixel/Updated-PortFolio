import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  MapPin,
  Send,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react';
import { SectionHeader, TiltCard } from './MotionPrimitives';
import { VIEWPORT_CONFIG } from './motionConfig';
import './Contact.css';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com',
    icon: (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'Dribbble',
    href: 'https://dribbble.com',
    icon: (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
        <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
        <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
      </svg>
    ),
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formFocused, setFormFocused] = useState({
    name: false,
    email: false,
    subject: false,
    message: false,
  });

  const [submitStatus, setSubmitStatus] = useState('idle'); // idle, sending, success, error
  const [validationError, setValidationError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('kunalgautam0076@email.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (validationError) setValidationError('');
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFocus = (name) => {
    setFormFocused((prev) => ({ ...prev, [name]: true }));
  };

  const handleBlur = (name) => {
    if (formData[name] === '') {
      setFormFocused((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setValidationError('Please fill in your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setValidationError('Please enter a valid email address so I can reply to you.');
      return;
    }

    setValidationError('');
    setSubmitStatus('sending');

    const templateParams = {
      name: formData.name,
      email: formData.email,
      reply_to: formData.email,
      user_name: formData.name,
      user_email: formData.email,
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject || 'New contact request',
      message: formData.message,
    };

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setFormFocused({ name: false, email: false, subject: false, message: false });

        setTimeout(() => {
          setSubmitStatus('idle');
        }, 4500);
      })
      .catch(() => {
        setSubmitStatus('error');

        setTimeout(() => {
          setSubmitStatus('idle');
        }, 4500);
      });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Contact Me"
          subtitle="Have a product idea, freelance project, or engineering role in mind? Let's start a conversation."
        />

        <div className="contact-grid">
          {/* Left Side: Contact Cards / Info */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="contact-info-heading">
              Let&apos;s build something <br />
              <span className="text-gradient">epic together</span>
            </h3>
            <p className="contact-info-text">
              Have an idea, need a dedicated developer for your team, or want to discuss project
              collaborations? Shoot me a message, and let&apos;s make it happen.
            </p>

            <div className="contact-cards">
              {/* Email Card */}
              <TiltCard className="contact-info-card glass-card" maxTilt={4}>
                <div className="card-icon-wrapper cyan-glow">
                  <Mail size={22} className="info-icon" />
                </div>
                <div className="card-details">
                  <span className="card-lbl">Email Me</span>
                  <div className="card-val-row">
                    <a href="mailto:kunalgautam0076@email.com" className="card-val">
                      kunalgautam0076@email.com
                    </a>
                    <button
                      type="button"
                      className="inline-copy-btn"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title="Copy email"
                    >
                      {copied ? <Check size={15} className="copy-ok" /> : <Copy size={15} />}
                    </button>
                  </div>
                </div>
              </TiltCard>

              {/* Location Card */}
              <TiltCard className="contact-info-card glass-card" maxTilt={4}>
                <div className="card-icon-wrapper purple-glow">
                  <MapPin size={22} className="info-icon" />
                </div>
                <div className="card-details">
                  <span className="card-lbl">My Location</span>
                  <span className="card-val">Nagpur, Maharashtra, India</span>
                </div>
              </TiltCard>
            </div>

            {/* Social Links */}
            <div className="social-links-container">
              <span className="social-links-title">Connect on Socials</span>
              <div className="social-icons">
                {SOCIAL_LINKS.map((item) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="social-icon-btn glass-card"
                    aria-label={`Follow on ${item.name}`}
                    title={item.name}
                    whileHover={{ y: -4, scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div
            className="contact-form-container glass-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="wait">
              {submitStatus === 'success' ? (
                <motion.div
                  key="success"
                  className="success-overlay"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="success-checkmark-wrapper">
                    <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                      <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none" />
                      <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
                    </svg>
                  </div>
                  <h3>Message Sent Successfully!</h3>
                  <p>Thank you for reaching out, Raju will get back to you shortly.</p>
                </motion.div>
              ) : submitStatus === 'error' ? (
                <motion.div
                  key="error"
                  className="error-overlay"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="error-icon-wrapper">
                    <span>!</span>
                  </div>
                  <h3>Unable to Send Message</h3>
                  <p>
                    Something went wrong. Please try again or email directly at
                    kunalgautam0076@email.com.
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ marginTop: '12px' }}
                    onClick={() => setSubmitStatus('idle')}
                  >
                    Try Again
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <AnimatePresence>
                    {validationError && (
                      <motion.div
                        className="form-alert"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        role="alert"
                      >
                        <AlertCircle size={17} />
                        <span>{validationError}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Name */}
                  <div
                    className={`input-group ${formFocused.name || formData.name ? 'focused' : ''}`}
                  >
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => handleFocus('name')}
                      onBlur={() => handleBlur('name')}
                    />
                  </div>

                  {/* Email */}
                  <div
                    className={`input-group ${formFocused.email || formData.email ? 'focused' : ''}`}
                  >
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => handleFocus('email')}
                      onBlur={() => handleBlur('email')}
                    />
                  </div>

                  {/* Subject */}
                  <div
                    className={`input-group ${
                      formFocused.subject || formData.subject ? 'focused' : ''
                    }`}
                  >
                    <label htmlFor="subject">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onFocus={() => handleFocus('subject')}
                      onBlur={() => handleBlur('subject')}
                    />
                  </div>

                  {/* Message */}
                  <div
                    className={`input-group textarea-group ${
                      formFocused.message || formData.message ? 'focused' : ''
                    }`}
                  >
                    <label htmlFor="message">Your Message</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => handleFocus('message')}
                      onBlur={() => handleBlur('message')}
                    ></textarea>
                  </div>

                  <motion.button
                    type="submit"
                    className="btn btn-primary form-submit-btn"
                    disabled={submitStatus === 'sending'}
                    whileTap={{ scale: 0.98 }}
                  >
                    {submitStatus === 'sending' ? (
                      <span className="spinner" aria-label="Sending" />
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={17} className="btn-icon" />
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
