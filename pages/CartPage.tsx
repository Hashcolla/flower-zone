import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

const TrashIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
);


const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, itemCount, totalPrice } = useCart();
  const navigate = useNavigate();

  if (itemCount === 0) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl font-serif text-primary mb-4">Your Cart is Empty</h1>
        <p className="text-lg text-text/80 mb-8">Looks like you haven't added any flowers yet.</p>
        <Link to="/products" className="bg-primary text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-primary/90 transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl md:text-5xl font-serif text-primary font-bold text-center mb-12">Your Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
          {cart.map(item => (
            <div key={item.product.id} className="flex items-center py-4 border-b last:border-b-0">
              <img src={item.product.imageUrls[0]} alt={item.product.name} className="w-24 h-24 object-cover rounded-md" />
              <div className="flex-grow ml-4">
                <h3 className="text-lg font-semibold text-primary">{item.product.name}</h3>
                <p className="text-text/70">${item.product.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center">
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value))}
                  className="w-16 p-1 border rounded-md text-center mx-4"
                />
                <p className="w-24 text-right font-semibold">${(item.product.price * item.quantity).toFixed(2)}</p>
                <button onClick={() => removeFromCart(item.product.id)} className="ml-4 text-gray-500 hover:text-red-500">
                  <TrashIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-2xl font-serif font-bold text-primary border-b pb-4">Order Summary</h2>
          <div className="py-4 space-y-2">
            <div className="flex justify-between">
              <span>Subtotal ({itemCount} items)</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>
          </div>
          <div className="flex justify-between font-bold text-xl border-t pt-4">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <button 
            onClick={() => navigate('/checkout')}
            className="w-full mt-6 bg-primary text-white font-bold py-3 rounded-lg text-lg hover:bg-primary/90 transition-colors">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;