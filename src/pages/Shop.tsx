import { useState, useMemo } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { categories, genderFilters, typeFilters } from '../data/products';
import { useAdmin } from '../context/AdminContext';

export default function Shop() {
  const { products } = useAdmin();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedGender, setSelectedGender] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (selectedGender !== 'all') {
      filtered = filtered.filter(p => p.gender === selectedGender);
    }

    if (selectedType !== 'all') {
      filtered = filtered.filter(p => p.type === selectedType);
    }

    switch (sortBy) {
      case 'price-low':
        filtered = [...filtered].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered = [...filtered].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered = [...filtered].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return filtered;
  }, [selectedCategory, selectedGender, selectedType, sortBy, products]);

  const activeFiltersCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedGender !== 'all' ? 1 : 0) +
    (selectedType !== 'all' ? 1 : 0);

  const clearFilters = () => {
    setSelectedCategory('All');
    setSelectedGender('all');
    setSelectedType('all');
  };

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 mb-4">Shop All Fashion</h1>
          <p className="text-stone-600 max-w-2xl mx-auto">Browse dresses, accessories, and footwear for women, men, and kids.</p>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8 pb-6 border-b border-stone-100">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 border border-stone-200 rounded-md text-stone-700 hover:border-amber-700 hover:text-amber-700 transition-colors"
            >
              <SlidersHorizontal size={18} /> Filters
              {activeFiltersCount > 0 && (
                <span className="bg-amber-700 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Desktop Filters */}
            <div className="hidden lg:flex items-center gap-3 flex-wrap">
              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-stone-200 rounded-md text-sm focus:outline-none focus:border-amber-700 bg-white"
              >
                {categories.map(c => (
                  <option key={c.name} value={c.name}>{c.name} ({c.count})</option>
                ))}
              </select>

              <select
                value={selectedGender}
                onChange={e => setSelectedGender(e.target.value)}
                className="px-4 py-2 border border-stone-200 rounded-md text-sm focus:outline-none focus:border-amber-700 bg-white"
              >
                {genderFilters.map(g => (
                  <option key={g.value} value={g.value}>{g.name}</option>
                ))}
              </select>

              <select
                value={selectedType}
                onChange={e => setSelectedType(e.target.value)}
                className="px-4 py-2 border border-stone-200 rounded-md text-sm focus:outline-none focus:border-amber-700 bg-white"
              >
                {typeFilters.map(t => (
                  <option key={t.value} value={t.value}>{t.name}</option>
                ))}
              </select>

              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-amber-700 hover:underline"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-stone-500">{filteredProducts.length} products</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="px-4 py-2 border border-stone-200 rounded-md text-sm focus:outline-none focus:border-amber-700 bg-white"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Active Filters Display */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {selectedCategory !== 'All' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-stone-100 text-stone-700 text-sm rounded-full">
                {selectedCategory}
                <button onClick={() => setSelectedCategory('All')} className="hover:text-amber-700"><X size={14} /></button>
              </span>
            )}
            {selectedGender !== 'all' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-stone-100 text-stone-700 text-sm rounded-full capitalize">
                {selectedGender}
                <button onClick={() => setSelectedGender('all')} className="hover:text-amber-700"><X size={14} /></button>
              </span>
            )}
            {selectedType !== 'all' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-stone-100 text-stone-700 text-sm rounded-full capitalize">
                {selectedType}
                <button onClick={() => setSelectedType('all')} className="hover:text-amber-700"><X size={14} /></button>
              </span>
            )}
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          >
            <AnimatePresence>
              {filteredProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <p className="text-stone-500 text-lg">No products found matching your filters.</p>
            <button
              onClick={clearFilters}
              className="mt-4 text-amber-700 font-medium hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Mobile Filters */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setMobileFiltersOpen(false)} />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween' }}
              className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white p-6 overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-serif text-2xl font-bold">Filters</h2>
                <button onClick={() => setMobileFiltersOpen(false)}>
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-stone-900 mb-3">Category</h3>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <button
                        key={category.name}
                        onClick={() => setSelectedCategory(category.name)}
                        className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                          selectedCategory === category.name
                            ? 'bg-stone-900 text-white'
                            : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
                        }`}
                      >
                        {category.name} ({category.count})
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-stone-900 mb-3">Gender</h3>
                  <div className="space-y-2">
                    {genderFilters.map(g => (
                      <button
                        key={g.value}
                        onClick={() => setSelectedGender(g.value)}
                        className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                          selectedGender === g.value
                            ? 'bg-stone-900 text-white'
                            : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
                        }`}
                      >
                        {g.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-stone-900 mb-3">Product Type</h3>
                  <div className="space-y-2">
                    {typeFilters.map(t => (
                      <button
                        key={t.value}
                        onClick={() => setSelectedType(t.value)}
                        className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                          selectedType === t.value
                            ? 'bg-stone-900 text-white'
                            : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
                        }`}
                      >
                        {t.name}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    clearFilters();
                    setMobileFiltersOpen(false);
                  }}
                  className="w-full py-3 border border-stone-200 rounded-lg text-stone-700 font-medium hover:bg-stone-50"
                >
                  Clear All Filters
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
