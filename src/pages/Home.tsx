import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { PropertyCard } from '../components/PropertyCard';
import './Home.css';

const mockProperties = [
  {
    id: 1,
    image: '/images/hero_exterior.png',
    price: '$4,250,000',
    title: 'Modern Architectural Masterpiece',
    address: '90210 Beverly Hills, CA',
    beds: 5,
    baths: 6,
    sqft: 6500,
    badge: 'New Listing'
  },
  {
    id: 2,
    image: '/images/living_room_interior.png',
    price: '$2,850,000',
    title: 'Luxury Skyline Penthouse',
    address: 'Downtown Metro, NY',
    beds: 3,
    baths: 3,
    sqft: 3200,
    badge: 'Featured'
  },
  {
    id: 3,
    image: '/images/hero_exterior.png',
    price: '$5,900,000',
    title: 'Oceanfront Estate',
    address: 'Malibu Coast, CA',
    beds: 6,
    baths: 7,
    sqft: 8100,
  },
  {
    id: 4,
    image: '/images/living_room_interior.png',
    price: '$1,450,000',
    title: 'Contemporary Loft',
    address: 'Arts District, LA',
    beds: 2,
    baths: 2,
    sqft: 1800,
  },
  {
    id: 5,
    image: '/images/hero_exterior.png',
    price: '$3,100,000',
    title: 'Minimalist Desert Retreat',
    address: 'Scottsdale, AZ',
    beds: 4,
    baths: 4,
    sqft: 4500,
  },
  {
    id: 6,
    image: '/images/living_room_interior.png',
    price: '$8,500,000',
    title: 'Ultra-Luxury Condo',
    address: 'Billionaires Row, NY',
    beds: 4,
    baths: 5,
    sqft: 5200,
    badge: 'Exclusive'
  }
];

export function Home() {
  const [filter, setFilter] = useState('All');

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <img src="/images/hero_exterior.png" alt="Luxury Home" className="hero-bg-img" />
          <div className="hero-overlay"></div>
        </div>
        <div className="container hero-content animate-slide-up">
          <h1 className="hero-title">Find Your Next <span className="highlight">Investment</span></h1>
          <p className="hero-subtitle">Discover premium real estate opportunities curated for the modern investor.</p>
          
          <div className="search-bar">
            <div className="search-input-wrapper">
              <Search className="search-icon" />
              <input type="text" placeholder="Search by location, property type, or keyword..." className="search-input" />
            </div>
            <button className="btn-primary search-btn">Search Properties</button>
          </div>
        </div>
      </section>

      {/* Filters & Listings */}
      <section className="section container">
        <div className="listings-header">
          <h2 className="section-title">Featured Listings</h2>
          
          <div className="filters">
            <button className={`filter-btn ${filter === 'All' ? 'active' : ''}`} onClick={() => setFilter('All')}>All</button>
            <button className={`filter-btn ${filter === 'Houses' ? 'active' : ''}`} onClick={() => setFilter('Houses')}>Houses</button>
            <button className={`filter-btn ${filter === 'Condos' ? 'active' : ''}`} onClick={() => setFilter('Condos')}>Condos</button>
            <button className="filter-icon-btn">
              <SlidersHorizontal size={20} />
              More Filters
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 listings-grid">
          {mockProperties.map((property, index) => (
            <div key={property.id} style={{ animationDelay: `${index * 0.1}s` }} className="animate-slide-up">
              <PropertyCard {...property} />
            </div>
          ))}
        </div>
        
        <div className="load-more-container">
          <button className="btn-outline">Load More Properties</button>
        </div>
      </section>
    </div>
  );
}
