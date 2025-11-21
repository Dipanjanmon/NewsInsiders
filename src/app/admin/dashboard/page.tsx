'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Article, getArticles } from '@/lib/data';
import styles from './page.module.css';

export default function AdminDashboard() {
    const [articles, setArticles] = useState<Article[]>([]);
    const router = useRouter();

    useEffect(() => {
        // Check auth
        const isAdmin = localStorage.getItem('isAdmin');
        if (!isAdmin) {
            router.push('/admin/login');
            return;
        }

        // Fetch articles (simulated)
        getArticles().then(setArticles);
    }, [router]);

    return (
        <div className={styles.dashboard}>
            <header className={styles.header}>
                <h1 className={styles.title}>Admin Dashboard</h1>
                <Link href="/admin/editor" className={styles.addButton}>
                    + New Article
                </Link>
            </header>

            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Author</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {articles.map((article) => (
                        <tr key={article.id}>
                            <td>{article.title}</td>
                            <td>{article.category}</td>
                            <td>{article.author}</td>
                            <td>{new Date(article.publishedAt).toLocaleDateString()}</td>
                            <td>
                                <button className={styles.actionButton}>Edit</button>
                                <button className={`${styles.actionButton} ${styles.deleteButton}`}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
