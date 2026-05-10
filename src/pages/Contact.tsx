import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Buy',
    budget: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <div className="container animate-slide-up">
          <h1 className="page-title">Get in Touch</h1>
          <p className="page-subtitle">Ready to start your investment journey? Our team of luxury real estate experts is here to assist you.</p>
        </div>
      </div>

      <section className="section container">
        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info-col animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="contact-heading">Contact Information</h2>
            <p className="contact-text">
              Whether you are looking to buy, sell, or explore investment opportunities, we provide personalized service tailored to your unique goals.
            </p>
            
            <div className="info-cards">
              <div className="info-card">
                <div className="info-icon-wrapper">
                  <MapPin className="info-icon" />
                </div>
                <div>
                  <h4 className="info-title">Office Location</h4>
                  <p className="info-detail">123 Luxury Ave, Beverly Hills<br />CA 90210, United States</p>
                </div>
              </div>
              
              <div className="info-card">
                <div className="info-icon-wrapper">
                  <Phone className="info-icon" />
                </div>
                <div>
                  <h4 className="info-title">Phone</h4>
                  <p className="info-detail">+1 (555) 123-4567<br />Mon-Fri, 9am to 6pm PST</p>
                </div>
              </div>
              
              <div className="info-card">
                <div className="info-icon-wrapper">
                  <Mail className="info-icon" />
                </div>
                <div>
                  <h4 className="info-title">Email</h4>
                  <p className="info-detail">info@theinvestspace.com<br />investments@theinvestspace.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Lead Generation Form */}
          <div className="contact-form-col animate-slide-up" style={{ animationDelay: '0.4s' }}>
            {isSubmitted ? (
              <div className="success-message">
                <div className="success-icon">✓</div>
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for reaching out, {formData.name}. One of our luxury agents will contact you shortly.</p>
                <button className="btn-primary" onClick={() => setIsSubmitted(false)}>Send Another Message</button>
              </div>
            ) : (
              <form className="lead-form" onSubmit={handleSubmit}>
                <h3 className="form-title">Send us a Message</h3>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} placeholder="john@example.com" />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="interest">I'm interested in...</label>
                    <select id="interest" name="interest" value={formData.interest} onChange={handleChange}>
                      <option value="Buy">Buying a Property</option>
                      <option value="Sell">Selling a Property</option>
                      <option value="Invest">Investment Opportunities</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="budget">Estimated Budget</label>
                    <select id="budget" name="budget" value={formData.budget} onChange={handleChange}>
                      <option value="">Select a range</option>
                      <option value="1M-2M">$1M - $2M</option>
                      <option value="2M-5M">$2M - $5M</option>
                      <option value="5M-10M">$5M - $10M</option>
                      <option value="10M+">$10M+</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange} placeholder="Tell us about your real estate goals..."></textarea>
                </div>

                <button type="submit" className="btn-primary submit-btn">
                  Send Message <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
