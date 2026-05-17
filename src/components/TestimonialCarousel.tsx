'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './TestimonialCarousel.module.css';

interface Testimonial {
  id: number;
  client_name: string;
  client_avatar: string | null;
  content: string;
  rating: number;
}

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

export default function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  if (!testimonials.length) return null;

  const current = testimonials[currentIndex];

  return (
    <div className={styles.carousel}>
      <div className={styles.content}>
        <div className={styles.avatar}>
          {current.client_avatar ? (
            <Image
              src={current.client_avatar}
              alt={current.client_name}
              width={80}
              height={80}
              className={styles.avatarImage}
            />
          ) : (
            <div className={styles.avatarPlaceholder}>
              {current.client_name.charAt(0)}
            </div>
          )}
        </div>

        <div className={styles.rating}>
          {Array.from({ length: current.rating }).map((_, i) => (
            <span key={i}>⭐</span>
          ))}
        </div>

        <blockquote className={styles.quote}>
          "{current.content}"
        </blockquote>

        <cite className={styles.author}>
          — {current.client_name}
        </cite>
      </div>

      <div className={styles.controls}>
        <button className={styles.navButton} onClick={prev} aria-label="Previous testimonial">
          ←
        </button>

        <div className={styles.dots}>
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === currentIndex ? styles.active : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        <button className={styles.navButton} onClick={next} aria-label="Next testimonial">
          →
        </button>
      </div>
    </div>
  );
}