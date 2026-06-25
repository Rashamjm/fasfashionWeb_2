import { Link } from 'react-router-dom';
import { Star, ShoppingBag, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '../data/products';
import { usePrice } from '../context/AdminContext';
import { useWishlist } from '../context/WishlistContext';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const formatStorePrice = usePrice();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-stone-100 mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 bg-amber-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
              {product.badge}
            </span>
          )}
          <button
            onClick={e => {
              e.preventDefault();
              toggleWishlist(product);
            }}
            className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
              inWishlist ? 'bg-red-500 text-white' : 'bg-white/80 text-stone-600 hover:bg-white'
            }`}
            aria-label="Add to wishlist"
          >
            <Heart size={16} fill={inWishlist ? 'currentColor' : 'none'} />
          </button>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          <button
            className="absolute bottom-4 left-4 right-4 bg-white text-stone-900 py-3 rounded-md font-medium text-sm opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:bg-amber-700 hover:text-white"
            onClick={e => e.preventDefault()}
          >
            <ShoppingBag size={16} /> Quick View
          </button>
        </div>
      </Link>
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <span className="uppercase tracking-wider">{product.category}</span>
          <span>•</span>
          <span className="capitalize">{product.gender}</span>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-medium text-stone-900 group-hover:text-amber-700 transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2">
          <div className="flex items-center text-amber-500">
            <Star size={14} fill="currentColor" />
            <span className="text-xs text-stone-600 ml-1">{product.rating}</span>
          </div>
          <span className="text-xs text-stone-400">({product.reviews} reviews)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-stone-900">{formatStorePrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-sm text-stone-400 line-through">{formatStorePrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
