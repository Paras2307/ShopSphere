import React from 'react';
import { useCart } from '../../hooks/useCart';
import ProductCard from '../../components/ProductCard/ProductCard';
import { FiHeart } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';

const Wishlist = () => {
  const { wishlistItems } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="bg-white p-12 text-center rounded-3xl border border-slate-200 shadow-xs space-y-6 max-w-xl mx-auto my-12">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
          <FiHeart className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Your Wishlist is Empty</h2>
          <p className="text-xs text-slate-500 mt-2">Save your favorite products to quickly purchase them later.</p>
        </div>
        <Link to="/products">
          <Button className="px-6 py-3 text-sm">Explore Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">Saved Wishlist</h1>
        <p className="text-xs text-slate-500 mt-1">{wishlistItems.length} items saved for later</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlistItems.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
