'use client';
import { useState } from 'react';
import styles from './Footer.module.css';

export default function Footer() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail('');
        }
    };

    return (
        <footer className={styles.footer} id="footer" role="contentinfo">
            {/* Newsletter */}
            <div className={styles.newsletterBand}>
                <div className="container">
                    <div className={styles.newsletterInner}>
                        <div className={styles.newsletterText}>
                            <h2 className={styles.newsletterTitle}>Get Our Most Delicious Updates</h2>
                            <p className={styles.newsletterSub}>Recipes, gut health tips, and exclusive offers. No spam, ever.</p>
                        </div>
                        {subscribed ? (
                            <div className={styles.successMsg}>
                                <span>🎉</span>
                                <p>You&apos;re on the list! Check your inbox for a welcome gift.</p>
                            </div>
                        ) : (
                            <form className={styles.newsletterForm} onSubmit={handleSubscribe} aria-label="Newsletter signup">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email address"
                                    required
                                    className={styles.emailInput}
                                    id="newsletter-email"
                                    aria-label="Email address for newsletter"
                                />
                                <button type="submit" className="btn btn-primary" id="newsletter-submit-btn">
                                    Subscribe
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className={styles.mainFooter}>
                <div className="container">
                    <div className={styles.footerGrid}>
                        {/* Brand column */}
                        <div className={styles.brandCol}>
                            <div className={styles.footerLogo}>
                                <img src="/images/logo.png" alt="Passion Homemade Kimchi" className={styles.footerLogoImg} />
                            </div>
                            <p className={styles.brandTagline}>
                                Handcrafted in small batches with love and tradition. Fermented the old-fashioned way — no shortcuts, no compromises.
                            </p>
                            {/* Social icons */}
                            <div className={styles.socials}>
                                <a href="#" aria-label="Instagram" className={styles.socialLink} id="social-instagram">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                        <circle cx="12" cy="12" r="4" />
                                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                                    </svg>
                                </a>
                                <a href="#" aria-label="TikTok" className={styles.socialLink} id="social-tiktok">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                                    </svg>
                                </a>
                                <a href="#" aria-label="Facebook" className={styles.socialLink} id="social-facebook">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Shop links */}
                        <div className={styles.linksCol}>
                            <h3 className={styles.colTitle}>Shop</h3>
                            <ul className={styles.linkList}>
                                <li><a href="#shop" className={styles.footerLink}>All Kimchi</a></li>
                                <li><a href="#" className={styles.footerLink}>Bundles & Subscriptions</a></li>
                                <li><a href="#" className={styles.footerLink}>Gift Sets</a></li>
                                <li><a href="#" className={styles.footerLink}>Seasonal Specials</a></li>
                            </ul>
                        </div>

                        {/* Learn links */}
                        <div className={styles.linksCol}>
                            <h3 className={styles.colTitle}>Learn</h3>
                            <ul className={styles.linkList}>
                                <li><a href="#process" className={styles.footerLink}>Our Process</a></li>
                                <li><a href="#about" className={styles.footerLink}>About Us</a></li>
                                <li><a href="#" className={styles.footerLink}>Gut Health Blog</a></li>
                                <li><a href="#" className={styles.footerLink}>Recipes</a></li>
                            </ul>
                        </div>

                        {/* Help links */}
                        <div className={styles.linksCol}>
                            <h3 className={styles.colTitle}>Help</h3>
                            <ul className={styles.linkList}>
                                <li><a href="#" className={styles.footerLink}>FAQ</a></li>
                                <li><a href="#" className={styles.footerLink}>Shipping Info</a></li>
                                <li><a href="#" className={styles.footerLink}>Returns</a></li>
                                <li><a href="#" className={styles.footerLink}>Contact Us</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom bar */}
                    <div className={styles.bottomBar}>
                        <p className={styles.copyright}>
                            © 2024 Passion Homemade Kimchi. All rights reserved.
                        </p>
                        <div className={styles.legalLinks}>
                            <a href="#" className={styles.legalLink}>Privacy Policy</a>
                            <a href="#" className={styles.legalLink}>Terms of Service</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
