'use client';

import { useState } from 'react';
import styles from './BookingForm.module.css';

interface BookingFormProps {
  packages?: { id: string; name: string; price: number }[];
}

export default function BookingForm({ packages = [] }: BookingFormProps) {
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    eventDate: '',
    eventType: 'wedding',
    packageType: 'standard',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const eventTypes = [
    { value: 'wedding', label: 'Wedding' },
    { value: 'pre-wedding', label: 'Pre-Wedding Shoot' },
    { value: 'reception', label: 'Reception' },
    { value: 'engagement', label: 'Engagement' },
    { value: 'other', label: 'Other' },
  ];

  const packageTypes = [
    { value: 'basic', label: 'Basic - ₹1,200' },
    { value: 'standard', label: 'Standard - ₹1,500' },
    { value: 'premium', label: 'Premium - ₹3,500' },
    { value: 'custom', label: 'Custom Package' },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({
          clientName: '',
          clientEmail: '',
          clientPhone: '',
          eventDate: '',
          eventType: 'wedding',
          packageType: 'standard',
          message: '',
        });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <label htmlFor="clientName">Your Name</label>
        <input
          type="text"
          id="clientName"
          name="clientName"
          value={formData.clientName}
          onChange={handleChange}
          placeholder="Enter your name"
          className={styles.input}
        />
      </div>

      <div className={styles.row}>
        <div className={styles.formGroup}>
          <label htmlFor="clientPhone">Phone Number *</label>
          <input
            type="tel"
            id="clientPhone"
            name="clientPhone"
            value={formData.clientPhone}
            onChange={handleChange}
            required
            placeholder="+91 7498065536"
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="clientEmail">Email (Optional)</label>
          <input
            type="email"
            id="clientEmail"
            name="clientEmail"
            value={formData.clientEmail}
            onChange={handleChange}
            placeholder="your@email.com"
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.formGroup}>
          <label htmlFor="eventDate">Event Date *</label>
          <input
            type="date"
            id="eventDate"
            name="eventDate"
            value={formData.eventDate}
            onChange={handleChange}
            required
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="eventType">Event Type *</label>
          <select
            id="eventType"
            name="eventType"
            value={formData.eventType}
            onChange={handleChange}
            required
            className={styles.select}
          >
            {eventTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="packageType">Package Type *</label>
        <select
          id="packageType"
          name="packageType"
          value={formData.packageType}
          onChange={handleChange}
          required
          className={styles.select}
        >
          {packageTypes.map(pkg => (
            <option key={pkg.value} value={pkg.value}>
              {pkg.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="message">Message / Special Requirements</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          placeholder="Tell us about your event and any special requirements..."
          className={styles.textarea}
        />
      </div>

      {status === 'success' && (
        <div className={styles.success}>
          🎉 Thank you! Your booking request has been submitted. We will contact you within 24 hours.
        </div>
      )}

      {status === 'error' && (
        <div className={styles.error}>
          ⚠️ Something went wrong. Please try again or contact us directly.
        </div>
      )}

      <button type="submit" className={styles.submitButton} disabled={status === 'loading'}>
        {status === 'loading' ? 'Submitting...' : 'Book Now'}
      </button>
    </form>
  );
}