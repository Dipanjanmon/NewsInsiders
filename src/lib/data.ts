export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  imageUrl: string;
  publishedAt: string;
  isPremium: boolean;
}

export const CATEGORIES = ['Technology', 'Business', 'Stock Market'];

export const MOCK_ARTICLES: Article[] = [
  // Technology
  {
    id: '1',
    title: 'The Rise of Generative AI in Enterprise',
    excerpt: 'How large language models are transforming business operations and decision-making processes.',
    content: 'Full content goes here...',
    author: 'Sarah Connor',
    category: 'Technology',
    imageUrl: 'https://placehold.co/800x500?text=Tech+AI',
    publishedAt: '2023-11-20T10:00:00Z',
    isPremium: false,
  },
  {
    id: '2',
    title: 'New Chip Architecture Promises 50% More Efficiency',
    excerpt: 'A breakthrough in semiconductor design could lead to longer battery life for all devices.',
    content: 'Full content goes here...',
    author: 'Mike Ross',
    category: 'Technology',
    imageUrl: 'https://placehold.co/800x500?text=Chips',
    publishedAt: '2023-11-19T14:30:00Z',
    isPremium: false,
  },
  {
    id: '3',
    title: 'Quantum Computing: Are We There Yet?',
    excerpt: 'Experts discuss the timeline for practical quantum applications in cryptography.',
    content: 'Full content goes here...',
    author: 'Alan Turing',
    category: 'Technology',
    imageUrl: 'https://placehold.co/800x500?text=Quantum',
    publishedAt: '2023-11-18T09:15:00Z',
    isPremium: false,
  },

  // Business
  {
    id: '4',
    title: 'Global Supply Chains Face New Challenges',
    excerpt: 'Logistics companies are adapting to shifting geopolitical landscapes.',
    content: 'Full content goes here...',
    author: 'Jessica Pearson',
    category: 'Business',
    imageUrl: 'https://placehold.co/800x500?text=Supply+Chain',
    publishedAt: '2023-11-20T11:00:00Z',
    isPremium: false,
  },
  {
    id: '5',
    title: 'Startup Funding Hits a 5-Year Low',
    excerpt: 'Venture capitalists are becoming more selective amidst economic uncertainty.',
    content: 'Full content goes here...',
    author: 'Louis Litt',
    category: 'Business',
    imageUrl: 'https://placehold.co/800x500?text=Startups',
    publishedAt: '2023-11-17T16:45:00Z',
    isPremium: false,
  },
  {
    id: '6',
    title: 'The Future of Remote Work Policies',
    excerpt: 'Major corporations are revising their hybrid work strategies for 2024.',
    content: 'Full content goes here...',
    author: 'Donna Paulsen',
    category: 'Business',
    imageUrl: 'https://placehold.co/800x500?text=Remote+Work',
    publishedAt: '2023-11-16T13:20:00Z',
    isPremium: false,
  },

  // Stock Market
  {
    id: '7',
    title: 'S&P 500 Reaches All-Time High',
    excerpt: 'Market optimism drives major indices to record-breaking levels.',
    content: 'Full content goes here...',
    author: 'Harvey Specter',
    category: 'Stock Market',
    imageUrl: 'https://placehold.co/800x500?text=S%26P+500',
    publishedAt: '2023-11-20T15:00:00Z',
    isPremium: false,
  },
  {
    id: '8',
    title: 'Tech Stocks Rally Ahead of Earnings Season',
    excerpt: 'Investors are betting big on AI-driven growth for major tech giants.',
    content: 'Full content goes here...',
    author: 'Rachel Zane',
    category: 'Stock Market',
    imageUrl: 'https://placehold.co/800x500?text=Tech+Stocks',
    publishedAt: '2023-11-19T10:30:00Z',
    isPremium: false,
  },
  {
    id: '9',
    title: 'Oil Prices Fluctuate Amidst Global Tensions',
    excerpt: 'Energy sector sees volatility as international relations remain strained.',
    content: 'Full content goes here...',
    author: 'Robert Zane',
    category: 'Stock Market',
    imageUrl: 'https://placehold.co/800x500?text=Oil',
    publishedAt: '2023-11-18T12:00:00Z',
    isPremium: false,
  },
  {
    id: '10',
    title: 'This is my demo news article',
    excerpt: 'Energy sector sees volatility as international relations remain strained.',
    content: 'Full content goes here...',
    author: 'Robert Zane',
    category: 'Stock Market',
    imageUrl: 'https://placehold.co/800x500?text=Oil',
    publishedAt: '2025-11-18T12:00:00Z',
    isPremium: false,
  },
];

// Simulating a database
let articles = [...MOCK_ARTICLES];

export const getArticles = async (): Promise<Article[]> => {
  return articles;
};

export const getArticleById = async (id: string): Promise<Article | undefined> => {
  return articles.find((article) => article.id === id);
};

export const createArticle = async (article: Article): Promise<void> => {
  articles.push(article);
};

export const deleteArticle = async (id: string): Promise<void> => {
  articles = articles.filter((article) => article.id !== id);
};
