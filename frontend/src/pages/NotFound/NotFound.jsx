import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';
import { FiHome } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center py-12 px-4 space-y-6">
      <div className="text-8xl font-black text-blue-600">404</div>
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">Page Not Found</h2>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          The page you are searching for might have been moved, deleted, or does not exist.
        </p>
      </div>
      <Link to="/">
        <Button className="px-6 py-3 text-sm gap-2">
          <FiHome /> Return to Home
        </Button>
      </Link>
    </div>
  );
};

export default NotFound;
