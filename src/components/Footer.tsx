import { Home, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link to="/" className="brand">
              <Home className="brand-icon" />
              <span className="brand-text">The Invest Space</span>
            </Link>
            <p className="footer-description">
              Elevating your real estate journey. Discover premium properties, insightful market trends, and expert guidance to make your next best investment.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">IG</a>
              <a href="#" className="social-link">TW</a>
              <a href="#" className="social-link">IN</a>
            </div>
          </div>
          
          <div className="footer-links-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-list">
              <li><Link to="/">Featured Listings</Link></li>
              <li><Link to="/blog">Education & Insights</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          
          <div className="footer-contact-col">
            <h4 className="footer-heading">Contact Info</h4>
            <ul className="footer-list contact-list">
              <li><MapPin size={18} className="contact-icon" /> 123 Luxury Ave, Beverly Hills, CA</li>
              <li><Phone size={18} className="contact-icon" /> +1 (555) 123-4567</li>
              <li><Mail size={18} className="contact-icon" /> info@theinvestspace.com</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} The Invest Space. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
