'use client';
import { useState, useEffect, useCallback } from 'react';
import styles from './TestimonialSlider.module.css';

const testimonials = [
    {
        id: 1,
        quote: "I had no idea kimchi could taste this good. Passion Kimchi completely changed my gut health — I feel incredible every single day.",
        author: "Sarah M.",
        location: "Frisco, TX",
        rating: 5,
    },
    {
        id: 2,
        quote: "The most authentic kimchi I've had outside of Korea. My family goes through a jar a week. Truly small-batch quality you can taste.",
        author: "David K.",
        location: "Plano, TX",
        rating: 5,
    },
    {
        id: 3,
        quote: "Finally found kimchi that's actually raw and full of live cultures. My digestion has improved dramatically in just 3 weeks.",
        author: "Priya R.",
        location: "McKinney, TX",
        rating: 5,
    },
];

function StarsFull({ count = 5 }: { count?: number }) {
    return (
        <div className={styles.stars} role="img" aria-label={`${count} out of 5 stars`}>
            {Array.from({ length: count }).map((_, i) => (
                <span key={i} className={styles.star} aria-hidden="true">★</span>
            ))}
        </div>
    );
}

export default function TestimonialSlider() {
    const [current, setCurrent] = useState(0);

    const prev = useCallback(() => {
        setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
    }, []);

    const next = useCallback(() => {
        setCurrent((c) => (c + 1) % testimonials.length);
    }, []);

    useEffect(() => {
        const timer = setInterval(next, 5000);
        return () => clearInterval(timer);
    }, [next]);

    return (
        <section className={styles.section} id="testimonials" aria-labelledby="testimonials-heading">
            <div className="container">
                <div className={styles.header}>
                    <p className="section-label">Customer Love</p>
                    <h2 className="section-title" id="testimonials-heading">What Our Community Says</h2>
                </div>

                <div className={styles.sliderWrap}>
                    {/* Decorative quotemark */}
                    <div className={styles.quoteDecor} aria-hidden="true">&ldquo;</div>

                    <div className={styles.slider}>
                        {testimonials.map((t, i) => (
                            <div
                                key={t.id}
                                className={`${styles.slide} ${i === current ? styles.active : ''}`}
                                role="group"
                                aria-roledescription="slide"
                                aria-label={`Testimonial ${i + 1} of ${testimonials.length}`}
                                aria-hidden={i !== current}
                            >
                                <StarsFull />
                                <blockquote className={styles.quote}>&ldquo;{t.quote}&rdquo;</blockquote>
                                <div className={styles.authorRow}>
                                    <div className={styles.authorInitial}>{t.author[0]}</div>
                                    <div>
                                        <p className={styles.authorName}>{t.author}</p>
                                        <p className={styles.authorLocation}>{t.location}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Controls */}
                    <div className={styles.controls}>
                        <button
                            onClick={prev}
                            className={styles.arrowBtn}
                            aria-label="Previous testimonial"
                            id="testimonial-prev-btn"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                        </button>

                        <div className={styles.dots} role="tablist" aria-label="Testimonial slides">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
                                    onClick={() => setCurrent(i)}
                                    role="tab"
                                    aria-selected={i === current}
                                    aria-label={`Go to testimonial ${i + 1}`}
                                    id={`testimonial-dot-${i}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={next}
                            className={styles.arrowBtn}
                            aria-label="Next testimonial"
                            id="testimonial-next-btn"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
