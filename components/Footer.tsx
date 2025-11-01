import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';

// Define SVG icons for social media links
const FacebookIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

const InstagramIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

const TwitterIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
);

const Footer: React.FC = () => {
  const uniqueCategories = [...new Set(PRODUCTS.map(p => p.type))];

  return (
    <footer className="bg-primary text-background mt-16">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Brand & Contact */}
          <div>
            <p className="font-serif text-2xl font-bold mb-2">The flower zone</p>
            <p className="text-sm text-background/70">
              Crafted with care for flower lovers.
            </p>
            <div className="mt-4 text-sm text-background/80 space-y-2">
                <address className="not-italic">
                    123 Floral Lane<br/>
                    Blossomville, FL 12345
                </address>
                <p><a href="tel:+11234567890" className="hover:underline">Phone: (123) 456-7890</a></p>
                <p><a href="mailto:contact@theflowerzone.com" className="hover:underline">Email: contact@theflowerzone.com</a></p>
            </div>
            <div className="mt-4 flex space-x-4">
                <a href="#" aria-label="Facebook" className="text-background/80 hover:text-white transition-colors"><FacebookIcon className="w-5 h-5"/></a>
                <a href="#" aria-label="Instagram" className="text-background/80 hover:text-white transition-colors"><InstagramIcon className="w-5 h-5"/></a>
                <a href="#" aria-label="Twitter" className="text-background/80 hover:text-white transition-colors"><TwitterIcon className="w-5 h-5"/></a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:underline text-background/80 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/products" className="hover:underline text-background/80 hover:text-white transition-colors">Shop</Link></li>
              <li><Link to="/gallery" className="hover:underline text-background/80 hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/account" className="hover:underline text-background/80 hover:text-white transition-colors">My Account</Link></li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h3 className="font-bold text-lg mb-4 uppercase tracking-wider">Categories</h3>
            <ul className="space-y-2">
              {uniqueCategories.map(category => (
                <li key={category}>
                  <Link 
                    to={`/products?type=${encodeURIComponent(category)}`} 
                    className="hover:underline text-background/80 hover:text-white transition-colors capitalize"
                  >
                    {category}
                  </Link>
                </li>
              ))}
               <li>
                <Link to="/products" className="hover:underline text-background/80 hover:text-white transition-colors capitalize">All Bouquets</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section: Copyright & Legal */}
        <div className="mt-12 pt-8 border-t border-background/20 flex flex-col sm:flex-row justify-between items-center text-sm text-background/70">
          <p className="order-2 sm:order-1 mt-4 sm:mt-0">
            &copy; {new Date().getFullYear()} The flower zone. All rights reserved.
          </p>
          <div className="order-1 sm:order-2 flex space-x-6">
            <Link to="#" className="hover:underline hover:text-white transition-colors">Terms of Service</Link>
            <Link to="#" className="hover:underline hover:text-white transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;