
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-20 text-center">
      <h1 className="text-6xl font-serif text-primary font-bold">404</h1>
      <h2 className="text-3xl font-semibold text-text mt-4">Page Not Found</h2>
      <p className="text-lg text-text/80 mt-2">Sorry, the page you are looking for does not exist.</p>
      <Link to="/" className="mt-8 inline-block bg-primary text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-primary/90 transition-colors">
        Go to Homepage
      </Link>
    </div>
  );
};

export default NotFoundPage;
