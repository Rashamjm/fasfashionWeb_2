import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAdmin, usePrice } from '../context/AdminContext';
import { formatPrice } from '../lib/format';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();
  const { settings } = useAdmin();
  const formatStorePrice = usePrice();
  const navigate = useNavigate();
  const shipping = totalPrice > settings.freeShippingThreshold ? 0 : settings.shippingCost;
  const tax = totalPrice * settings.taxRate;
  const finalTotal = totalPrice + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="w-24 h-24 bg-stone-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag size={40} className="text-stone-400" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-stone-900 mb-4">Your Cart is Empty</h1>
          <p className="text-stone-600 mb-8">Looks like you haven't added any dresses to your cart yet.</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-stone-900 text-white px-8 py-4 rounded-md font-medium hover:bg-amber-700 transition-colors"
          >
            Start Shopping <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item, index) => (
              <motion.div
                key={`${item.product.id}-${item.size}-${item.color}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col sm:flex-row gap-6 p-6 bg-stone-50 rounded-xl"
              >
                <Link to={`/product/${item.product.id}`} className="shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full sm:w-32 h-40 sm:h-40 object-cover rounded-lg"
                  />
                </Link>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <Link to={`/product/${item.product.id}`}>
                        <h3 className="font-medium text-stone-900 hover:text-amber-700 transition-colors">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-stone-500 mt-1">
                        Size: {item.size} | Color: {item.color}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                      className="text-stone-400 hover:text-red-600 transition-colors p-1"
                      aria-label="Remove item"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-4">
                    <div className="flex items-center border border-stone-200 rounded-md bg-white">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                        className="p-2 hover:bg-stone-50 text-stone-600"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                        className="p-2 hover:bg-stone-50 text-stone-600"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="text-lg font-semibold text-stone-900">
                      {formatStorePrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="flex justify-between items-center pt-4">
              <Link to="/shop" className="text-amber-700 font-medium hover:underline flex items-center gap-2">
                <ArrowRight size={16} className="rotate-180" /> Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-stone-50 p-6 rounded-xl sticky top-24">
              <h2 className="font-serif text-xl font-bold text-stone-900 mb-6">Order Summary</h2>
              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span>{formatStorePrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatStorePrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Estimated Tax</span>
                  <span>{formatStorePrice(tax)}</span>
                </div>
                {shipping > 0 && (
                  <div className="flex items-start gap-2 text-amber-700 bg-amber-50 p-3 rounded-md">
                    <AlertCircle size={16} className="mt-0.5 shrink-0" />
                    <span className="text-xs">Add {formatStorePrice(settings.freeShippingThreshold - totalPrice)} more for free shipping!</span>
                  </div>
                )}
                <div className="border-t border-stone-200 pt-3 flex justify-between font-semibold text-stone-900 text-base">
                  <span>Total</span>
                  <span>{formatStorePrice(finalTotal)}</span>
                </div>
              </div>
              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-stone-900 text-white py-4 rounded-md font-medium hover:bg-amber-700 transition-colors flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight size={18} />
              </button>
              <div className="mt-4 text-center text-xs text-stone-500">
                Free returns within 30 days
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
