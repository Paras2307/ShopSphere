import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingBag, FiGithub, FiTwitter, FiInstagram, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-300 pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
                <FiShoppingBag className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Shop<span className="text-blue-400">Sphere</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
              Your trusted destination for modern electronics, fashion, home essentials, and lifestyle gear — delivered fast with secure checkout.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-colors">
                <FiGithub className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-colors">
                <FiTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-colors">
                <FiInstagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Shop</h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/products" className="hover:text-blue-400 transition-colors">All Products</Link></li>
              <li><Link to="/products?category=Electronics" className="hover:text-blue-400 transition-colors">Electronics</Link></li>
              <li><Link to="/products?category=Fashion" className="hover:text-blue-400 transition-colors">Fashion Apparel</Link></li>
              <li><Link to="/products?category=Home" className="hover:text-blue-400 transition-colors">Home & Living</Link></li>
              <li><Link to="/categories" className="hover:text-blue-400 transition-colors">Categories Catalog</Link></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Account</h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/profile" className="hover:text-blue-400 transition-colors">User Profile</Link></li>
              <li><Link to="/orders" className="hover:text-blue-400 transition-colors">Order History</Link></li>
              <li><Link to="/cart" className="hover:text-blue-400 transition-colors">Shopping Cart</Link></li>
              <li><Link to="/wishlist" className="hover:text-blue-400 transition-colors">Wishlist</Link></li>
              <li><Link to="/login" className="hover:text-blue-400 transition-colors">Sign In</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Contact Us</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2.5"><FiMapPin className="text-blue-400" /> San Francisco, CA 94107</li>
              <li className="flex items-center gap-2.5"><FiMail className="text-blue-400" /> support@shopsphere.dev</li>
              <li className="flex items-center gap-2.5"><FiPhone className="text-blue-400" /> +1 (800) 555-0199</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} ShopSphere Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
