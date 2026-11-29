import React from 'react';
import { Link } from 'react-router-dom';
import { FiCpu, FiShoppingBag, FiHome, FiActivity, FiSmile, FiBookOpen, FiArrowRight } from 'react-icons/fi';

const iconMap = {
  FiCpu: FiCpu,
  FiShoppingBag: FiShoppingBag,
  FiHome: FiHome,
  FiActivity: FiActivity,
  FiSmile: FiSmile,
  FiBookOpen: FiBookOpen,
};

const CategoryCard = ({ category }) => {
  const IconComponent = iconMap[category.icon] || FiShoppingBag;

  return (
    <Link
      to={`/products?category=${category.name}`}
      className="group bg-white rounded-2xl p-5 flex flex-col justify-between hover:-translate-y-1 transition-all duration-200 border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-md relative overflow-hidden"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
          <IconComponent className="w-5 h-5" />
        </div>
        <FiArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
      </div>

      <div>
        <h4 className="text-sm font-bold text-slate-900 mb-0.5 group-hover:text-blue-600 transition-colors">
          {category.name}
        </h4>
        <p className="text-xs text-slate-500">{category.count} Products</p>
      </div>
    </Link>
  );
};

export default CategoryCard;
