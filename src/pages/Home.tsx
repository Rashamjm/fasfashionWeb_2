import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, RotateCcw, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { testimonials, categories } from '../data/products';
import { useAdmin, usePrice } from '../context/AdminContext';

export default function Home() {
  const { products, settings } = useAdmin();
  const formatStorePrice = usePrice();
  const featuredProducts = products.slice(0, 4);
  const heroCategories = categories
    .filter(c => c.name !== 'All')
    .slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <img
            src={settings.heroImageUrl}
            alt="Elegant dresses collection"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/80 via-stone-900/50 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-block text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              New Collection 2025
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              {settings.heroTitle}
            </h1>
            <p className="text-lg sm:text-xl text-stone-200 mb-8 leading-relaxed max-w-xl">
              {settings.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-amber-700 text-white px-8 py-4 rounded-md font-medium hover:bg-amber-800 transition-colors"
              >
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-4 rounded-md font-medium hover:bg-white hover:text-stone-900 transition-colors"
              >
                Our Story
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-stone-50 py-12 border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Truck, title: 'Free Shipping', desc: `On orders over ${formatStorePrice(settings.freeShippingThreshold)}` },
              { icon: ShieldCheck, title: 'Secure Payment', desc: '100% secure checkout' },
              { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy' },
              { icon: Sparkles, title: 'Premium Quality', desc: 'Curated with care' },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="p-3 bg-white rounded-full shadow-sm">
                  <feature.icon className="text-amber-700" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900">{feature.title}</h3>
                  <p className="text-sm text-stone-500">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-4">Shop by Category</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">Explore dresses, accessories, footwear, and more for women, men, and kids.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {heroCategories.map((category, i) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to="/shop"
                  className="group relative h-48 sm:h-64 rounded-xl overflow-hidden bg-stone-100 flex items-center justify-center"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />
                  <div className="relative text-center text-white z-10">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold mb-1">{category.name}</h3>
                    <p className="text-sm text-stone-200">{category.count} items</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-2">Featured Collection</h2>
              <p className="text-stone-600">Handpicked favorites this season</p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-amber-700 font-medium hover:text-amber-800 transition-colors"
            >
              View All <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden bg-stone-900">
            <div className="absolute inset-0 opacity-30">
              <img
                src="/images/dress-3.jpg"
                alt="Promo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative z-10 px-8 py-16 sm:px-16 sm:py-24 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase">Limited Time Offer</span>
                <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">Island-Wide Sale Up To 30% Off</h2>
                <p className="text-stone-300 max-w-xl mx-auto mb-8">Refresh your wardrobe with our tropical collection. Breathable, elegant, and perfect for Sri Lankan weather.</p>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 bg-white text-stone-900 px-8 py-4 rounded-md font-medium hover:bg-amber-50 transition-colors"
                >
                  Shop the Sale <ArrowRight size={18} />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-4">What Our Customers Say</h2>
            <p className="text-stone-600">Real reviews from fashion lovers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm"
              >
                <div className="flex gap-1 text-amber-500 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg
                      key={j}
                      className={`w-4 h-4 ${j < review.rating ? 'fill-current' : 'text-stone-300'}`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-stone-600 mb-6 italic">"{review.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-amber-700 text-white flex items-center justify-center font-semibold text-sm">
                    {review.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900">{review.name}</h4>
                    <p className="text-sm text-stone-500">{review.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-4">Join the {settings.storeName} Family</h2>
          <p className="text-stone-600 mb-8">Subscribe for exclusive offers, style tips, and early access to new collections.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={e => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 border border-stone-200 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-700"
            />
            <button
              type="submit"
              className="bg-stone-900 text-white px-8 py-4 rounded-md font-medium hover:bg-amber-700 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
