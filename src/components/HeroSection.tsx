'use client';

import Link from 'next/link';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  title?: string;
  tagline?: string;
  videoUrl?: string;
}

export default function HeroSection({
  title = 'Capturing Love Stories',
  tagline = 'Professional wedding videography to preserve your precious moments',
}: HeroSectionProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.videoBackground}>
        <div className={styles.videoOverlay}></div>
        <video
          autoPlay
          muted
          loop
          playsInline
          className={styles.video}
          poster="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920"
        >
          <source src="https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4" type="video/mp4" />
        </video>
      </div>

      <div className={styles.content}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.tagline}>{tagline}</p>
        <div className={styles.ctas}>
          <Link href="/booking" className={styles.primaryCta}>
            Book Now
          </Link>
          <Link href="/portfolio" className={styles.secondaryCta}>
            View Portfolio
          </Link>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <span>Scroll</span>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  );
}