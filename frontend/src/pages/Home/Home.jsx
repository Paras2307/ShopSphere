import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiShield, FiTruck, FiRefreshCw, FiHeadphones } from 'react-icons/fi';
import ProductCard from '../../components/ProductCard/ProductCard';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import Loader from '../../components/Loader/Loader';
import { getFeaturedProducts, getProducts, getCategories } from '../../services/productService';
import { CATEGORIES } from '../../utils/constants';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState(CATEGORIES);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setApiError(false);
        const [featuredData, allData, catData] = await Promise.all([
          getFeaturedProducts(),
          getProducts(),
          getCategories().catch(() => []),
        ]);
        setFeaturedProducts(Array.isArray(featuredData) ? featuredData : featuredData.products || []);
        setAllProducts(Array.isArray(allData) ? allData : allData.products || []);

        if (Array.isArray(catData) && catData.length > 0) {
          const iconLookup = Object.fromEntries(CATEGORIES.map((c) => [c.name.toLowerCase(), c.icon]));
          setCategories(
            catData.map((c) => ({
              id: c._id,
              name: c.name,
              icon: iconLookup[c.name.toLowerCase()] || 'FiShoppingBag',
              count: c.count ?? 0,
            }))
          );
        }
      } catch (err) {
        console.error('Failed to load homepage products:', err);
        setApiError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-14">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-50 via-white to-slate-100 p-8 sm:p-12 lg:p-16 border border-slate-200 shadow-sm">
        <div className="relative z-10 max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            New Season Arrivals & Best Sellers
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Everyday Essentials, <span className="text-blue-600">Delivered Fast</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Shop curated electronics, apparel, home & kitchen gear, and workspace favorites with verified quality and hassle-free returns.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/products"
              className="px-6 py-3.5 rounded-xl font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 inline-flex items-center gap-2 transition-colors"
            >
              Shop Now <FiArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/categories"
              className="px-6 py-3.5 rounded-xl font-semibold bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 transition-colors"
            >
              Explore Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Badges Bar */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: FiTruck, title: 'Free Express Shipping', desc: 'On orders above $100' },
          { icon: FiShield, title: 'Secure Payment', desc: '256-bit Encrypted SSL' },
          { icon: FiRefreshCw, title: '30 Days Return', desc: 'Hassle-free money back' },
          { icon: FiHeadphones, title: '24/7 Support', desc: 'Dedicated help line' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl flex items-center gap-4 border border-slate-200 shadow-xs">
            <div className="p-3 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
              <item.icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
              <p className="text-xs text-slate-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Categories Showcase */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Popular Categories</h2>
            <p className="text-xs sm:text-sm text-slate-500">Browse by department</p>
          </div>
          <Link to="/categories" className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
            View All <FiArrowRight />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Featured Products</h2>
            <p className="text-xs sm:text-sm text-slate-500">Top picks from our store</p>
          </div>
          <Link to="/products" className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
            Shop All <FiArrowRight />
          </Link>
        </div>

        {loading ? (
          <Loader text="Loading store catalog..." />
        ) : apiError ? (
          <div className="bg-amber-50 rounded-2xl border border-amber-200 p-8 text-center">
            <p className="text-sm font-bold text-amber-800">Backend server se connection nahi ho paa raha</p>
            <p className="text-xs text-amber-700 mt-1">
              Please backend folder me <code className="bg-amber-100 px-1.5 py-0.5 rounded">npm run dev</code> run karein (port 5000).
            </p>
          </div>
        ) : (featuredProducts.length > 0 ? featuredProducts : allProducts).length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {(featuredProducts.length > 0 ? featuredProducts : allProducts).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <p className="text-sm font-semibold text-slate-700">No products in database yet.</p>
            <p className="text-xs text-slate-500 mt-1">Add products from the Admin Dashboard to display them here.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
