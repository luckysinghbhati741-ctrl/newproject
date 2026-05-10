import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './BlogCard.css';

interface BlogCardProps {
  image: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

export function BlogCard({ image, title, excerpt, date, category }: BlogCardProps) {
  return (
    <article className="blog-card animate-slide-up">
      <div className="blog-image-wrapper">
        <img src={image} alt={title} className="blog-image" />
        <span className="blog-category">{category}</span>
      </div>
      
      <div className="blog-content">
        <div className="blog-meta">
          <Calendar size={14} />
          <span>{date}</span>
        </div>
        
        <h3 className="blog-title">
          <Link to="#">{title}</Link>
        </h3>
        
        <p className="blog-excerpt">{excerpt}</p>
        
        <Link to="#" className="blog-read-more">
          Read Article <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
