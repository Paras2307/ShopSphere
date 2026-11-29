import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingBag, FiHeart, FiStar } from 'react-icons/fi';
import { useCart } from '../../hooks/useCart';
import { formatCurrency, getProductImage, getCategoryName } from '../../utils/helpers';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlistItems } = useCart();
  const isWishlisted = wishlistItems.some((item) => item._id === product._id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    toast.info(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const mainImage = getProductImage(product);
  const categoryName = getCategoryName(product.category);
  const ratingValue = product.ratings ?? product.rating ?? 4.5;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden transition-all duration-200 flex flex-col justify-between relative border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-lg">
      <div>
        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 backdrop-blur-sm text-slate-500 hover:text-rose-500 transition-colors shadow-sm border border-slate-200"
        >
          <FiHeart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        {/* Product Image Container */}
        <Link to={`/products/${product._id}`} className="block relative aspect-square overflow-hidden bg-slate-100">
          <img
            src={mainImage}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
          />
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="absolute top-3 left-3 bg-rose-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs">
              SALE
            </span>
          )}
        </Link>

        {/* Product Information */}
        <div className="p-4">
          <div className="flex items-center justify-between text-[11px] text-blue-600 font-semibold mb-1 uppercase tracking-wider">
            <span>{categoryName}</span>
            <div className="flex items-center gap-1 text-amber-500">
              <FiStar className="w-3.5 h-3.5 fill-amber-400" />
              <span className="text-slate-700 font-bold">{Number(ratingValue).toFixed(1)}</span>
            </div>
          </div>

          <Link to={`/products/${product._id}`}>
            <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-1.5">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-slate-500 line-clamp-2 mb-3">
            {product.description}
          </p>
        </div>
      </div>

      {/* Footer Price & Add Button */}
      <div className="px-4 pb-4 pt-3 flex items-center justify-between border-t border-slate-100">
        <div>
          <span className="text-lg font-extrabold text-slate-900">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="ml-2 text-xs text-slate-400 line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shadow-xs"
        >
          <FiShoppingBag className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
