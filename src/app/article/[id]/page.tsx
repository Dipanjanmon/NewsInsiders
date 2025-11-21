import { getArticleById, getArticles } from '@/lib/data';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AdSlot from '@/components/AdSlot';
import ArticleCard from '@/components/ArticleCard';
import Link from 'next/link';
import styles from './page.module.css';
import { notFound } from 'next/navigation';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function ArticlePage({ params }: PageProps) {
    const { id } = await params;
    const article = await getArticleById(id);

    if (!article) {
        notFound();
    }

    // Get recommended articles (same category, excluding current article)
    const allArticles = await getArticles();
    const recommendedArticles = allArticles
        .filter(a => a.category === article.category && a.id !== article.id)
        .slice(0, 3);

    // Get trending articles (first 5 articles)
    const trendingArticles = allArticles.slice(0, 5);

    return (
        <>
            <Navbar />
            <div className="container">
                <div className={styles.articleWrapper}>
                    {/* Main Article Content */}
                    <main className={styles.articleContainer}>
                        {/* Top Ad */}
                        <AdSlot format="horizontal" slot="article-top" />

                        <header className={styles.header}>
                            <div className={styles.meta}>{article.category}</div>
                            <h1 className={styles.title}>{article.title}</h1>
                            <div className={styles.authorBox}>
                                <span>By <span className={styles.authorName}>{article.author}</span></span>
                                <span>•</span>
                                <span>{new Date(article.publishedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                            </div>
                        </header>

                        <div className={styles.imageWrapper}>
                            <img src={article.imageUrl} alt={article.title} className={styles.image} />
                        </div>

                        {/* Ad after image */}
                        <AdSlot format="horizontal" slot="article-after-image" />

                        <article className={styles.content}>
                            {/* Simulating paragraphs for better visual check */}
                            <p>{article.content}</p>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>

                            {/* Mid-article Ad */}
                            <AdSlot format="square" slot="article-mid-content" />

                            <p>
                                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                            </p>
                            <p>
                                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                            </p>
                        </article>

                        {/* Bottom Ad */}
                        <AdSlot format="horizontal" slot="article-bottom" />

                        {/* Recommended Articles Section */}
                        {recommendedArticles.length > 0 && (
                            <section className={styles.recommendedSection}>
                                <h2 className={styles.recommendedTitle}>Recommended Articles</h2>
                                <div className={styles.recommendedGrid}>
                                    {recommendedArticles.map((recommendedArticle) => (
                                        <ArticleCard key={recommendedArticle.id} article={recommendedArticle} />
                                    ))}
                                </div>
                            </section>
                        )}
                    </main>

                    {/* Right Sidebar with Trending + Ads */}
                    <aside className={styles.sidebar}>
                        {/* Trending Articles */}
                        <div className={styles.trendingSection}>
                            <h3 className={styles.sidebarTitle}>Trending Now</h3>
                            <div className={styles.trendingList}>
                                {trendingArticles.map((trendingArticle, index) => (
                                    <Link
                                        key={trendingArticle.id}
                                        href={`/article/${trendingArticle.id}`}
                                        className={styles.trendingItem}
                                    >
                                        <span className={styles.trendingRank}>0{index + 1}</span>
                                        <div className={styles.trendingContent}>
                                            <h4 className={styles.trendingTitle}>{trendingArticle.title}</h4>
                                            <span className={styles.trendingCategory}>{trendingArticle.category}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Ad Slots */}
                        <div className={styles.sidebarAd}>
                            <div className={styles.adContent}>
                                <div className={styles.adLabel}>Advertisement</div>
                                <div>160x600</div>
                                <div style={{ fontSize: '0.7rem', marginTop: '8px' }}>Google AdSense</div>
                            </div>
                        </div>

                        <div className={styles.sidebarAd}>
                            <div className={styles.adContent}>
                                <div className={styles.adLabel}>Advertisement</div>
                                <div>160x600</div>
                                <div style={{ fontSize: '0.7rem', marginTop: '8px' }}>Google AdSense</div>
                            </div>
                        </div>

                        <div className={styles.sidebarAd}>
                            <div className={styles.adContent}>
                                <div className={styles.adLabel}>Advertisement</div>
                                <div>160x600</div>
                                <div style={{ fontSize: '0.7rem', marginTop: '8px' }}>Google AdSense</div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
            <Footer />
        </>
    );
}
