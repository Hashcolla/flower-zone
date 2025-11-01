import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

const CheckoutPage: React.FC = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      alert('Order placed successfully! Thank you for your purchase.');
      clearCart();
      navigate('/');
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl md:text-5xl font-serif text-primary font-bold text-center mb-12">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        <div className="lg:col-span-3 bg-white p-8 rounded-lg shadow-md">
          <form onSubmit={handleSubmit}>
            <h2 className="text-2xl font-serif text-primary font-bold mb-6">Shipping Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="p-3 border rounded-md" required />
              <input type="text" placeholder="Last Name" className="p-3 border rounded-md" required />
            </div>
            <input type="email" placeholder="Email Address" className="w-full mt-4 p-3 border rounded-md" required />
            <input type="text" placeholder="Address" className="w-full mt-4 p-3 border rounded-md" required />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <input type="text" placeholder="City" className="p-3 border rounded-md" required />
              <input type="text" placeholder="State / Province" className="p-3 border rounded-md" required />
              <input type="text" placeholder="Zip / Postal Code" className="p-3 border rounded-md" required />
            </div>

            <h2 className="text-2xl font-serif text-primary font-bold mt-10 mb-6">Payment Details</h2>
            <input type="text" placeholder="Card Number" className="w-full p-3 border rounded-md" required />
            <div className="grid grid-cols-2 gap-4 mt-4">
              <input type="text" placeholder="MM / YY" className="p-3 border rounded-md" required />
              <input type="text" placeholder="CVC" className="p-3 border rounded-md" required />
            </div>

            <button 
              type="submit" 
              disabled={isProcessing}
              className="w-full mt-10 bg-primary text-white font-bold py-4 rounded-lg text-lg hover:bg-primary/90 transition-colors disabled:bg-gray-400">
              {isProcessing ? 'Processing Order...' : `Pay $${totalPrice.toFixed(2)}`}
            </button>
          </form>
        </div>
        <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-md h-fit">
          <h2 className="text-2xl font-serif text-primary font-bold mb-6">Your Order</h2>
          <div className="space-y-4">
            {cart.map(item => (
              <div key={item.product.id} className="flex justify-between items-start">
                <div className="flex">
                  <img src={item.product.imageUrls[0]} alt={item.product.name} className="w-16 h-16 object-cover rounded-md" />
                  <div className="ml-4">
                    <p className="font-semibold">{item.product.name}</p>
                    <p className="text-sm text-text/70">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-semibold">${(item.product.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t font-bold text-xl flex justify-between">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;