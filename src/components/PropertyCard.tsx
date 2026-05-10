import { Bed, Bath, Square, MapPin } from 'lucide-react';
import './PropertyCard.css';

interface PropertyCardProps {
  image: string;
  price: string;
  title: string;
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  badge?: string;
}

export function PropertyCard({ image, price, title, address, beds, baths, sqft, badge }: PropertyCardProps) {
  return (
    <div className="property-card animate-slide-up">
      <div className="property-image-wrapper">
        <img src={image} alt={title} className="property-image" />
        {badge && <span className="property-badge">{badge}</span>}
        <div className="property-price">{price}</div>
      </div>
      
      <div className="property-content">
        <h3 className="property-title">{title}</h3>
        <p className="property-address">
          <MapPin size={16} /> {address}
        </p>
        
        <div className="property-features">
          <div className="feature">
            <Bed size={18} />
            <span>{beds} Beds</span>
          </div>
          <div className="feature">
            <Bath size={18} />
            <span>{baths} Baths</span>
          </div>
          <div className="feature">
            <Square size={18} />
            <span>{sqft} sqft</span>
          </div>
        </div>
      </div>
    </div>
  );
}
