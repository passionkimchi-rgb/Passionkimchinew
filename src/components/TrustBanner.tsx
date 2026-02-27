import styles from './TrustBanner.module.css';

const features = [
    {
        id: 'rooted-tradition',
        emoji: '🇰🇷',
        title: 'Rooted in Tradition',
        description: 'Made the way Korean families have prepared kimchi for generations.',
    },
    {
        id: 'small-batches',
        emoji: '🫙',
        title: 'Crafted in Small Batches',
        description: 'Slow fermentation develops deeper, richer flavor you can taste.',
    },
    {
        id: 'made-with-passion',
        emoji: '❤️',
        title: 'Made With Passion',
        description: 'Every jar reflects care, culture, and commitment to authenticity.',
    },
];

export default function TrustBanner() {
    return (
        <section className={styles.section} id="process" aria-labelledby="heritage-heading">
            <div className={styles.container}>
                <header className={styles.header}>
                    <h2 id="heritage-heading" className={styles.title}>
                        It&rsquo;s Not Just Kimchi. It&rsquo;s Heritage.
                    </h2>
                    <p className={styles.sub}>
                        Rooted in Korean tradition. Crafted with care. Built for modern kitchens.
                    </p>
                </header>

                <div className={styles.layout}>
                    <div className={styles.copy}>
                        <ul className={styles.list}>
                            {features.map((f) => (
                                <li key={f.id} className={styles.item} id={f.id}>
                                    <span className={styles.badge} aria-hidden="true">{f.emoji}</span>
                                    <div>
                                        <h3 className={styles.itemTitle}>{f.title}</h3>
                                        <p className={styles.itemDesc}>{f.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <div className={styles.cta}>
                            <a className={styles.ctaBtn} href="#shop">Shop the Sauce</a>
                            <a className={styles.ctaLink} href="#story">Read Our Story →</a>
                        </div>
                    </div>

                    <figure className={styles.media}>
                        <img
                            className={styles.mediaImg}
                            src="/images/kimchi-jar.png"
                            alt="Passion Kimchi jar with fresh ingredients"
                            loading="lazy"
                        />
                    </figure>
                </div>
            </div>
        </section>
    );
}
