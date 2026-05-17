import styles from './PricingCard.module.css';

interface PricingCardProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export default function PricingCard({
  name,
  price,
  description,
  features,
  highlighted = false,
}: PricingCardProps) {
  return (
    <div className={`${styles.card} ${highlighted ? styles.highlighted : ''}`}>
      {highlighted && <span className={styles.badge}>Most Popular</span>}
      <h3 className={styles.name}>{name}</h3>
      <div className={styles.price}>{price}</div>
      <p className={styles.description}>{description}</p>
      <ul className={styles.features}>
        {features.map((feature, index) => (
          <li key={index} className={styles.feature}>
            ✓ {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}