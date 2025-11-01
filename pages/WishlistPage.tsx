import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../hooks/useWishlist';
import { useCart } from '../hooks/useCart';
import type { Product } from '../types';

const TrashIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
);

const WishlistPage: React.FC = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [notification, setNotification] = useState<string | null>(null);

  const handleMoveToCart = (product: Product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
    setNotification(`${product.name} moved to cart!`);
    setTimeout(() => setNotification(null), 3000);
  };

  if (wishlist.length === 0) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl font-serif text-primary mb-4">Your Wishlist is Empty</h1>
        <p className="text-lg text-text/80 mb-8">Add your favorite bouquets to your wishlist to save them for later.</p>
        <Link to="/products" className="bg-primary text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-primary/90 transition-colors">
          Discover Flowers
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      {notification && (
        <div className="fixed top-24 right-6 bg-green-500 text-white py-2 px-4 rounded-lg shadow-lg z-50 animate-fade-in-out">
          {notification}
        </div>
      )}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif text-primary font-bold">My Wishlist</h1>
        <p className="mt-2 text-lg text-text/80 max-w-2xl mx-auto">Your collection of beautiful bouquets saved for later.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {wishlist.map(product => (
          <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
            <Link to={`/products/${product.id}`} className="block">
              <img src={product.imageUrls[0]} alt={product.name} className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-primary font-serif truncate">{product.name}</h3>
                <p className="text-md text-text/80 mt-1">${product.price.toFixed(2)}</p>
              </div>
            </Link>
            <div className="p-4 mt-auto border-t flex space-x-2">
              <button 
                onClick={() => handleMoveToCart(product)}
                className="w-full bg-primary text-white text-sm font-bold py-2 px-2 rounded-md hover:bg-primary/90 transition-colors"
              >
                Move to Cart
              </button>
              <button 
                onClick={() => removeFromWishlist(product.id)}
                className="p-2 text-gray-400 hover:text-red-500 border rounded-md"
                aria-label="Remove from wishlist"
              >
                <TrashIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;