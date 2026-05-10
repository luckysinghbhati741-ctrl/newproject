import { BlogCard } from '../components/BlogCard';
import './Blog.css';

const mockArticles = [
  {
    id: 1,
    image: '/images/blog_header.png',
    title: 'The Future of Real Estate Investment: 2026 Trends',
    excerpt: 'Discover the key emerging trends that will shape the luxury real estate market in the upcoming year, from sustainable architecture to tech-integrated homes.',
    date: 'May 10, 2026',
    category: 'Market Trends'
  },
  {
    id: 2,
    image: '/images/living_room_interior.png',
    title: 'Maximizing ROI on Luxury Interior Renovations',
    excerpt: 'Learn which high-end renovations yield the highest return on investment when preparing a premium property for the market.',
    date: 'April 28, 2026',
    category: 'Value Add'
  },
  {
    id: 3,
    image: '/images/hero_exterior.png',
    title: 'Understanding Commercial vs Residential Portfolios',
    excerpt: 'A comprehensive guide to diversifying your investment portfolio across different asset classes in the real estate sector.',
    date: 'April 15, 2026',
    category: 'Strategy'
  }
];

export function Blog() {
  return (
    <div className="blog-page">
      <div className="blog-header-wrapper">
        <div className="container">
          <div className="blog-header-content animate-slide-up">
            <span className="blog-tag">Education Hub</span>
            <h1 className="page-title">Insights & Analysis</h1>
            <p className="page-subtitle">Expert perspectives on market trends, investment strategies, and luxury property management.</p>
          </div>
        </div>
      </div>
      
      <section className="section container">
        {/* Featured Article */}
        <div className="featured-article animate-fade-in">
          <div className="featured-image-wrapper">
            <img src="/images/blog_header.png" alt="Featured Article" className="featured-image" />
          </div>
          <div className="featured-content">
            <span className="featured-category">Masterclass</span>
            <h2 className="featured-title">Building a Resilient Real Estate Portfolio in a Changing Economy</h2>
            <p className="featured-excerpt">
              In this exclusive masterclass summary, we explore defensive strategies for high-net-worth investors looking to protect and grow their assets regardless of market volatility. Learn the core principles of geographic diversification and asset allocation.
            </p>
            <button className="btn-primary featured-btn">Read Full Article</button>
          </div>
        </div>

        {/* Article Grid */}
        <div className="articles-section">
          <h2 className="section-title">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {mockArticles.map((article, index) => (
              <div key={article.id} style={{ animationDelay: `${index * 0.1 + 0.2}s` }}>
                <BlogCard {...article} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
