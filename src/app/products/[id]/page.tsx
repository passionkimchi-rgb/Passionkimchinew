'use client';
import { useState } from 'react';
import Link from 'next/link';
import { products } from '@/data/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './ProductDetail.module.css';

export default function ProductPage({ params }: { params: { id: string } }) {
    const product = products.find((p) => p.id === params.id);
    const [activeImage, setActiveImage] = useState(product?.gallery[0] || '');
    const [cartCount, setCartCount] = useState(0);

    if (!product) {
        return <div>Product not found</div>;
    }

    const handleAddToCart = () => {
        setCartCount(prev => prev + 1);
    };

    return (
        <main>
            <Header cartCount={cartCount} />
            <div className={styles.container}>
                <Link href="/" className={styles.backLink}>
                    <span>←</span> Back to Collection
                </Link>

                <div className={styles.productGrid}>
                    <div className={styles.gallery}>
                        <img
                            src={activeImage}
                            alt={product.name}
                            className={styles.mainImage}
                        />
                        <div className={styles.thumbnails}>
                            {product.gallery.map((img, idx) => (
                                <img
                                    key={idx}
                                    src={img}
                                    alt={`${product.name} gallery ${idx}`}
                                    className={`${styles.thumb} ${activeImage === img ? styles.thumbActive : ''}`}
                                    onClick={() => setActiveImage(img)}
                                />
                            ))}
                        </div>
                    </div>

                    <div className={styles.info}>
                        {product.badge && <span className={styles.badge}>{product.badge}</span>}
                        <h1 className={styles.name}>{product.name}</h1>
                        <p className={styles.variant}>{product.variant}</p>

                        <div className={styles.ratingRow}>
                            <div className={styles.stars}>
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <span key={i}>★</span>
                                ))}
                            </div>
                            <span className={styles.reviewCount}>({product.reviewCount} customer reviews)</span>
                        </div>

                        <div className={styles.price}>${product.price.toFixed(2)}</div>

                        <p className={styles.description}>{product.detailedDescription}</p>

                        <div className={styles.addSection}>
                            <button
                                className={`btn btn-primary ${styles.addBtn}`}
                                onClick={handleAddToCart}
                            >
                                Add to Box
                            </button>
                        </div>

                        <div className={styles.detailsGrid}>
                            <div>
                                <h3 className={styles.detailTitle}>Key Features</h3>
                                <ul className={styles.featuresList}>
                                    {product.features.map((f, i) => <li key={i}>{f}</li>)}
                                </ul>
                            </div>
                            <div>
                                <h3 className={styles.detailTitle}>Ingredients</h3>
                                <p className={styles.detailContent}>{product.ingredients}</p>
                            </div>
                            <div>
                                <h3 className={styles.detailTitle}>Nutrition (Per Serving)</h3>
                                <p className={styles.detailContent}>{product.nutritionInfo}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
