import styles from './AdSlot.module.css';

interface AdSlotProps {
    format?: 'horizontal' | 'square' | 'vertical';
    slot?: string; // Google AdSense slot ID
}

export default function AdSlot({ format = 'horizontal', slot }: AdSlotProps) {
    // TODO: Replace this with actual Google AdSense code
    // Example AdSense integration:
    // <ins className="adsbygoogle"
    //      style={{ display: 'block' }}
    //      data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
    //      data-ad-slot={slot}
    //      data-ad-format="auto"
    //      data-full-width-responsive="true"></ins>

    return (
        <div className={`${styles.adSlot} ${styles[format]}`}>
            <div className={styles.adContent}>
                <div className={styles.adLabel}>Advertisement</div>
                <div>Google AdSense Placeholder</div>
                {slot && <div style={{ fontSize: '0.7rem', marginTop: '4px' }}>Slot: {slot}</div>}
            </div>
        </div>
    );
}
