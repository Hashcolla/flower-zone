import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { getArrangementIdeas } from '../services/geminiService';
import Spinner from '../components/Spinner';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductCard from '../components/ProductCard';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const [ideas, setIdeas] = useState<string>('');
  const [isLoadingIdeas, setIsLoadingIdeas] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const product = useMemo(() => {
    return PRODUCTS.find(p => p.id === parseInt(id || '0'));
  }, [id]);

  const [selectedImage, setSelectedImage] = useState<string>(product?.imageUrls[0] || '');

  useEffect(() => {
    if (product && product.imageUrls.length > 0) {
      setSelectedImage(product.imageUrls[0]);
    }
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) {
      return [];
    }
    return PRODUCTS
      .filter(p => (p.type === product.type || p.color === product.color) && p.id !== product.id)
      .slice(0, 4);
  }, [product]);

  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  
  const isWished = product ? isInWishlist(product.id) : false;

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      setNotification(`${quantity} x ${product.name} added to cart!`);
      setTimeout(() => setNotification(null), 3000);
    }
  };

  const handleWishlistToggle = () => {
    if (product) {
      if (isWished) {
        removeFromWishlist(product.id);
        setNotification(`${product.name} removed from wishlist!`);
      } else {
        addToWishlist(product);
        setNotification(`${product.name} added to wishlist!`);
      }
      setTimeout(() => setNotification(null), 3000);
    }
  };

  const handleGetIdeas = async () => {
    if (product) {
      setIsLoadingIdeas(true);
      setIdeas('');
      const result = await getArrangementIdeas(product.name);
      setIdeas(result);
      setIsLoadingIdeas(false);
    }
  };

  if (!product) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold">Product not found</h1>
        <Link to="/products" className="text-primary hover:underline mt-4 inline-block">Back to Shop</Link>
      </div>
    );
  }
  
  const crumbs = [
    { label: 'Home', path: '/' },
    { label: 'Shop', path: '/products' },
    { label: product.name },
  ];

  return (
    <>
      <Breadcrumbs crumbs={crumbs} />
      <div className="container mx-auto px-6 py-6">
        {notification && (
          <div className="fixed top-24 right-6 bg-green-500 text-white py-2 px-4 rounded-lg shadow-lg z-50 animate-fade-in-out">
            {notification}
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Left Column: Product Image Gallery */}
          <div>
            <div className="w-full rounded-lg shadow-lg overflow-hidden group mb-4">
              <img 
                src={selectedImage} 
                alt={product.name} 
                className="w-full h-auto object-cover transition-all duration-500 ease-in-out group-hover:scale-110" 
              />
            </div>
            {product.imageUrls.length > 1 && (
              <div className="flex space-x-2 justify-center">
                {product.imageUrls.map((imgUrl, index) => (
                  <button 
                    key={index}
                    onClick={() => setSelectedImage(imgUrl)}
                    className={`w-20 h-20 rounded-md overflow-hidden border-2 transition-colors ${selectedImage === imgUrl ? 'border-primary' : 'border-transparent'}`}
                  >
                    <img src={imgUrl} alt={`${product.name} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {/* Right Column: Product Details */}
          <div className="flex flex-col">
            <h1 className="text-4xl md:text-5xl font-serif text-primary font-bold">{product.name}</h1>
            <p className="text-3xl text-text my-4">${product.price.toFixed(2)}</p>
            <p className="text-text/80 leading-relaxed mb-6">{product.description}</p>
            
            <div className="flex items-center my-6">
              <label htmlFor="quantity" className="mr-4 font-semibold text-lg">Quantity:</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 p-2 border border-gray-300 rounded-md text-center"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <button 
                onClick={handleAddToCart}
                className="flex-grow bg-primary text-white font-bold py-3 px-6 rounded-lg text-lg hover:bg-primary/90 transition-colors duration-300 shadow-md">
                Add to Cart
              </button>
              <button
                onClick={handleWishlistToggle}
                className={`sm:w-1/2 font-bold py-3 px-6 rounded-lg text-lg transition-colors duration-300 shadow-md ${
                  isWished 
                  ? 'bg-accent/20 text-accent border border-accent' 
                  : 'bg-secondary text-primary hover:bg-secondary/80'
                }`}>
                {isWished ? 'In Wishlist' : 'Add to Wishlist'}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-12 border-t">
          <h2 className="text-3xl font-serif text-primary text-center font-bold">Need Inspiration?</h2>
          <p className="text-center mt-2 text-text/80 max-w-2xl mx-auto">Let our AI floral assistant suggest some beautiful arrangement ideas for your {product.name}.</p>
          <div className="text-center mt-6">
            <button
              onClick={handleGetIdeas}
              disabled={isLoadingIdeas}
              className="bg-accent text-white font-bold py-3 px-8 rounded-full hover:bg-accent/90 transition-colors duration-300 disabled:bg-gray-400">
              {isLoadingIdeas ? 'Generating Ideas...' : 'Get Arrangement Ideas'}
            </button>
          </div>
          {isLoadingIdeas && <Spinner />}
          {ideas && (
            <div className="mt-8 bg-white p-6 md:p-8 rounded-lg shadow-md prose max-w-none">
              <pre className="whitespace-pre-wrap font-sans text-base">{ideas}</pre>
            </div>
          )}
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t">
            <h2 className="text-3xl font-serif text-primary text-center font-bold mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(relatedProduct => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ProductDetailPage;