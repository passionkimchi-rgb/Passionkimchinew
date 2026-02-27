import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'Passion Homemade Kimchi — Authentic Fermented Korean Kimchi',
    description:
        'Authentic, raw, and naturally probiotic kimchi. Traditionally fermented for your gut health. Shop our collection of small-batch homemade kimchi.',
    keywords: 'homemade kimchi, fermented kimchi, probiotic kimchi, Korean kimchi, raw kimchi',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body>{children}</body>
        </html>
    );
}
