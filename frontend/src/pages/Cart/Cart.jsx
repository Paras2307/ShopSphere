import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiShoppingBag, FiArrowRight, FiMinus, FiPlus } from 'react-icons/fi';
import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/helpers';
import Button from '../../components/Button/Button';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totals } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="bg-white p-12 text-center rounded-3xl border border-slate-200 shadow-xs space-y-6 max-w-xl mx-auto my-12">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
          <FiShoppingBag className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Your Cart is Empty</h2>
          <p className="text-xs text-slate-500 mt-2">Looks like you haven&apos;t added any products to your shopping cart yet.</p>
        </div>
        <Link to="/products">
          <Button className="px-6 py-3 text-sm">Explore Products Catalog</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Shopping Cart</h1>
          <p className="text-xs text-slate-500">{cartItems.length} items in your order</p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-rose-600 hover:text-rose-700 font-semibold flex items-center gap-1.5"
        >
          <FiTrash2 /> Empty Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Item Table/List */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4 justify-between"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image || 'https://via.placeholder.com/150'}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover border border-slate-200 bg-slate-100"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 line-clamp-1">{item.name}</h4>
                  <p className="text-xs text-blue-600 font-extrabold mt-0.5">{formatCurrency(item.price)}</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                {/* Quantity Buttons */}
                <div className="flex items-center bg-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    className="px-2.5 py-1.5 text-slate-600 hover:text-slate-900"
                  >
                    <FiMinus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-bold text-slate-900">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    className="px-2.5 py-1.5 text-slate-600 hover:text-slate-900"
                  >
                    <FiPlus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-right min-w-[70px]">
                  <p className="text-sm font-extrabold text-slate-900">
                    {formatCurrency(item.price * item.quantity)}
                  </p>
                </div>

                <button
                  onClick={() => removeFromCart(item._id)}
                  className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
                >
                  <FiTrash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Box */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs h-fit space-y-6">
          <h3 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-200">Order Summary</h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-bold text-slate-900">{formatCurrency(totals.itemsPrice)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Shipping Fee</span>
              <span className="font-bold text-emerald-600">{totals.shippingPrice === 0 ? 'FREE' : formatCurrency(totals.shippingPrice)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Estimated Tax (15%)</span>
              <span className="font-bold text-slate-900">{formatCurrency(totals.taxPrice)}</span>
            </div>

            <div className="pt-3 border-t border-slate-200 flex justify-between text-base font-extrabold text-slate-900">
              <span>Total Price</span>
              <span className="text-blue-600">{formatCurrency(totals.totalPrice)}</span>
            </div>
          </div>

          <Button
            onClick={() => navigate('/checkout')}
            className="w-full py-3.5 text-sm gap-2"
          >
            Proceed to Checkout <FiArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
