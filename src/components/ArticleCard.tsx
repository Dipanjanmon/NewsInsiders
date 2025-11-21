import Link from 'next/link';
import styles from './ArticleCard.module.css';
import { Article } from '@/lib/data';


interface ArticleCardProps {
    article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
    return (
        <div className={styles.card}>
            <Link href={`/article/${article.id}`} className={styles.imageWrapper}>
                <img src={`https://picsum.photos/seed/${article.id}/400/200`} alt={article.title} className={styles.image} />
            </Link>
            <div className={styles.content}>
                <div className={styles.meta}>
                    {article.category}
                    {article.isPremium && <span className={styles.premiumBadge}>Premium</span>}
                </div>
                <h3 className={styles.title}>
                    <Link href={`/article/${article.id}`}>{article.title}</Link>
                </h3>
                <p className={styles.excerpt}>{article.excerpt}</p>
                <div className={styles.author}>By {article.author}</div>
            </div>
        </div>
    );
}
