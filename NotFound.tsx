import { Link } from 'react-router';
import { Home, Leaf } from 'lucide-react';

export function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-emerald-50 to-white px-4">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Leaf className="w-12 h-12 text-emerald-600" />
        </div>
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-600 mb-8">
          Oops! The page you're looking for doesn't exist. 
          Let's get you back to exploring VERDELIFE.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-8 py-4 bg-emerald-600 text-white font-semibold rounded-full hover:bg-emerald-700 transition-all hover:scale-105"
        >
          <Home className="mr-2 w-5 h-5" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
