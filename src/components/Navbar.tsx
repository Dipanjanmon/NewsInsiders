'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';
import { CATEGORIES } from '@/lib/data';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => setIsOpen(false);

    return (
        <>
            <nav className={styles.navbar}>
                <div className={styles.container}>
                    <Link href="/" className={styles.logo} onClick={closeMenu}>
                        NEWS INSIDERS
                    </Link>

                    <div className={`${styles.navLinks} ${isOpen ? styles.open : ''}`}>
                        {CATEGORIES.map((cat) => (
                            <Link
                                key={cat}
                                href={`/category/${cat.toLowerCase().replace(/\s+/g, '-')}`}
                                className={styles.navLink}
                                onClick={closeMenu}
                            >
                                {cat}
                            </Link>
                        ))}
                        <Link
                            href="/login"
                            className={`${styles.navLink} ${styles.adminLink}`}
                            onClick={closeMenu}
                            style={{ marginTop: '20px', fontSize: '1rem' }}
                        >

                        </Link>
                    </div>

                    <div className={styles.actions}>
                        <Link href="/login" className={styles.adminLink}>
                            Sign In
                        </Link>
                        <button className={styles.subscribeBtn}>Subscribe</button>
                    </div>

                    <button
                        className={`${styles.menuToggle} ${isOpen ? styles.open : ''}`}
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                    >
                        <span className={styles.bar}></span>
                        <span className={styles.bar}></span>
                        <span className={styles.bar}></span>
                    </button>
                </div>
            </nav>
            <div
                className={`${styles.overlay} ${isOpen ? styles.open : ''}`}
                onClick={closeMenu}
            />
        </>
    );
}