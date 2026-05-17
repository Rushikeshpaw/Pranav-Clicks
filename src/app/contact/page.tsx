'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate form submission
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 1000);
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Contact Us</h1>
          <p>We'd love to hear from you</p>
        </div>

        <div className={styles.grid}>
          {/* Contact Form */}
          <div className={styles.formSection}>
            <h2>Send us a Message</h2>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email</label>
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

              <div className={styles.formGroup}>
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell us about your event..."
                  className={styles.textarea}
                />
              </div>

              {status === 'success' && (
                <div className={styles.success}>Message sent successfully!</div>
              )}

              <button type="submit" className={styles.submitButton} disabled={status === 'loading'}>
                {status === 'loading' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className={styles.infoSection}>
            <h2>Get in Touch</h2>

            <div className={styles.infoCard}>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>📞</span>
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+919876543210">+91 98765 43210</a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>💬</span>
                <div>
                  <h4>WhatsApp</h4>
                  <a href="https://wa.me/919876543210">+91 98765 43210</a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>✉️</span>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:pranavclicks008@gmail.com">pranavclicks008@gmail.com</a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>📍</span>
                <div>
                  <h4>Location</h4>
                  <p>Mumbai, Maharashtra, India</p>
                </div>
              </div>
            </div>

            <div className={styles.socialSection}>
              <h3>Follow Us</h3>
              <div className={styles.socialLinks}>
                <a href="https://instagram.com/pranav_clicks_008" target="_blank" rel="noopener noreferrer">
                  📷 Instagram
                </a>
                <a href="https://facebook.com/PranavClicks" target="_blank" rel="noopener noreferrer">
                  📘 Facebook
                </a>
                <a href="https://youtube.com/@PranavClicks" target="_blank" rel="noopener noreferrer">
                  🎬 YouTube
                </a>
              </div>
            </div>

            <div className={styles.responseTime}>
              <h4>Response Time</h4>
              <p>We typically respond within 24 hours</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}