import Link from 'next/link';
import PricingCard from '@/components/PricingCard';
import styles from './page.module.css';

const packages = [
  {
    name: 'Basic',
    price: '₹1,200',
    description: 'Perfect for short highlight reels',
    features: [
      '1 reel (15-20 seconds)',
      '1 person coverage',
      'Single highlight edit',
      'Digital delivery',
      '2 revision rounds',
    ],
  },
  {
    name: 'Standard',
    price: '₹1,500',
    description: 'Our most popular choice',
    features: [
      '2 reels (15-20 seconds each)',
      '1 person coverage',
      '2 highlight edits',
      'Digital delivery',
      'Background music',
      '3 revision rounds',
    ],
    highlighted: true,
  },
  {
    name: 'Premium',
    price: '₹3,500',
    description: 'Complete cinematic experience',
    features: [
      '3-4 reels (15-20 seconds each)',
      '1 person coverage',
      '3 highlight edits',
      'Full ceremony highlights',
      'Drone footage',
      'Reception coverage',
      'Unlimited revisions',
    ],
  },
];

const addOns = [
  { name: 'Extra Hour', price: '₹200/hr' },
  { name: 'Drone Shoot', price: 'Ask for quote' },
  { name: 'Same-day Edit', price: 'Ask for quote' },
  { name: 'Raw Footage', price: 'Ask for quote' },
  { name: 'Pre-wedding Shoot', price: '₹3,500' },
  { name: 'Express Delivery', price: 'Adding soon' },
];

const faqs = [
  {
    question: 'How far in advance should I book?',
    answer: 'We recommend booking 2-4 weeks in advance, especially for peak wedding season.',
  },
  {
    question: 'Do you travel for destination weddings?',
    answer: 'Yes! We love destination weddings. Travel costs will be discussed during consultation.',
  },
  {
    question: 'How long does it take to receive the final film?',
    answer: 'Standard delivery is 2-3 weeks. Rush delivery options are available.',
  },
  {
    question: 'What is your payment structure?',
    answer: 'We require 50% advance to book the date, with the remaining 50% due before delivery.',
  },
  {
    question: 'Can we meet before booking?',
    answer: 'Absolutely! We offer free consultation calls to discuss your requirements.',
  },
];

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Our Services & Pricing</h1>
          <p>Transparent pricing for memorable wedding films</p>
        </div>

        {/* Packages Section */}
        <section className={styles.section} id="packages">
          <h2>Pricing Packages</h2>
          <div className={styles.packagesGrid}>
            {packages.map((pkg) => (
              <PricingCard
                key={pkg.name}
                name={pkg.name}
                price={pkg.price}
                description={pkg.description}
                features={pkg.features}
                highlighted={pkg.highlighted}
              />
            ))}
          </div>
        </section>

        {/* Add-ons Section */}
        <section className={styles.section}>
          <h2>Add-ons</h2>
          <p className={styles.sectionSubtitle}>Enhance your package with these extras</p>
          <div className={styles.addOnsGrid}>
            {addOns.map((addOn) => (
              <div key={addOn.name} className={styles.addOnCard}>
                <h4>{addOn.name}</h4>
                <span className={styles.addOnPrice}>{addOn.price}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.ctaSection}>
          <h2>Ready to Book?</h2>
          <p>Let&apos;s create your dream wedding film</p>
          <Link href="/booking" className={styles.ctaButton}>
            Book Now
          </Link>
        </section>

        {/* FAQ Section */}
        <section className={styles.section}>
          <h2>Frequently Asked Questions</h2>
          <div className={styles.faqGrid}>
            {faqs.map((faq) => (
              <div key={faq.question} className={styles.faqCard}>
                <h4>{faq.question}</h4>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}