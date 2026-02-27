'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './ProductGrid.module.css';
import { products, Product } from '@/data/products';

function StarRating({ rating }: { rating: number }) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    return (
        <div className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => {
                if (i < fullStars) {
                    return <span key={i} className="star" aria-hidden="true">★</span>;
                } else if (i === fullStars && hasHalf) {
                    return <span key={i} className="star" aria-hidden="true" style={{ opacity: 0.6 }}>★</span>;
                }
                return <span key={i} className="star star-empty" aria-hidden="true">★</span>;
            })}
        </div>
    );
}

function ProductCard({ product, onAddToCart }: { product: Product; onAddToCart: (p: Product) => void }) {
    const [added, setAdded] = useState(false);

    const handleAdd = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onAddToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 1800);
    };

    return (
        <article className={styles.card} id={`product-${product.id}`}>
            <Link href={`/products/${product.id}`} className={styles.linkWrapper}>
                {product.badge && (
                    <div className={styles.badge}>{product.badge}</div>
                )}
                <div className={styles.imageWrap}>
                    <img
                        src={product.image}
                        alt={product.name}
                        className={styles.cardImage}
                        loading="lazy"
                    />
                    <div className={styles.imageOverlay}>
                        <span className={styles.quickView}>View Details</span>
                    </div>
                </div>
                <div className={styles.cardBody}>
                    <div className={styles.ratingRow}>
                        <StarRating rating={product.rating} />
                        <span className={styles.reviewCount}>({product.reviewCount})</span>
                    </div>
                    <h3 className={styles.productName}>{product.name}</h3>
                    <p className={styles.variant}>{product.variant}</p>
                    <p className={styles.productDesc}>{product.description}</p>
                    <div className={styles.cardFooter}>
                        <span className={styles.price}>${product.price.toFixed(2)}</span>
                        <button
                            className={`btn btn-primary ${styles.addBtn} ${added ? styles.addedBtn : ''}`}
                            onClick={handleAdd}
                            id={`add-to-cart-${product.id}`}
                            disabled={added}
                        >
                            {added ? (
                                <>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
                                    Added!
                                </>
                            ) : 'Add to Box'}
                        </button>
                    </div>
                </div>
            </Link>
        </article>
    );
}

interface ProductGridProps {
    onAddToCart: (product: Product) => void;
}

export default function ProductGrid({ onAddToCart }: ProductGridProps) {
    return (
        <section className={styles.section} id="shop" aria-labelledby="shop-heading">
            <div className="container">
                <div className={styles.header}>
                    <p className="section-label">Our Collection</p>
                    <h2 className="section-title" id="shop-heading">
                        Fermented with Passion,<br />Crafted for Your Gut
                    </h2>
                    <p className={`section-subtitle ${styles.subtitle}`}>
                        Every batch is hand-packed, never pasteurized, and fermented the traditional way — because your microbiome deserves the best.
                    </p>
                </div>

                <div className={styles.grid}>
                    {products.map((p) => (
                        <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
                    ))}
                </div>

                <div className={styles.allProducts}>
                    <a href="#" className="btn btn-outline" id="view-all-btn">View All Products</a>
                </div>
            </div>
        </section>
    );
}
