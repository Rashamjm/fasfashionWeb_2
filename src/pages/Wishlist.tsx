import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWishlist } from '../context/WishlistContext';
import { usePrice } from '../context/AdminContext';

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlist();
  const formatStorePrice = usePrice();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="w-24 h-24 bg-stone-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart size={40} className="text-stone-400" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-stone-900 mb-4">Your Wishlist is Empty</h1>
          <p className="text-stone-600 mb-8">Save your favorite items here and come back to them anytime.</p>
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
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-8">My Wishlist</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {items.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <Link to={`/product/${product.id}`} className="block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-stone-100 mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              </Link>
              <div className="space-y-2">
                <p className="text-xs text-stone-500 uppercase tracking-wider">{product.category}</p>
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-medium text-stone-900 group-hover:text-amber-700 transition-colors">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-lg font-semibold text-stone-900">{formatStorePrice(product.price)}</p>
                <div className="flex gap-2 pt-2">
                  <Link
                    to={`/product/${product.id}`}
                    className="flex-1 flex items-center justify-center gap-2 bg-stone-900 text-white py-2 rounded-md text-sm font-medium hover:bg-amber-700 transition-colors"
                  >
                    <ShoppingBag size={14} /> View
                  </Link>
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="p-2 border border-stone-200 rounded-md text-red-600 hover:bg-red-50 transition-colors"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
