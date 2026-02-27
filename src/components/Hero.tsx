'use client';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero} id="hero" aria-label="Hero section">
            {/* Decorative line-art background */}
            <div className={styles.bgArt} aria-hidden="true">
                <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.bgSvg}>
                    {/* Large jar silhouette */}
                    <ellipse cx="300" cy="180" rx="120" ry="20" stroke="#2D5016" strokeWidth="1.5" opacity="0.12" />
                    <path d="M180 180 Q170 340 200 380 Q250 420 300 420 Q350 420 400 380 Q430 340 420 180Z" stroke="#2D5016" strokeWidth="1.5" fill="none" opacity="0.1" />
                    {/* Lid */}
                    <ellipse cx="300" cy="155" rx="130" ry="28" stroke="#5C3D2E" strokeWidth="1.5" fill="none" opacity="0.1" />
                    <rect x="250" y="128" width="100" height="28" rx="8" stroke="#5C3D2E" strokeWidth="1.5" fill="none" opacity="0.1" />
                    {/* Cabbage leaf shapes */}
                    <path d="M80 300 Q100 240 140 280 Q120 320 80 300Z" stroke="#2D5016" strokeWidth="1.2" fill="none" opacity="0.12" />
                    <path d="M85 305 Q105 245 145 285" stroke="#2D5016" strokeWidth="0.8" fill="none" opacity="0.1" />
                    <path d="M520 200 Q540 140 560 200 Q540 250 520 200Z" stroke="#2D5016" strokeWidth="1.2" fill="none" opacity="0.1" />
                    {/* Chili peppers */}
                    <ellipse cx="500" cy="350" rx="8" ry="28" stroke="#C0392B" strokeWidth="1.2" fill="none" opacity="0.12" transform="rotate(-20 500 350)" />
                    <ellipse cx="100" cy="150" rx="6" ry="22" stroke="#C0392B" strokeWidth="1.2" fill="none" opacity="0.1" transform="rotate(15 100 150)" />
                    {/* Dotted circles */}
                    <circle cx="450" cy="120" r="60" stroke="#2D5016" strokeWidth="1" strokeDasharray="4 6" fill="none" opacity="0.08" />
                    <circle cx="150" cy="380" r="40" stroke="#C0392B" strokeWidth="1" strokeDasharray="3 5" fill="none" opacity="0.08" />
                </svg>
            </div>

            <div className={`${styles.content} container`}>
                <div className={styles.textBlock}>
                    <p className="section-label">Small-Batch · Traditionally Fermented</p>
                    <h1 className={styles.title}>
                        Homemade Fermented<br />
                        <em>Kimchi</em>
                    </h1>
                    <p className={styles.description}>
                        Authentic, raw, and naturally probiotic.<br />
                        Traditionally fermented for your gut health.
                    </p>
                    <div className={styles.actions}>
                        <a href="#shop" className="btn btn-primary" id="hero-shop-btn">
                            Shop Collection
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </a>
                        <a href="#process" className="btn btn-outline" id="hero-process-btn">Our Process</a>
                    </div>
                    <div className={styles.stats}>
                        <div className={styles.stat}>
                            <span className={styles.statNum}>10K+</span>
                            <span className={styles.statLabel}>Happy Customers</span>
                        </div>
                        <div className={styles.statDivider} aria-hidden="true" />
                        <div className={styles.stat}>
                            <span className={styles.statNum}>4.9★</span>
                            <span className={styles.statLabel}>Avg. Rating</span>
                        </div>
                        <div className={styles.statDivider} aria-hidden="true" />
                        <div className={styles.stat}>
                            <span className={styles.statNum}>100%</span>
                            <span className={styles.statLabel}>Homemade Ingredients</span>
                        </div>
                    </div>
                </div>

                <div className={styles.imageBlock} aria-hidden="true">
                    <div className={styles.imageFrame}>
                        <img
                            src="/images/kimchi-jar.png"
                            alt="Classic Cabbage Kimchi in glass jar"
                            className={styles.heroImage}
                        />
                        {/* Floating badge */}
                        <div className={styles.badge}>
                            <span className={styles.badgeIcon}>🇰🇷</span>
                            <div>
                                <span className={styles.badgeTitle}>Original Korean</span>
                                <span className={styles.badgeSub}>Flavor</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
