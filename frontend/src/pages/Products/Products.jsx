import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiFilter, FiSliders, FiGrid } from 'react-icons/fi';
import ProductCard from '../../components/ProductCard/ProductCard';
import Loader from '../../components/Loader/Loader';
import SearchBar from '../../components/SearchBar/SearchBar';
import { getProducts, getCategories } from '../../services/productService';
import { CATEGORIES } from '../../utils/constants';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(CATEGORIES);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [sortOption, setSortOption] = useState('newest');

  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    getCategories()
      .then((catData) => {
        if (Array.isArray(catData) && catData.length > 0) {
          setCategories(catData.map((c) => ({ id: c._id, name: c.name, count: c.count ?? 0 })));
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const fetchProductsData = async () => {
      try {
        setLoading(true);
        const data = await getProducts({ category: selectedCategory, search: searchQuery });
        let list = Array.isArray(data) ? data : data.products || [];

        if (sortOption === 'low-high') {
          list = [...list].sort((a, b) => a.price - b.price);
        } else if (sortOption === 'high-low') {
          list = [...list].sort((a, b) => b.price - a.price);
        } else if (sortOption === 'rating') {
          list = [...list].sort((a, b) => (b.ratings ?? b.rating ?? 0) - (a.ratings ?? a.rating ?? 0));
        }

        setProducts(list);
      } catch (err) {
        console.error('Failed to fetch products catalog:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProductsData();
  }, [selectedCategory, searchQuery, sortOption]);

  const handleCategorySelect = (catName) => {
    const newCat = selectedCategory === catName ? '' : catName;
    setSelectedCategory(newCat);
    if (newCat) {
      searchParams.set('category', newCat);
    } else {
      searchParams.delete('category');
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="space-y-8">
      {/* Catalog Banner */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-1">Product Catalog</h1>
          <p className="text-xs text-slate-500">
            {searchQuery
              ? `Showing search results for "${searchQuery}"`
              : selectedCategory
              ? `Browsing ${selectedCategory} products`
              : 'Explore our complete collection of quality items'}
          </p>
        </div>
        <div className="w-full md:w-80">
          <SearchBar placeholder="Filter products..." />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs h-fit space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FiFilter className="text-blue-600" /> Filters
            </h3>
            {selectedCategory && (
              <button
                onClick={() => handleCategorySelect('')}
                className="text-xs text-rose-600 hover:underline font-medium"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Category List */}
          <div>
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">Categories</h4>
            <div className="space-y-1.5">
              <button
                onClick={() => handleCategorySelect('')}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                  !selectedCategory
                    ? 'bg-blue-50 text-blue-700 border border-blue-200 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                All Departments
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.name)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
                    selectedCategory.toLowerCase() === cat.name.toLowerCase()
                      ? 'bg-blue-50 text-blue-700 border border-blue-200 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className="text-[10px] text-slate-400">{cat.count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sort Options */}
          <div className="pt-4 border-t border-slate-200">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <FiSliders className="text-blue-600" /> Sort By
            </h4>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
            >
              <option value="newest">Newest Arrivals</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <Loader text="Fetching catalog..." />
          ) : products.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
              <FiGrid className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900">No Products Found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                We couldn&apos;t find any products matching your active search or category filter.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('');
                  setSearchParams({});
                }}
                className="mt-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
