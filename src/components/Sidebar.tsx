import styles from './Sidebar.module.css';

export default function Sidebar() {
    return (
        <aside className={styles.sidebar}>
            <div className={styles.sidebarAd}>
                <div className={styles.adContent}>
                    <div className={styles.adLabel}>Advertisement</div>
                    <div>160x600</div>
                    <div style={{ fontSize: '0.7rem', marginTop: '8px' }}>Google AdSense</div>
                    <div style={{ fontSize: '0.7rem' }}>Skyscraper 1</div>
                </div>
            </div>

            <div className={styles.sidebarAd}>
                <div className={styles.adContent}>
                    <div className={styles.adLabel}>Advertisement</div>
                    <div>160x600</div>
                    <div style={{ fontSize: '0.7rem', marginTop: '8px' }}>Google AdSense</div>
                    <div style={{ fontSize: '0.7rem' }}>Skyscraper 2</div>
                </div>
            </div>

            <div className={styles.sidebarAd}>
                <div className={styles.adContent}>
                    <div className={styles.adLabel}>Advertisement</div>
                    <div>160x600</div>
                    <div style={{ fontSize: '0.7rem', marginTop: '8px' }}>Google AdSense</div>
                    <div style={{ fontSize: '0.7rem' }}>Skyscraper 3</div>
                </div>
            </div>

            <div className={styles.sidebarAd}>
                <div className={styles.adContent}>
                    <div className={styles.adLabel}>Advertisement</div>
                    <div>160x600</div>
                    <div style={{ fontSize: '0.7rem', marginTop: '8px' }}>Google AdSense</div>
                    <div style={{ fontSize: '0.7rem' }}>Skyscraper 4</div>
                </div>
            </div>
        </aside>
    );
}
