'use client';

import { useState, useEffect } from 'react';
import HeroSection from '@/components/HeroSection';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import Link from 'next/link';
import styles from './page.module.css';

interface PortfolioItem {
  id: number;
  title: string;
  description: string | null;
  category: string;
  file_name: string;
  asset_url: string;
  is_featured: number;
}

interface Testimonial {
  id: number;
  client_name: string;
  client_avatar: string | null;
  content: string;
  rating: number;
}

export default function Home() {
  const [videos, setVideos] = useState<PortfolioItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [portfolioRes, testimonialsRes] = await Promise.all([
          fetch('/api/portfolio?featured=true'),
          fetch('/api/review'),
        ]);

        const portfolioData = await portfolioRes.json();
        const testimonialsData = await testimonialsRes.json();

        setVideos(portfolioData);
        setTestimonials(testimonialsData.reviews || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <HeroSection />

      {/* Featured Work Section */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Featured Work</h2>
            <p>Our latest wedding films and love stories</p>
          </div>
          <div className={styles.videoGrid}>
            {videos.slice(0, 6).map((video, index) => (
              <div
                key={video.id}
                className={styles.videoCard}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Link href="/portfolio">
                  <div className={styles.thumbnail}>
                    <video
                      src={video.asset_url}
                      className={styles.videoPreview}
                      muted
                      playsInline
                      onMouseOver={(e) => (e.target as HTMLVideoElement).play()}
                      onMouseOut={(e) => {
                        const vid = e.target as HTMLVideoElement;
                        vid.pause();
                        vid.currentTime = 0;
                      }}
                    />
                    <div className={styles.playOverlay}>
                      <span>▶</span>
                    </div>
                  </div>
                  <h4>{video.title}</h4>
                </Link>
              </div>
            ))}
          </div>
          <div className={styles.viewAll}>
            <Link href="/portfolio" className={styles.viewAllLink}>
              View All Videos →
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Our Services</h2>
            <p>Wedding videography packages starting from ₹1,200</p>
          </div>
          <div className={styles.servicesGrid}>
            <div className={styles.serviceCard}>
              <span className={styles.serviceIcon}>💒</span>
              <h3>Wedding Films</h3>
              <p>Complete coverage of your wedding day, capturing every precious moment.</p>
            </div>
            <div className={styles.serviceCard}>
              <span className={styles.serviceIcon}>📸</span>
              <h3>Pre-Wedding Shoots</h3>
              <p>Romantic pre-wedding sessions at stunning locations.</p>
            </div>
            <div className={styles.serviceCard}>
              <span className={styles.serviceIcon}>🎉</span>
              <h3>Reception Coverage</h3>
              <p>Fun and energetic coverage of your reception party.</p>
            </div>
            <div className={styles.serviceCard}>
              <span className={styles.serviceIcon}>🚁</span>
              <h3>Drone Shots</h3>
              <p>Breathtaking aerial shots to add cinematic touch.</p>
            </div>
          </div>
          <div className={styles.viewAll}>
            <Link href="/services" className={styles.viewAllLink}>
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>What Our Clients Say</h2>
            <p>Real stories from real couples</p>
          </div>
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <h2>Ready to Capture Your Love Story?</h2>
          <p>Book your consultation today</p>
          <div className={styles.ctaButtons}>
            <Link href="/booking" className={styles.primaryButton}>
              Book Now
            </Link>
            <Link href="https://instagram.com/pranav_clicks_008" target="_blank" className={styles.secondaryButton}>
              Follow on Instagram
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}