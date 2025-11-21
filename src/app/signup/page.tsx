'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from '../login/page.module.css';

export default function SignupPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const router = useRouter();

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        // TODO: Implement actual registration
        console.log('Signup attempted with:', { name, email, password });
        // For demo purposes
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userName', name);
        router.push('/');
    };

    return (
        <div className={styles.container}>
            <div className={styles.loginBox}>
                {/* Left Panel */}
                <div className={styles.leftPanel}>
                    <div className={styles.logo}>CSNewsWala</div>
                    <h2 className={styles.welcome}>Join Us Today!</h2>
                    <p className={styles.description}>
                        Create your account to get personalized news recommendations, save your favorite articles,
                        and never miss important updates.
                    </p>
                </div>

                {/* Right Panel */}
                <div className={styles.rightPanel}>
                    <h1 className={styles.title}>Create Account</h1>
                    <p className={styles.subtitle}>Join thousands of readers staying informed</p>

                    <form onSubmit={handleSignup} className={styles.form}>
                        <div className={styles.inputGroup}>
                            <label htmlFor="name" className={styles.label}>Full Name</label>
                            <input
                                id="name"
                                type="text"
                                className={styles.input}
                                placeholder="John Doe"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="email" className={styles.label}>Email Address</label>
                            <input
                                id="email"
                                type="email"
                                className={styles.input}
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="password" className={styles.label}>Password</label>
                            <input
                                id="password"
                                type="password"
                                className={styles.input}
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="confirmPassword" className={styles.label}>Confirm Password</label>
                            <input
                                id="confirmPassword"
                                type="password"
                                className={styles.input}
                                placeholder="••••••••"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                minLength={6}
                            />
                        </div>

                        <button type="submit" className={styles.button}>
                            Create Account
                        </button>
                    </form>

                    <div className={styles.divider}>
                        <span className={styles.dividerText}>OR</span>
                    </div>

                    <div className={styles.socialButtons}>
                        <button className={styles.socialButton}>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M18.1713 8.36791H17.5001V8.33333H10.0001V11.6667H14.7096C14.0225 13.6071 12.1763 15 10.0001 15C7.23882 15 5.00006 12.7612 5.00006 10C5.00006 7.23875 7.23882 5 10.0001 5C11.2746 5 12.4342 5.48083 13.3171 6.26625L15.6742 3.90917C14.1859 2.52208 12.1951 1.66667 10.0001 1.66667C5.39798 1.66667 1.66673 5.39792 1.66673 10C1.66673 14.6021 5.39798 18.3333 10.0001 18.3333C14.6022 18.3333 18.3334 14.6021 18.3334 10C18.3334 9.44125 18.2759 8.89583 18.1713 8.36791Z" fill="#FFC107" />
                                <path d="M2.62756 6.12125L5.36548 8.12917C6.10631 6.29501 7.90048 5.00001 10.0005 5.00001C11.2751 5.00001 12.4347 5.48084 13.3176 6.26626L15.6747 3.90918C14.1864 2.52209 12.1955 1.66667 10.0005 1.66667C6.79923 1.66667 4.02339 3.47376 2.62756 6.12125Z" fill="#FF3D00" />
                                <path d="M10.0001 18.3333C12.1526 18.3333 14.1084 17.5096 15.5871 16.17L13.0079 13.9875C12.1431 14.6452 11.0864 15.0009 10.0001 15C7.83256 15 5.99215 13.6179 5.29882 11.6892L2.58215 13.7829C3.96049 16.4817 6.76132 18.3333 10.0001 18.3333Z" fill="#4CAF50" />
                                <path d="M18.1713 8.36791H17.5001V8.33333H10.0001V11.6667H14.7096C14.3809 12.5902 13.7889 13.3972 13.0067 13.9879L13.0079 13.9871L15.5871 16.1696C15.4046 16.3354 18.3334 14.1667 18.3334 10C18.3334 9.44125 18.2759 8.89583 18.1713 8.36791Z" fill="#1976D2" />
                            </svg>
                            Google
                        </button>
                        <button className={styles.socialButton}>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20 10C20 4.47715 15.5229 0 10 0C4.47715 0 0 4.47715 0 10C0 14.9912 3.65684 19.1283 8.4375 19.8785V12.8906H5.89844V10H8.4375V7.79688C8.4375 5.29063 9.93047 3.90625 12.2146 3.90625C13.3084 3.90625 14.4531 4.10156 14.4531 4.10156V6.5625H13.1922C11.95 6.5625 11.5625 7.3334 11.5625 8.125V10H14.3359L13.8926 12.8906H11.5625V19.8785C16.3432 19.1283 20 14.9912 20 10Z" fill="#1877F2" />
                            </svg>
                            Facebook
                        </button>
                    </div>

                    <div className={styles.signupLink}>
                        Already have an account? <Link href="/login">Sign in</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
