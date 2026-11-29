import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { FiGrid, FiBox, FiShoppingBag, FiArrowLeft, FiShield } from 'react-icons/fi';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AdminLayout = () => {
  const location = useLocation();

  const sidebarLinks = [
    { name: 'Overview', path: '/admin', icon: FiGrid },
    { name: 'Manage Products', path: '/admin/products', icon: FiBox },
    { name: 'Manage Orders', path: '/admin/orders', icon: FiShoppingBag },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between p-6 shadow-sm">
        <div>
          <div className="flex items-center gap-3 pb-6 border-b border-slate-200 mb-6">
            <div className="p-2 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
              <FiShield className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Admin Hub</h2>
              <p className="text-[11px] text-slate-500">ShopSphere Control</p>
            </div>
          </div>

          <nav className="space-y-2">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-200">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-slate-900 transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" /> Back to Store
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>

      <ToastContainer position="bottom-right" theme="light" autoClose={3000} />
    </div>
  );
};

export default AdminLayout;
