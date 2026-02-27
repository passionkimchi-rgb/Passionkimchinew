'use client';
import { useState, useEffect } from 'react';
import styles from './Header.module.css';

interface HeaderProps {
    cartCount: number;
}

export default function Header({ cartCount }: HeaderProps) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`} id="header">
            <div className={`${styles.inner} container`}>
                {/* Nav Links Left */}
                <nav className={styles.navLeft} aria-label="Main navigation">
                    <a href="#shop" className={styles.navLink}>Shop</a>
                    <a href="#process" className={styles.navLink}>Our Process</a>
                </nav>

                {/* Logo Center */}
                <a href="/" className={styles.logo} aria-label="Passion Homemade Kimchi Home">
                    <img src="/images/logo.png" alt="Passion Homemade Kimchi" className={styles.logoImg} />
                </a>

                {/* Nav Links Right */}
                <nav className={styles.navRight} aria-label="Secondary navigation">
                    <a href="#about" className={styles.navLink}>About Us</a>
                    <button
                        className={styles.cartBtn}
                        aria-label={`Shopping cart, ${cartCount} items`}
                        id="cart-icon-btn"
                    >
                        {/* Cart icon SVG */}
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                        {cartCount > 0 && (
                            <span className={styles.cartBadge}>{cartCount}</span>
                        )}
                    </button>
                </nav>

                {/* Mobile Hamburger */}
                <button
                    className={styles.hamburger}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                >
                    <span className={`${styles.bar} ${menuOpen ? styles.barOpen1 : ''}`} />
                    <span className={`${styles.bar} ${menuOpen ? styles.barOpen2 : ''}`} />
                    <span className={`${styles.bar} ${menuOpen ? styles.barOpen3 : ''}`} />
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
                <a href="#shop" className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>Shop</a>
                <a href="#process" className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>Our Process</a>
                <a href="#about" className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>About Us</a>
            </div>
        </header>
    );
}
