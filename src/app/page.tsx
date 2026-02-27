'use client';
import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustBanner from '@/components/TrustBanner';
import ProductGrid from '@/components/ProductGrid';
import TestimonialSlider from '@/components/TestimonialSlider';
import Footer from '@/components/Footer';

interface CartItem {
    id: string;
    name: string;
    price: number;
}

export default function Home() {
    const [cart, setCart] = useState<CartItem[]>([]);

    const handleAddToCart = (product: { id: string; name: string; price: number }) => {
        setCart((prev) => [...prev, { id: product.id, name: product.name, price: product.price }]);
    };

    return (
        <main>
            <Header cartCount={cart.length} />
            <Hero />
            <TrustBanner />
            <ProductGrid onAddToCart={handleAddToCart} />
            <TestimonialSlider />
            <Footer />
        </main>
    );
}
