import React from 'react';
import styles from './Banner.module.css';

interface BannerProps {
    category: string;
}

export default function Banner({ category }: BannerProps) {
    // Use category as seed for consistent random image per category
    const src = `https://picsum.photos/seed/${encodeURIComponent(category)}/1200/300`;
    return (
        <div className={styles.bannerWrapper}>
            <img src={src} alt={`${category} banner`} className={styles.bannerImage} />
        </div>
    );
}
