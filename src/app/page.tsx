import Link from 'next/link';
import { getArticles } from '@/lib/data';
import ArticleCard from '@/components/ArticleCard';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AdSlot from '@/components/AdSlot';
import Sidebar from '@/components/Sidebar';
import styles from './page.module.css';

export default async function Home() {
  const allArticles = await getArticles();

  // Get featured article (latest)
  const featured = allArticles[0];

  // Get latest news (first 6 articles)
  const latest = allArticles.slice(1, 7);

  // Filter by category
  const techArticles = allArticles.filter(a => a.category === 'Technology').slice(0, 3);
  const businessArticles = allArticles.filter(a => a.category === 'Business').slice(0, 3);
  const stockArticles = allArticles.filter(a => a.category === 'Stock Market').slice(0, 3);

  return (
    <>
      <Navbar />
      <div className="container">
        {/* Full Width Top Section */}
        <div className={styles.main}>
          {/* Top Banner Ad */}
          <AdSlot format="horizontal" slot="top-banner" />

          {/* Hero Section - Lead Story */}
          <section className={styles.hero}>
            {featured && (
              <div className={styles.leadStory}>
                <Link href={`/article/${featured.id}`} className={styles.leadImageWrapper}>
                  <img src={featured.imageUrl ?? `https://picsum.photos/seed/${featured.id}/800/500`} alt={featured.title} className={styles.leadImage} />
                </Link>
                <div className={styles.leadContent}>
                  <div className={styles.leadMeta}>
                    {featured.category} • {new Date(featured.publishedAt).toLocaleDateString()}
                  </div>
                  <h1 className={styles.leadTitle}>
                    <Link href={`/article/${featured.id}`}>{featured.title}</Link>
                  </h1>
                  <p className={styles.leadExcerpt}>{featured.excerpt}</p>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Two-Column Layout Starting from Latest News */}
        <div className={styles.pageWrapper}>
          {/* Main Content */}
          <main className={styles.mainContent}>
            {/* Latest News */}
            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>LATEST NEWS</h2>
              </div>
              <div className={styles.grid}>
                {latest.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </section>

            {/* Mid-content Ad */}
            <AdSlot format="horizontal" slot="mid-content-1" />

            {/* Technology Section */}
            <section className={styles.categorySection}>
              <div className={styles.categoryHeader}>
                <div className={styles.categoryIcon}></div>
                <h2 className={styles.categoryTitle}>TECHNOLOGY</h2>
                <Link href="/category/technology" className={styles.viewAll} style={{ marginLeft: 'auto' }}>
                  View All →
                </Link>
              </div>
              <div className={styles.grid}>
                {techArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </section>

            {/* Ad between sections */}
            <AdSlot format="horizontal" slot="mid-content-2" />

            {/* Business Section */}
            <section className={styles.categorySection}>
              <div className={styles.categoryHeader}>
                <div className={styles.categoryIcon}></div>
                <h2 className={styles.categoryTitle}>BUSINESS</h2>
                <Link href="/category/business" className={styles.viewAll} style={{ marginLeft: 'auto' }}>
                  View All →
                </Link>
              </div>
              <div className={styles.grid}>
                {businessArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </section>

            {/* Ad between sections */}
            <AdSlot format="horizontal" slot="mid-content-3" />

            {/* Stock Market Section */}
            <section className={styles.categorySection}>
              <div className={styles.categoryHeader}>
                <div className={styles.categoryIcon}></div>
                <h2 className={styles.categoryTitle}>STOCK MARKET</h2>
                <Link href="/category/stock-market" className={styles.viewAll} style={{ marginLeft: 'auto' }}>
                  View All →
                </Link>
              </div>
              <div className={styles.grid}>
                {stockArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </section>

            {/* Bottom Ad */}
            <AdSlot format="horizontal" slot="bottom-banner" />
          </main>

          {/* Right Sidebar with Ads - Starts from Latest News */}
          <Sidebar />
        </div>
      </div>
      <Footer />
    </>
  );
}
