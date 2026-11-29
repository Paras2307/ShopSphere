import React, { useEffect, useState } from 'react';
import { FiPackage, FiCalendar, FiClock } from 'react-icons/fi';
import { getMyOrders } from '../../services/orderService';
import { formatCurrency, formatDate } from '../../utils/helpers';
import Loader from '../../components/Loader/Loader';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const data = await getMyOrders();
        setOrders(Array.isArray(data) ? data : data.orders || []);
      } catch (err) {
        console.error('Failed to load user orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <Loader text="Retrieving your order history..." />;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">Order History</h1>
        <p className="text-xs text-slate-500 mt-1">Track and review all your past store purchases</p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <FiPackage className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800">No orders placed yet</h3>
          <p className="text-xs text-slate-500">When you purchase items, your orders will appear here.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order._id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 gap-2">
                <div>
                  <span className="text-[11px] text-slate-500 font-mono">ORDER ID: {order._id}</span>
                  <div className="flex items-center gap-4 mt-1 text-xs text-slate-600">
                    <span className="flex items-center gap-1.5"><FiCalendar className="text-blue-600" /> {formatDate(order.createdAt)}</span>
                    <span className="flex items-center gap-1.5"><FiClock className="text-blue-600" /> {order.paymentMethod}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    order.status === 'Delivered'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}>
                    {order.status || 'Processing'}
                  </span>
                  <span className="text-lg font-extrabold text-slate-900">{formatCurrency(order.totalPrice)}</span>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                {order.orderItems?.map((item, idx) => {
                  const qty = item.qty ?? item.quantity ?? 1;
                  return (
                    <div key={idx} className="flex items-center justify-between text-xs py-1">
                      <div className="flex items-center gap-3">
                        {item.image && (
                          <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover border border-slate-200" />
                        )}
                        <div>
                          <p className="font-semibold text-slate-900">{item.name}</p>
                          <p className="text-slate-500">{qty} x {formatCurrency(item.price)}</p>
                        </div>
                      </div>
                      <span className="font-bold text-slate-900">{formatCurrency(item.price * qty)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
