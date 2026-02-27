export interface Product {
    id: string;
    name: string;
    variant: string;
    price: number;
    image: string;
    rating: number;
    reviewCount: number;
    badge?: string;
    description: string;
    detailedDescription: string;
    features: string[];
    ingredients: string;
    nutritionInfo: string;
    gallery: string[];
}

export const products: Product[] = [
    {
        id: 'classic-cabbage',
        name: 'Classic Cabbage Kimchi',
        variant: '16 oz jar',
        price: 14.99,
        image: '/images/kimchi-jar.png',
        rating: 4.9,
        reviewCount: 342,
        badge: 'Best Seller',
        description: 'Our signature napa cabbage kimchi. Perfectly balanced, crisp, and bursting with live probiotics.',
        detailedDescription: 'Hand-crafted using a 100-year-old family recipe, our Classic Cabbage Kimchi is the heart of Passion Kimchi. We use only the finest Napa cabbage, sun-dried Korean chili flakes (Gochugaru), and a proprietary blend of aromatics to create a flavor profile that is deeply savory, naturally effervescent, and perfectly spicy. Slow-fermented at precise temperatures to ensure maximum probiotic density.',
        features: [
            'Probiotic Rich',
            'No Added Preservatives',
            'Non-GMO Ingredients',
            'Traditionally Fermented'
        ],
        ingredients: 'Napa Cabbage, Radish, Korean Chili Flakes, Garlic, Ginger, Green Onion, Sea Salt, Salted Shrimp, Anchovy Sauce, Sugar.',
        nutritionInfo: 'Serving Size: 28g. Calories: 10. Total Fat: 0g. Sodium: 210mg. Total Carb: 2g. Protein: 1g.',
        gallery: [
            '/images/kimchi-jar.png',
            '/images/products/classic-cabbage/detail-1.png',
            '/images/products/classic-cabbage/lifestyle-1.png'
        ]
    },
    {
        id: 'spicy-radish',
        name: 'Spicy Radish Kimchi',
        variant: '14 oz pouch',
        price: 12.99,
        image: '/images/kimchi-pouch.png',
        rating: 4.8,
        reviewCount: 218,
        badge: 'New',
        description: 'Bold Korean radish kimchi (kkakdugi) with a satisfying crunch and fiery chili kick.',
        detailedDescription: 'Known in Korea as Kkakdugi, our Spicy Radish Kimchi is celebrated for its incredible crunch and bold, spicy seasoning. We select local Korean radishes for their firm texture and natural sweetness. Cut into bite-sized cubes and tossed in a vibrant chili paste, this kimchi is the perfect accompaniment to soups, stews, and grilled meats.',
        features: [
            'Extra Crunchy Texture',
            'Immune Boosting',
            'Raw & Unpasteurized',
            'Keto Friendly'
        ],
        ingredients: 'Korean Radish, Korean Chili Flakes, Garlic, Ginger, Green Onion, Sea Salt, Salted Shrimp, Fish Sauce, Sugar.',
        nutritionInfo: 'Serving Size: 28g. Calories: 15. Total Fat: 0g. Sodium: 180mg. Total Carb: 3g. Protein: 1g.',
        gallery: [
            '/images/kimchi-pouch.png',
            '/images/products/spicy-radish/detail-1.png',
            '/images/products/spicy-radish/lifestyle-1.png'
        ]
    },
    {
        id: 'cucumber-kimchi',
        name: 'Cucumber Kimchi',
        variant: '12 oz jar',
        price: 11.99,
        image: '/images/kimchi-cucumber.png',
        rating: 4.7,
        reviewCount: 156,
        description: 'Light, refreshing oi sobagi. Stuffed cucumbers with green onion and fragrant sesame.',
        detailedDescription: 'Oi Sobagi, or Cucumber Kimchi, is a refreshing summer staple. We take crisp Kirby cucumbers, cut them into quarters, and stuff them with a fragrant mix of garlic chives, carrots, and toasted sesame seeds. This kimchi is intentionally less fermented than our cabbage varieties, preserving the fresh snap of the cucumber while delivering a delightful spicy-tangy punch.',
        features: [
            'Light & Refreshing',
            'Vegan Friendly',
            'Gluten Free',
            'Hand-Stuffed'
        ],
        ingredients: 'Cucumber, Garlic Chives, Korean Chili Flakes, Garlic, Ginger, Carrots, Sea Salt, Sugar, Toasted Sesame Seeds.',
        nutritionInfo: 'Serving Size: 28g. Calories: 12. Total Fat: 0.5g. Sodium: 190mg. Total Carb: 2g. Protein: 1g.',
        gallery: [
            '/images/kimchi-cucumber.png',
            '/images/products/cucumber-kimchi/detail-1.png',
            '/images/products/cucumber-kimchi/lifestyle-1.png'
        ]
    }
];
