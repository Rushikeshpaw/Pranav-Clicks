'use client';

import Link from 'next/link';
import styles from './Footer.module.css';

interface FooterProps {
  phone?: string;
  email?: string;
  address?: string;
  instagram?: string;
  facebook?: string;
  youtube?: string;
  whatsapp?: string;
}

export default function Footer({
  phone,
  email,
  address,
  instagram,
  facebook,
  youtube,
  whatsapp,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logoWrapper}>
              <img src="/assets/logo.png" alt="Pranav Clicks" className={styles.logoImage} />
            </div>
            <p className={styles.tagline}>Capturing Love Stories</p>
            <p className={styles.description}>
              Professional wedding videography services to preserve your precious moments.
            </p>
            <a
              href={`https://instagram.com/${instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.followButton}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              Follow on Instagram
            </a>
          </div>

          <div className={styles.links}>
            <h4>Quick Links</h4>
            <nav>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/services">Services</Link>
              <Link href="/about">About Us</Link>
              <Link href="/contact">Contact Us</Link>
              <Link href="/booking">Book Now</Link>
            </nav>
          </div>

          <div className={styles.links}>
            <h4>Services</h4>
            <nav>
              <Link href="/services#wedding">Wedding Films</Link>
              <Link href="/services#pre-wedding">Pre-Wedding</Link>
              <Link href="/services#reception">Reception</Link>
              <Link href="/services#drone">Drone Shoots</Link>
            </nav>
          </div>

          <div className={styles.contact}>
            <h4>Contact Us</h4>
            {phone && (
              <a href={`tel:${phone}`} className={styles.contactItem}>
                📞 {phone}
              </a>
            )}
            {whatsapp && (
              <a href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`} className={styles.contactItem}>
                💬 {whatsapp}
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className={styles.contactItem}>
                ✉️ {email}
              </a>
            )}
            {address && (
              <p className={styles.contactItem}>
                📍 {address}
              </p>
            )}
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {currentYear} Pranav Clicks. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <Link href="/client-portal">Client Portal</Link>
            <a href="https://instagram.com/pranav_clicks_008" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}