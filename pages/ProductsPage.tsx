import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import Breadcrumbs from '../components/Breadcrumbs';

const ProductsPage: React.FC = () => {
  const [searchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    type: searchParams.get('type') || 'all',
    color: 'all',
    price: 'all',
  });
  
  // This effect will update the filter if the user navigates (e.g., using back/forward buttons
  // or clicking another category link) while already on the products page.
  useEffect(() => {
    const typeFromUrl = searchParams.get('type') || 'all';
    if (typeFromUrl !== filters.type) {
      setFilters({ type: typeFromUrl, color: 'all', price: 'all' });
    }
  }, [searchParams, filters.type]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const clearFilters = () => {
    setFilters({ type: 'all', color: 'all', price: 'all' });
  };
  
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const typeMatch = filters.type === 'all' || product.type === filters.type;
      const colorMatch = filters.color === 'all' || product.color === filters.color;
      
      const priceMatch = filters.price === 'all' ||
        (filters.price === 'under40' && product.price < 40) ||
        (filters.price === '40to50' && product.price >= 40 && product.price <= 50) ||
        (filters.price === 'over50' && product.price > 50);

      return typeMatch && colorMatch && priceMatch;
    });
  }, [filters]);

  const uniqueTypes = ['all', ...Array.from(new Set(PRODUCTS.map(p => p.type)))];
  const uniqueColors = ['all', ...Array.from(new Set(PRODUCTS.map(p => p.color)))];

  const crumbs = [
    { label: 'Home', path: '/' },
    { label: 'Shop' },
  ];

  return (
    <>
      <Breadcrumbs crumbs={crumbs} />
      <div className="container mx-auto px-6 py-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-primary font-bold">Our Collection</h1>
          <p className="mt-2 text-lg text-text/80 max-w-2xl mx-auto">Each bouquet is thoughtfully arranged with the freshest blooms.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md h-fit">
            <h2 className="text-2xl font-serif font-bold text-primary mb-6">Filter By</h2>
            <div className="space-y-6">
              <div>
                <label htmlFor="type-filter" className="block text-sm font-medium text-gray-700 mb-1">Flower Type</label>
                <select id="type-filter" name="type" value={filters.type} onChange={handleFilterChange} className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary">
                  {uniqueTypes.map(type => (
                    <option key={type} value={type}>{type === 'all' ? 'All Types' : type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="color-filter" className="block text-sm font-medium text-gray-700 mb-1">Color</label>
                <select id="color-filter" name="color" value={filters.color} onChange={handleFilterChange} className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary">
                  {uniqueColors.map(color => (
                    <option key={color} value={color}>{color === 'all' ? 'All Colors' : color}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="price-filter" className="block text-sm font-medium text-gray-700 mb-1">Price Range</label>
                <select id="price-filter" name="price" value={filters.price} onChange={handleFilterChange} className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary">
                  <option value="all">Any Price</option>
                  <option value="under40">Under $40</option>
                  <option value="40to50">$40 - $50</option>
                  <option value="over50">Over $50</option>
                </select>
              </div>
            </div>
            <button onClick={clearFilters} className="w-full mt-8 bg-secondary text-primary font-bold py-2 px-4 rounded-md hover:bg-opacity-90 transition-colors">
              Clear Filters
            </button>
          </aside>

          {/* Products Grid */}
          <main className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-lg shadow-md">
                <h3 className="text-2xl font-semibold text-primary">No Bouquets Found</h3>
                <p className="text-text/70 mt-2">Try adjusting your filters to find the perfect match.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </>
  );
};

export default ProductsPage;
