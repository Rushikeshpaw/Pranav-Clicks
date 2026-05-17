import styles from './page.module.css';

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>About Pranav Clicks</h1>
          <p>Capturing love stories since 2015</p>
        </div>

        {/* Story Section */}
        <section className={styles.section}>
          <div className={styles.storyGrid}>
            <div className={styles.storyContent}>
              <h2>Our Story</h2>
              <p>
                Founded by Pranav, a passionate videographer with a vision to capture the most
                beautiful moments in people's lives. What started as a hobby has grown into one
                of the most sought-after wedding videography studios in the region.
              </p>
              <p>
                We believe every couple has a unique story to tell, and our goal is to create
                a timeless film that you and your family will treasure for generations.
              </p>
            </div>
            <div className={styles.storyImage}>
              <div className={styles.imagePlaceholder}>📹</div>
            </div>
          </div>
        </section>

        {/* Creator Section */}
        <section className={styles.section}>
          <h2>Meet the Creator</h2>
          <div className={styles.creatorCard}>
            <div className={styles.creatorImage}>
              <div className={styles.imagePlaceholder}>👤</div>
            </div>
            <div className={styles.creatorInfo}>
              <h3>Pranav</h3>
              <p className={styles.creatorTitle}>Founder & Lead Videographer</p>
              <p>
                With over 9 years of experience in wedding videography, Pranav has captured
                over 500 weddings. His cinematic style and attention to detail have made him a
                favorite among couples seeking premium wedding films.
              </p>
              <div className={styles.creatorStats}>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>500+</span>
                  <span className={styles.statLabel}>Weddings</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>9</span>
                  <span className={styles.statLabel}>Years Experience</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>50+</span>
                  <span className={styles.statLabel}>Awards</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className={styles.section}>
          <h2>Our Values</h2>
          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <span>🎯</span>
              <h3>Quality First</h3>
              <p>We never compromise on the quality of our work. Every frame matters.</p>
            </div>
            <div className={styles.valueCard}>
              <span>❤️</span>
              <h3>Customer Love</h3>
              <p>Your satisfaction is our top priority. We go above and beyond.</p>
            </div>
            <div className={styles.valueCard}>
              <span>💡</span>
              <h3>Innovation</h3>
              <p>We constantly update our techniques and equipment for the best results.</p>
            </div>
            <div className={styles.valueCard}>
              <span>🤝</span>
              <h3>Trust</h3>
              <p>We build lasting relationships with our clients based on trust.</p>
            </div>
          </div>
        </section>

        {/* Equipment Section */}
        <section className={styles.section}>
          <h2>Our Equipment</h2>
          <p className={styles.sectionSubtitle}>Industry-leading gear for cinematic quality</p>
          <div className={styles.equipmentList}>
            <div className={styles.equipmentItem}>
              <h4>🎥 Cameras</h4>
              <p>Sony Alpha cinema line, RED cinema cameras</p>
            </div>
            <div className={styles.equipmentItem}>
              <h4>📷 Lenses</h4>
              <p>Zeiss, Sony G Master, Canon L series</p>
            </div>
            <div className={styles.equipmentItem}>
              <h4>🚁 Drones</h4>
              <p>DJI Mavic 3 Cine, DJI Inspire 3</p>
            </div>
            <div className={styles.equipmentItem}>
              <h4>🎤 Audio</h4>
              <p>Rode, Shure wireless systems</p>
            </div>
            <div className={styles.equipmentItem}>
              <h4>💡 Lighting</h4>
              <p>Aputure, Godox professional lighting kits</p>
            </div>
            <div className={styles.equipmentItem}>
              <h4>🖥️ Post</h4>
              <p>DaVinci Resolve Studio, Adobe Creative Cloud</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}