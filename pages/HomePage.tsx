import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';

const HomePage: React.FC = () => {
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center h-[70vh] flex items-center justify-center text-white"
        style={{ backgroundImage: `url('https://picsum.photos/id/225/1600/900')` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative text-center z-10 px-4">
          <h1 
            className="text-5xl md:text-7xl font-serif font-bold tracking-tight opacity-0 animate-slide-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            The flower zone
          </h1>
          <p 
            className="mt-4 text-lg md:text-xl max-w-2xl mx-auto opacity-0 animate-slide-in-up"
            style={{ animationDelay: '0.4s' }}
          >
            Discover beautifully curated flower bunches, delivered fresh to brighten your day.
          </p>
          <div 
            className="opacity-0 animate-slide-in-up" 
            style={{ animationDelay: '0.6s' }}
          >
            <Link 
              to="/products"
              className="mt-8 inline-block bg-secondary text-primary font-bold py-3 px-8 rounded-full text-lg hover:bg-opacity-90 transition-all duration-300 shadow-lg"
            >
              Shop All Bouquets
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-serif text-center text-primary font-bold mb-12">Featured Bouquets</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner Section */}
      <section className="bg-accent/20 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-primary font-bold">Summer Radiance Collection</h2>
          <p className="mt-4 text-lg text-text/80 max-w-2xl mx-auto">
            Brighten your home with our exclusive summer collection. Get 15% off on all seasonal bouquets!
          </p>
          <Link 
            to="/products"
            className="mt-8 inline-block bg-primary text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-primary/90 transition-all duration-300 shadow-lg"
          >
            Shop Seasonal Specials
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;