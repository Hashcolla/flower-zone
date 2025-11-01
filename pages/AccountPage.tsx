
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const AccountPage: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    return null; // Or a loading indicator
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-serif text-primary font-bold mb-2">Welcome, {user.name}!</h1>
        <p className="text-text/80 mb-6">Email: {user.email}</p>

        <div className="mt-8">
            <h2 className="text-2xl font-serif text-primary font-bold mb-4">Order History</h2>
            <div className="border rounded-lg p-6 text-center text-text/60">
                <p>You have no recent orders.</p>
                <p className="text-sm mt-1">When you place an order, it will appear here.</p>
            </div>
        </div>

        <button 
          onClick={handleLogout}
          className="w-full mt-8 bg-accent text-white font-bold py-3 px-6 rounded-lg text-lg hover:bg-accent/90 transition-colors duration-300">
          Log Out
        </button>
      </div>
    </div>
  );
};

export default AccountPage;
