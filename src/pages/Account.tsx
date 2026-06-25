import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Heart, ShoppingBag, User, Trash2, LogOut, Mail, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWishlist } from '../context/WishlistContext';
import { useAdmin, usePrice } from '../context/AdminContext';
import { useCart } from '../context/CartContext';

export default function Account() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');
  const { items: wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();
  const { orders } = useAdmin();
  const formatPrice = usePrice();
  const { addToCart } = useCart();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const tab = searchParams.get('tab') || 'profile';
    setActiveTab(tab);
  }, [searchParams]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo login - in real app this would use Supabase Auth
    setIsLoggedIn(true);
  };

  const handleAddToCart = (product: typeof wishlistItems[0]) => {
    if (product.sizes.length > 0 && product.colors.length > 0) {
      addToCart(product, 1, product.sizes[0], product.colors[0]);
    }
  };

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-8">My Account</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-stone-50 rounded-xl p-4 space-y-2">
              <button
                onClick={() => handleTabChange('profile')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'profile' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                <User size={18} /> Profile
              </button>
              <button
                onClick={() => handleTabChange('wishlist')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'wishlist' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                <Heart size={18} /> Wishlist ({wishlistItems.length})
              </button>
              <button
                onClick={() => handleTabChange('orders')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'orders' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                <ShoppingBag size={18} /> Orders
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            {activeTab === 'profile' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-stone-50 rounded-xl p-8">
                {!isLoggedIn ? (
                  <>
                    <h2 className="font-serif text-2xl font-bold text-stone-900 mb-6">Login to Your Account</h2>
                    <form onSubmit={handleLogin} className="max-w-md space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Email</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                          <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                            className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 bg-white"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Password</label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                          <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                            className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 bg-white"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-stone-900 text-white py-3 rounded-md font-medium hover:bg-amber-700 transition-colors"
                      >
                        Login
                      </button>
                    </form>
                    <p className="text-sm text-stone-500 mt-4">
                      Demo login — in production this connects to Supabase Auth.
                    </p>
                  </>
                ) : (
                  <div className="text-center">
                    <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <User size={32} className="text-amber-700" />
                    </div>
                    <h2 className="font-serif text-2xl font-bold text-stone-900 mb-2">Welcome Back!</h2>
                    <p className="text-stone-600 mb-6">You are logged in as {email || 'customer@example.com'}</p>
                    <button
                      onClick={() => setIsLoggedIn(false)}
                      className="inline-flex items-center gap-2 px-6 py-3 border border-stone-200 rounded-md text-stone-700 hover:bg-stone-100"
                    >
                      <LogOut size={18} /> Logout
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'wishlist' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-serif text-2xl font-bold text-stone-900">My Wishlist</h2>
                  {wishlistItems.length > 0 && (
                    <button
                      onClick={clearWishlist}
                      className="text-sm text-red-600 hover:text-red-700"
                    >
                      Clear all
                    </button>
                  )}
                </div>
                {wishlistItems.length === 0 ? (
                  <div className="bg-stone-50 rounded-xl p-12 text-center">
                    <Heart size={48} className="mx-auto mb-4 text-stone-300" />
                    <p className="text-stone-600 mb-4">Your wishlist is empty.</p>
                    <Link to="/shop" className="text-amber-700 font-medium hover:underline">Continue Shopping</Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {wishlistItems.map(item => (
                      <div key={item.id} className="bg-stone-50 rounded-xl p-4 flex gap-4">
                        <Link to={`/product/${item.id}`} className="shrink-0">
                          <img src={item.image} alt={item.name} className="w-24 h-32 object-cover rounded-lg" />
                        </Link>
                        <div className="flex-1">
                          <Link to={`/product/${item.id}`}>
                            <h3 className="font-medium text-stone-900 hover:text-amber-700">{item.name}</h3>
                          </Link>
                          <p className="text-sm text-stone-500 capitalize">{item.gender} • {item.type}</p>
                          <p className="font-semibold text-stone-900 mt-2">{formatPrice(item.price)}</p>
                          <div className="flex gap-2 mt-3">
                            <button
                              onClick={() => handleAddToCart(item)}
                              className="px-3 py-2 bg-stone-900 text-white text-sm rounded-md hover:bg-amber-700 transition-colors"
                            >
                              Add to Cart
                            </button>
                            <button
                              onClick={() => removeFromWishlist(item.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'orders' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <h2 className="font-serif text-2xl font-bold text-stone-900 mb-6">My Orders</h2>
                {orders.length === 0 ? (
                  <div className="bg-stone-50 rounded-xl p-12 text-center">
                    <ShoppingBag size={48} className="mx-auto mb-4 text-stone-300" />
                    <p className="text-stone-600 mb-4">You haven't placed any orders yet.</p>
                    <Link to="/shop" className="text-amber-700 font-medium hover:underline">Start Shopping</Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map(order => (
                      <div key={order.id} className="bg-stone-50 rounded-xl p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="font-medium text-stone-900">{order.id}</p>
                            <p className="text-sm text-stone-500">{new Date(order.createdAt).toLocaleDateString('en-LK')}</p>
                          </div>
                          <span className={`text-xs px-3 py-1 rounded-full capitalize ${
                            order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                            order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-stone-200">
                          <span className="text-stone-600 text-sm">{order.items.length} items • {order.paymentMethod.toUpperCase()}</span>
                          <span className="font-semibold text-stone-900">{formatPrice(order.total)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
