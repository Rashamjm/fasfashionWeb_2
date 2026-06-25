import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Truck, CheckCircle, Lock, Banknote } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAdmin } from '../context/AdminContext';
import { formatPrice } from '../lib/format';

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const { settings, addOrder } = useAdmin();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('cod');
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const shipping = totalPrice > settings.freeShippingThreshold ? 0 : settings.shippingCost;
  const tax = totalPrice * settings.taxRate;
  const finalTotal = totalPrice + shipping + tax;

  if (items.length === 0 && !isComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-stone-900 mb-4">Your cart is empty</h1>
          <Link to="/shop" className="text-amber-700 hover:underline">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Save order to admin/Supabase
      await addOrder({
        customer: {
          email: formData.email,
          firstName: formData.firstName,
          lastName: formData.lastName,
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
          phone: formData.phone,
        },
        items: items.map(item => ({
          product: item.product,
          quantity: item.quantity,
          size: item.size,
          color: item.color,
        })),
        subtotal: totalPrice,
        shipping,
        tax,
        total: finalTotal,
        paymentMethod,
      });

      setIsComplete(true);
      clearCart();
    } catch (err) {
      console.error('Order failed:', err);
      alert('Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-stone-900 mb-4">Order Confirmed!</h1>
          <p className="text-stone-600 mb-8">
            Thank you for shopping with {settings.storeName}. Your order has been placed successfully.
            {paymentMethod === 'cod' && ' You will pay cash when your order is delivered.'}
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-stone-900 text-white px-8 py-4 rounded-md font-medium hover:bg-amber-700 transition-colors"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/cart" className="inline-flex items-center gap-2 text-stone-600 hover:text-amber-700 mb-8 transition-colors">
          <ArrowLeft size={18} /> Back to Cart
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Checkout Form */}
          <div>
            <h1 className="font-serif text-3xl font-bold text-stone-900 mb-8">Checkout</h1>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Contact */}
              <section className="bg-stone-50 p-6 rounded-xl">
                <h2 className="font-semibold text-stone-900 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-stone-900 text-white text-xs flex items-center justify-center">1</span>
                  Contact Information
                </h2>
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 bg-white"
                />
              </section>

              {/* Shipping */}
              <section className="bg-stone-50 p-6 rounded-xl">
                <h2 className="font-semibold text-stone-900 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-stone-900 text-white text-xs flex items-center justify-center">2</span>
                  Shipping Address
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 bg-white"
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 bg-white"
                  />
                  <input
                    type="text"
                    name="address"
                    placeholder="Street address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="sm:col-span-2 w-full px-4 py-3 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 bg-white"
                  />
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 bg-white"
                  />
                  <input
                    type="text"
                    name="postalCode"
                    placeholder="Postal code"
                    value={formData.postalCode}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 bg-white"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="sm:col-span-2 w-full px-4 py-3 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 bg-white"
                  />
                </div>
              </section>

              {/* Payment Method */}
              <section className="bg-stone-50 p-6 rounded-xl">
                <h2 className="font-semibold text-stone-900 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-stone-900 text-white text-xs flex items-center justify-center">3</span>
                  Payment Method
                </h2>
                <div className="space-y-3">
                  {settings.enableCod && (
                    <label
                      className={`flex items-center gap-4 p-4 border rounded-md cursor-pointer transition-colors ${
                        paymentMethod === 'cod' ? 'border-amber-700 bg-amber-50' : 'border-stone-200 bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="w-4 h-4 text-amber-700"
                      />
                      <div className="flex items-center gap-3 flex-1">
                        <Banknote size={24} className="text-stone-600" />
                        <div>
                          <p className="font-medium text-stone-900">Cash on Delivery (COD)</p>
                          <p className="text-sm text-stone-500">Pay when your order arrives</p>
                        </div>
                      </div>
                    </label>
                  )}

                  <label
                    className={`flex items-center gap-4 p-4 border rounded-md cursor-pointer transition-colors ${
                      paymentMethod === 'card' ? 'border-amber-700 bg-amber-50' : 'border-stone-200 bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="w-4 h-4 text-amber-700"
                    />
                    <div className="flex items-center gap-3 flex-1">
                      <CreditCard size={24} className="text-stone-600" />
                      <div>
                        <p className="font-medium text-stone-900">Credit / Debit Card</p>
                        <p className="text-sm text-stone-500">Secure online payment</p>
                      </div>
                    </div>
                  </label>
                </div>

                {paymentMethod === 'card' && (
                  <div className="mt-4 space-y-4">
                    <div className="relative">
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
                      <input
                        type="text"
                        name="cardNumber"
                        placeholder="Card number"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        required={paymentMethod === 'card'}
                        className="w-full pl-12 pr-4 py-3 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 bg-white"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="expiry"
                        placeholder="MM / YY"
                        value={formData.expiry}
                        onChange={handleChange}
                        required={paymentMethod === 'card'}
                        className="w-full px-4 py-3 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 bg-white"
                      />
                      <input
                        type="text"
                        name="cvv"
                        placeholder="CVV"
                        value={formData.cvv}
                        onChange={handleChange}
                        required={paymentMethod === 'card'}
                        className="w-full px-4 py-3 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 bg-white"
                      />
                    </div>
                  </div>
                )}
              </section>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-stone-900 text-white py-4 rounded-md font-medium hover:bg-amber-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
              >
                <Lock size={18} />
                {isSubmitting ? 'Processing...' : paymentMethod === 'cod' ? `Place Order - ${formatPrice(finalTotal, settings.currencySymbol)}` : `Pay ${formatPrice(finalTotal, settings.currencySymbol)}`}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:pl-8">
            <div className="bg-stone-50 p-6 rounded-xl sticky top-24">
              <h2 className="font-serif text-xl font-bold text-stone-900 mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6">
                {items.map(item => (
                  <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex gap-4">
                    <div className="relative shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-24 object-cover rounded-md"
                      />
                      <span className="absolute -top-2 -right-2 w-5 h-5 bg-stone-600 text-white text-xs rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-stone-900">{item.product.name}</h3>
                      <p className="text-xs text-stone-500">{item.size} / {item.color}</p>
                    </div>
                    <span className="text-sm font-medium text-stone-900">
                      {formatPrice(item.product.price * item.quantity, settings.currencySymbol)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="space-y-3 text-sm border-t border-stone-200 pt-4">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(totalPrice, settings.currencySymbol)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatPrice(shipping, settings.currencySymbol)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Tax</span>
                  <span>{formatPrice(tax, settings.currencySymbol)}</span>
                </div>
                <div className="flex justify-between font-semibold text-stone-900 text-base pt-3 border-t border-stone-200">
                  <span>Total</span>
                  <span>{formatPrice(finalTotal, settings.currencySymbol)}</span>
                </div>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs text-stone-500">
                <Lock size={14} /> Secure Checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
