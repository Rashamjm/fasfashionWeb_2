import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, ShoppingBag, Heart, Truck, ShieldCheck, RotateCcw, Minus, Plus, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAdmin, usePrice } from '../context/AdminContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../lib/format';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { products, settings } = useAdmin();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const formatStorePrice = usePrice();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-stone-900 mb-4">Product Not Found</h1>
          <Link to="/shop" className="text-amber-700 hover:underline">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    addToCart(product, quantity, selectedSize, selectedColor);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const increment = () => setQuantity(q => q + 1);
  const decrement = () => setQuantity(q => Math.max(1, q - 1));

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-stone-500 mb-8">
          <Link to="/" className="hover:text-amber-700">Home</Link>
          <ChevronRight size={14} />
          <Link to="/shop" className="hover:text-amber-700">Shop</Link>
          <ChevronRight size={14} />
          <span className="text-stone-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative aspect-[3/4] rounded-xl overflow-hidden bg-stone-100"
          >
            {product.badge && (
              <span className="absolute top-4 left-4 z-10 bg-amber-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
                {product.badge}
              </span>
            )}
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-2 text-sm text-stone-500 uppercase tracking-wider mb-2">
              <span>{product.category}</span>
              <span>•</span>
              <span className="capitalize">{product.gender}</span>
              <span>•</span>
              <span className="capitalize">{product.type}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-4">{product.name}</h1>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 text-amber-500">
                <Star size={18} fill="currentColor" />
                <span className="font-medium text-stone-900">{product.rating}</span>
              </div>
              <span className="text-stone-400">|</span>
              <span className="text-stone-500">{product.reviews} reviews</span>
              <span className="text-stone-400">|</span>
              <span className="text-green-600 text-sm font-medium">In Stock</span>
            </div>

            <div className="flex items-center gap-3 mb-8">
              <span className="text-3xl font-bold text-stone-900">{formatStorePrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xl text-stone-400 line-through">{formatStorePrice(product.originalPrice)}</span>
              )}
              {product.originalPrice && (
                <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">
                  Save {formatStorePrice(product.originalPrice - product.price)}
                </span>
              )}
            </div>

            <p className="text-stone-600 leading-relaxed mb-8">{product.description}</p>

            {/* Color Selection */}
            <div className="mb-6">
              <h3 className="font-medium text-stone-900 mb-3">Color: <span className="text-stone-500 font-normal">{selectedColor || 'Select a color'}</span></h3>
              <div className="flex flex-wrap gap-2">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-md text-sm border transition-colors ${
                      selectedColor === color
                        ? 'border-amber-700 bg-amber-50 text-amber-700'
                        : 'border-stone-200 text-stone-600 hover:border-stone-400'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <h3 className="font-medium text-stone-900 mb-3">Size: <span className="text-stone-500 font-normal">{selectedSize || 'Select a size'}</span></h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-md text-sm font-medium border transition-colors ${
                      selectedSize === size
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 text-stone-600 hover:border-stone-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center border border-stone-200 rounded-md">
                <button onClick={decrement} className="p-4 hover:bg-stone-50 text-stone-600">
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button onClick={increment} className="p-4 hover:bg-stone-50 text-stone-600">
                  <Plus size={16} />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={!selectedSize || !selectedColor}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-md font-medium transition-colors ${
                  !selectedSize || !selectedColor
                    ? 'bg-stone-200 text-stone-500 cursor-not-allowed'
                    : addedToCart
                    ? 'bg-green-600 text-white'
                    : 'bg-stone-900 text-white hover:bg-amber-700'
                }`}
              >
                <ShoppingBag size={18} />
                {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
              </button>
              <button
                onClick={() => {
                  if (isInWishlist(product.id)) {
                    removeFromWishlist(product.id);
                  } else {
                    addToWishlist(product);
                  }
                }}
                className={`p-4 border rounded-md transition-colors ${
                  isInWishlist(product.id)
                    ? 'border-red-500 text-red-500 bg-red-50'
                    : 'border-stone-200 hover:border-amber-700 hover:text-amber-700'
                }`}
              >
                <Heart size={20} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
              </button>
            </div>

            {(!selectedSize || !selectedColor) && (
              <p className="text-sm text-red-600 mb-4">Please select both size and color before adding to cart.</p>
            )}

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-stone-100">
              {[
                { icon: Truck, text: `Free shipping over ${formatStorePrice(settings.freeShippingThreshold)}` },
                { icon: ShieldCheck, text: 'Secure checkout' },
                { icon: RotateCcw, text: '30-day easy returns' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-stone-600">
                  <item.icon size={20} className="text-amber-700 shrink-0" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {relatedProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
