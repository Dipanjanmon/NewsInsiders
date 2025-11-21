import { getArticles, CATEGORIES } from '@/lib/data';
import ArticleCard from '@/components/ArticleCard';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AdSlot from '@/components/AdSlot';
import Sidebar from '@/components/Sidebar';
import styles from './page.module.css';
import { notFound } from 'next/navigation';

interface PageProps {
    params: Promise<{ category: string }>;
}

export default async function CategoryPage({ params }: PageProps) {
    const { category } = await params;

    // Convert URL slug back to category name
    // "stock-market" -> "Stock Market"
    const categoryName = category
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

    // Find matching category
    const validCategory = CATEGORIES.find(
        cat => cat.toLowerCase().replace(/\s+/g, '-') === category.toLowerCase()
    );

    if (!validCategory) {
        notFound();
    }

    const allArticles = await getArticles();
    const articles = allArticles.filter(
        (a) => a.category === validCategory
    );

    return (
        <>
            <Navbar />
            <div className="container">
                <div className={styles.pageWrapper}>
                    {/* Main Content */}
                    <main className={styles.mainContent}>
                        {/* Top Banner Ad */}
                        <AdSlot format="horizontal" slot={`category-${category}-top`} />

                        <div className={styles.categoryHeader}>
                            <h1 className={styles.categoryTitle}>
                                {categoryName} News
                            </h1>
                            <p className={styles.categoryDescription}>
                                Latest updates and breaking news in {categoryName}
                            </p>
                        </div>

                        <div className={styles.grid}>
                            {articles.length > 0 ? (
                                articles.map((article, index) => (
                                    <div key={article.id} style={{ width: '100%' }}>
                                        <ArticleCard article={article} />
                                        {/* Ad after every 6 articles */}
                                        {(index + 1) % 6 === 0 && index !== articles.length - 1 && (
                                            <div style={{ gridColumn: '1 / -1', width: '100%' }}>
                                                <AdSlot format="horizontal" slot={`category-${category}-${Math.floor(index / 6)}`} />
                                            </div>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <p>No articles found in this category.</p>
                            )}
                        </div>

                        {/* Bottom Ad */}
                        <AdSlot format="horizontal" slot={`category-${category}-bottom`} />
                    </main>

                    {/* Right Sidebar with Ads */}
                    <Sidebar />
                </div>
            </div>
            <Footer />
        </>
    );
}
