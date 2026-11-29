import React, { useEffect, useState } from 'react';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import { getCategories } from '../../services/productService';
import { CATEGORIES } from '../../utils/constants';

const Categories = () => {
  const [categories, setCategories] = useState(CATEGORIES);

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const catData = await getCategories();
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
        console.error('Failed to load categories:', err);
      }
    };
    fetchCats();
  }, []);

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Explore Categories</h1>
        <p className="text-xs text-slate-500">Discover products organized by department (live counts from MongoDB).</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <CategoryCard key={cat.id} category={cat} />
        ))}
      </div>
    </div>
  );
};

export default Categories;
