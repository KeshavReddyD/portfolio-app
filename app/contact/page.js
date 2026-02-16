'use client';

import { useState } from 'react';
import styles from './contact.module.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const SUBJECT_LIMIT = 50;
  const MESSAGE_LIMIT = 500;

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Apply character limits
    if (name === 'subject' && value.length > SUBJECT_LIMIT) {
      return;
    }
    if (name === 'message' && value.length > MESSAGE_LIMIT) {
      return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      setLoading(false);
      return;
    }

    if (!formData.name.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to send message');

      setSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* Contact Form - TOP */}
      <h2 className={styles.formTitle}>Send a Quick Message</h2>
      <div className={styles.formWrapper}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
                className={styles.input}
              />
            </div>
            <div className={styles.formGroup}>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <div className={styles.inputHeader}>
              <label htmlFor="subject">Subject</label>
              <span className={styles.charCount}>{formData.subject.length}/50</span>
            </div>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="What is this about?"
              className={styles.input}
              maxLength="50"
            />
          </div>

          <div className={styles.formGroup}>
            <div className={styles.inputHeader}>
              <label htmlFor="message">Message</label>
              <span className={styles.charCount}>{formData.message.length}/500</span>
            </div>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Your message here..."
              rows="3"
              className={styles.textarea}
              maxLength="500"
            />
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? 'Sending...' : 'Send Message'}
          </button>

          {success && <p className={styles.success}>✓ Message sent! I'll get back to you soon.</p>}
          {error && <p className={styles.error}>✗ Error: {error}</p>}
        </form>
      </div>

      {/* OR Divider */}
      <div className={styles.orDivider}>
        <span>OR</span>
      </div>

      {/* Contact Cards - BOTTOM */}
      <div className={styles.cardsGrid}>
        {/* Email Card */}
        <div className={styles.card}>
          <h3>📧 Email Me</h3>
          <p>Shoot me an email, I'll get back to you asap.</p>
          <a href="mailto:keshav@example.com" className={styles.contactLink}>
            keshav@example.com
          </a>
        </div>

        {/* LinkedIn Card */}
        <div className={styles.card}>
          <h3>💼 Connect on LinkedIn</h3>
          <p>Let's connect and share valuable insights.</p>
          <a href="https://www.linkedin.com/in/keshavrdyy/" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
            linkedin.com/in/keshavrdyy/
          </a>
        </div>

        {/* Social Card */}
        <div className={styles.card}>
          <h3>🌐 Stay Social</h3>
          <p>Catch all the latest updates with me.</p>
          <div className={styles.socialIcons}>
            <a href="https://www.linkedin.com/in/keshavrdyy/" target="_blank" rel="noopener noreferrer" title="LinkedIn">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" title="YouTube">
              <i className="fab fa-youtube"></i>
            </a>
            <a href="https://www.instagram.com/im__.kr/" target="_blank" rel="noopener noreferrer" title="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://github.com/KeshavReddyD" target="_blank" rel="noopener noreferrer" title="GitHub">
              <i className="fab fa-github"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
