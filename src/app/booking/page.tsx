import BookingForm from '@/components/BookingForm';
import styles from './page.module.css';

export default function BookingPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Book Your Date</h1>
          <p>Let's create your perfect wedding film</p>
        </div>

        <div className={styles.grid}>
          <div className={styles.infoSection}>
            <h2>Let's Connect</h2>
            <p>
              Ready to capture your special day? Fill out the booking form and we'll get
              back to you within 24 hours to discuss your requirements.
            </p>

            <div className={styles.features}>
              <div className={styles.feature}>
                <span>✓</span>
                <div>
                  <h4>Free Consultation</h4>
                  <p>We offer free calls to understand your vision</p>
                </div>
              </div>

              <div className={styles.feature}>
                <span>✓</span>
                <div>
                  <h4>Flexible Packages</h4>
                  <p>Customizable options to fit your needs</p>
                </div>
              </div>

              <div className={styles.feature}>
                <span>✓</span>
                <div>
                  <h4>Secure Booking</h4>
                  <p>Safe payment processing available</p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.formSection}>
            <BookingForm />
          </div>
        </div>
      </div>
    </div>
  );
}