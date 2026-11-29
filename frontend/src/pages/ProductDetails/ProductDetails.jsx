import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiStar, FiShoppingBag, FiHeart, FiTruck, FiShield, FiArrowLeft, FiMinus, FiPlus } from 'react-icons/fi';
import { getProductById } from '../../services/productService';
import { useCart } from '../../hooks/useCart';
import { formatCurrency, getProductImages, getCategoryName } from '../../utils/helpers';
import Loader from '../../components/Loader/Loader';
import Button from '../../components/Button/Button';
import { toast } from 'react-toastify';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState('');

  const { addToCart, toggleWishlist, wishlistItems } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
        const imgs = getProductImages(data);
        setSelectedImage(imgs[0] || '');
      } catch (err) {
        console.error('Error fetching product details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <Loader text="Loading product details..." />;
  if (!product) return <div className="text-center py-20 text-slate-500">Product not found.</div>;

  const isWishlisted = wishlistItems.some((item) => item._id === product._id);
  const images = getProductImages(product);
  const stockCount = product.stock ?? product.countInStock ?? 0;
  const ratingValue = product.ratings ?? product.rating ?? 4.8;
  const categoryName = getCategoryName(product.category);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`Added ${quantity} x ${product.name} to cart!`);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    toast.info(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <div className="space-y-10">
      {/* Back Link */}
      <Link to="/products" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors">
        <FiArrowLeft className="w-4 h-4" /> Back to Products Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xs">
        {/* Images Gallery */}
        <div className="space-y-4">
          <div className="bg-slate-100 rounded-2xl overflow-hidden aspect-square border border-slate-200 relative">
            <img
              src={selectedImage || images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-4">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === img ? 'border-blue-600 scale-105' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details Info */}
        <div className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">{categoryName}</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1 leading-tight">{product.name}</h1>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center text-amber-500 text-sm font-bold gap-1">
                <FiStar className="fill-amber-400" />
                <span className="text-slate-800">{Number(ratingValue).toFixed(1)}</span>
              </div>
              <span className="text-slate-300">•</span>
              <span className="text-xs text-slate-500">{product.numReviews || 0} Verified Reviews</span>
            </div>
          </div>

          <div className="flex items-baseline gap-3 pb-6 border-b border-slate-200">
            <span className="text-3xl font-black text-slate-900">{formatCurrency(product.price)}</span>
            {product.originalPrice && (
              <span className="text-base text-slate-400 line-through">{formatCurrency(product.originalPrice)}</span>
            )}
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>

          {/* Stock Status */}
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${stockCount > 0 ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
            <span className="text-xs font-semibold text-slate-700">
              {stockCount > 0 ? `In Stock (${stockCount} available)` : 'Out of Stock'}
            </span>
          </div>

          {/* Quantity Selector & Action Buttons */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold text-slate-700">Quantity:</span>
              <div className="flex items-center bg-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-slate-600 hover:bg-slate-200 transition-colors"
                >
                  <FiMinus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(stockCount || 10, quantity + 1))}
                  className="px-3 py-2 text-slate-600 hover:bg-slate-200 transition-colors"
                >
                  <FiPlus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                onClick={handleAddToCart}
                disabled={stockCount === 0}
                className="flex-1 py-3.5 text-sm gap-2"
              >
                <FiShoppingBag className="w-4 h-4" /> Add to Cart
              </Button>
              <Button
                variant="secondary"
                onClick={handleToggleWishlist}
                className="px-5 py-3.5"
              >
                <FiHeart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <FiTruck className="text-blue-600 w-4 h-4" />
              <span>Free Shipping over $100</span>
            </div>
            <div className="flex items-center gap-2">
              <FiShield className="text-emerald-600 w-4 h-4" />
              <span>1 Year Official Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
