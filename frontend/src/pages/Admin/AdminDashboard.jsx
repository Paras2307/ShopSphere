import React, { useEffect, useState } from 'react';
import { FiDollarSign, FiBox, FiShoppingBag, FiUsers } from 'react-icons/fi';
import { formatCurrency } from '../../utils/helpers';
import API from '../../services/api';

const AdminDashboard = () => {
  const [metrics, setMetrics] = useState({
    revenue: 0,
    productsCount: 0,
    ordersCount: 0,
    usersCount: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsRes, ordersRes, usersRes] = await Promise.allSettled([
          API.get('/products'),
          API.get('/orders'),
          API.get('/users'),
        ]);

        const productsCount =
          productsRes.status === 'fulfilled'
            ? productsRes.value.data?.totalProducts ?? productsRes.value.data?.data?.length ?? 0
            : 0;
        const ordersList =
          ordersRes.status === 'fulfilled' ? ordersRes.value.data?.data || [] : [];
        const usersCount =
          usersRes.status === 'fulfilled'
            ? usersRes.value.data?.count ?? usersRes.value.data?.data?.length ?? 0
            : 0;
        const revenue = ordersList.reduce((acc, o) => acc + (o.totalPrice || 0), 0);

        setMetrics({
          revenue,
          productsCount,
          ordersCount: ordersList.length,
          usersCount,
        });
      } catch (err) {
        console.error('Failed to load admin metrics:', err);
      }
    };
    fetchStats();
  }, []);

  const stats = [
    { title: 'Total Revenue', value: formatCurrency(metrics.revenue), icon: FiDollarSign, color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
    { title: 'Total Products', value: `${metrics.productsCount} Items`, icon: FiBox, color: 'bg-blue-50 text-blue-600 border-blue-200' },
    { title: 'Total Orders', value: `${metrics.ordersCount} Orders`, icon: FiShoppingBag, color: 'bg-amber-50 text-amber-600 border-amber-200' },
    { title: 'Registered Users', value: `${metrics.usersCount} Customers`, icon: FiUsers, color: 'bg-rose-50 text-rose-600 border-rose-200' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">Store Analytics Overview</h1>
        <p className="text-xs text-slate-500 mt-1">Live metrics from MongoDB database</p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.title}</span>
                <div className={`p-3 rounded-2xl border ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900">{stat.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* System Status */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900">System Status & Integrations</h3>
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-2">
          <p className="flex items-center justify-between">
            <span>REST API Backend:</span>
            <span className="text-emerald-600 font-bold">CONNECTED</span>
          </p>
          <p className="flex items-center justify-between">
            <span>Database Storage:</span>
            <span className="text-blue-600 font-bold">MongoDB Atlas</span>
          </p>
          <p className="flex items-center justify-between">
            <span>Media Storage:</span>
            <span className="text-blue-600 font-bold">Cloudinary CDN</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
