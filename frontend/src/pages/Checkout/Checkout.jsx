import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FiCreditCard, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import { useCart } from '../../hooks/useCart';
import { createOrder } from '../../services/orderService';
import { formatCurrency, getErrorMessage } from '../../utils/helpers';
import Button from '../../components/Button/Button';
import { toast } from 'react-toastify';

const Checkout = () => {
  const { cartItems, totals, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      address: '123 Innovation Drive',
      city: 'San Francisco',
      postalCode: '94107',
      country: 'United States',
      paymentMethod: 'Credit Card',
    },
  });

  const onSubmit = async (data) => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    try {
      setLoading(true);
      const orderPayload = {
        orderItems: cartItems.map((item) => ({
          name: item.name,
          price: item.price,
          qty: item.quantity,
          image: item.image,
          product: item._id,
        })),
        shippingAddress: {
          address: data.address,
          city: data.city,
          postalCode: data.postalCode,
          country: data.country,
        },
        paymentMethod: data.paymentMethod,
        itemsPrice: totals.itemsPrice,
        taxPrice: totals.taxPrice,
        shippingPrice: totals.shippingPrice,
        totalPrice: totals.totalPrice,
      };

      await createOrder(orderPayload);
      clearCart();
      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-slate-900">Checkout</h1>
        <p className="text-xs text-slate-500 mt-1">Complete your order details below</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Shipping & Payment Form */}
        <div className="md:col-span-2 space-y-6">
          {/* Shipping Address */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-3 border-b border-slate-200">
              <FiMapPin className="text-blue-600" /> Shipping Address
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Street Address</label>
                <input
                  type="text"
                  {...register('address', { required: 'Address is required' })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-blue-500"
                />
                {errors.address && <p className="text-xs text-rose-600 mt-1">{errors.address.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
                  <input
                    type="text"
                    {...register('city', { required: 'City is required' })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Postal Code</label>
                  <input
                    type="text"
                    {...register('postalCode', { required: 'Postal Code is required' })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Country</label>
                <input
                  type="text"
                  {...register('country', { required: 'Country is required' })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-3 border-b border-slate-200">
              <FiCreditCard className="text-blue-600" /> Payment Method
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {['Credit Card', 'PayPal', 'Stripe', 'Cash on Delivery'].map((method) => (
                <label
                  key={method}
                  className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer hover:border-blue-400 transition-colors"
                >
                  <input
                    type="radio"
                    value={method}
                    {...register('paymentMethod')}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs font-semibold text-slate-800">{method}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Order Review Side Box */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs h-fit space-y-6">
          <h3 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-200">Review Summary</h3>

          <div className="space-y-3 max-h-48 overflow-y-auto no-scrollbar pr-1">
            {cartItems.map((item) => (
              <div key={item._id} className="flex items-center justify-between text-xs">
                <span className="text-slate-600 line-clamp-1 flex-1 pr-2">
                  {item.quantity}x {item.name}
                </span>
                <span className="font-bold text-slate-900">{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-4 border-t border-slate-200 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Items Total</span>
              <span className="font-semibold text-slate-900">{formatCurrency(totals.itemsPrice)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Shipping</span>
              <span className="font-semibold text-slate-900">{formatCurrency(totals.shippingPrice)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Tax</span>
              <span className="font-semibold text-slate-900">{formatCurrency(totals.taxPrice)}</span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-200">
              <span>Amount Due</span>
              <span className="text-blue-600">{formatCurrency(totals.totalPrice)}</span>
            </div>
          </div>

          <Button type="submit" loading={loading} className="w-full py-3.5 text-sm gap-2">
            <FiCheckCircle /> Confirm & Place Order
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
