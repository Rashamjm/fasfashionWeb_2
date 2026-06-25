import { useState } from 'react';
import { Plus, Pencil, Trash2, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAdmin, usePrice } from '../../context/AdminContext';
import type { Product } from '../../data/products';

const EMPTY_PRODUCT: Omit<Product, 'id'> = {
  name: '',
  price: 0,
  category: 'Casual',
  gender: 'women',
  type: 'dress',
  image: '',
  rating: 4.5,
  reviews: 0,
  description: '',
  sizes: ['S', 'M', 'L'],
  colors: ['Black'],
  inStock: true,
};

const CATEGORIES = ['Summer', 'Evening', 'Formal', 'Casual', 'Boho', 'Office', 'Wedding', 'Vintage', 'Accessories', 'Footwear'];
const GENDERS: Product['gender'][] = ['women', 'men', 'kids', 'unisex'];
const TYPES: Product['type'][] = ['dress', 'accessory', 'footwear'];

export default function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct, resetProducts, settings } = useAdmin();
  const formatStorePrice = usePrice();
  const [search, setSearch] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<Omit<Product, 'id'>>(EMPTY_PRODUCT);
  const [saving, setSaving] = useState(false);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditProduct(null);
    setForm(EMPTY_PRODUCT);
    setIsEditing(true);
  };

  const openEdit = (product: Product) => {
    setEditProduct(product);
    setForm({ ...product });
    setIsEditing(true);
  };

  const closeModal = () => {
    setIsEditing(false);
    setEditProduct(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editProduct) {
        await updateProduct(editProduct.id, form);
      } else {
        await addProduct(form);
      }
      closeModal();
    } catch (err) {
      console.error(err);
      alert('Failed to save product. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleArrayChange = (field: 'sizes' | 'colors', value: string) => {
    setForm(prev => ({
      ...prev,
      [field]: value.split(',').map(s => s.trim()).filter(Boolean),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-stone-900">Products</h1>
          <p className="text-stone-500">Manage your dress collection</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={resetProducts}
            className="px-4 py-2 border border-stone-200 rounded-md text-stone-600 hover:bg-stone-100 transition-colors text-sm"
          >
            Reset Default
          </button>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-md hover:bg-amber-700 transition-colors"
          >
            <Plus size={18} /> Add Product
          </button>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-stone-200 rounded-lg focus:outline-none focus:border-amber-700 bg-white"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-stone-50 border-b border-stone-100">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Product</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Category</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Price</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Stock</th>
                <th className="text-right px-6 py-4 text-sm font-semibold text-stone-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => (
                <tr key={product.id} className="border-b border-stone-50 hover:bg-stone-50/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image || '/images/logo.png'}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded-md"
                      />
                      <div>
                        <p className="font-medium text-stone-900">{product.name}</p>
                        <p className="text-xs text-stone-500">{product.reviews} reviews • {product.rating} ⭐</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-stone-600">{product.category}</td>
                  <td className="px-6 py-4 text-sm font-medium text-stone-900">
                    {formatStorePrice(product.price)}
                    {product.originalPrice && (
                      <span className="text-stone-400 line-through ml-2 text-xs">
                        {formatStorePrice(product.originalPrice)}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openEdit(product)}
                        className="p-2 text-stone-600 hover:bg-stone-100 rounded-md transition-colors"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => deleteProduct(product.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredProducts.length === 0 && (
          <div className="text-center py-12 text-stone-500">No products found.</div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isEditing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white border-b border-stone-100 p-6 flex justify-between items-center">
                <h2 className="font-serif text-xl font-bold text-stone-900">
                  {editProduct ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button onClick={closeModal} className="p-2 hover:bg-stone-100 rounded-md">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-stone-700 mb-1">Product Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                      required
                      className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Price ({settings.currencySymbol})</label>
                    <input
                      type="number"
                      value={form.price}
                      onChange={e => setForm(prev => ({ ...prev, price: Number(e.target.value) }))}
                      required
                      min="0"
                      className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Original Price ({settings.currencySymbol})</label>
                    <input
                      type="number"
                      value={form.originalPrice || ''}
                      onChange={e => setForm(prev => ({ ...prev, originalPrice: e.target.value ? Number(e.target.value) : undefined }))}
                      min="0"
                      className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Category</label>
                    <select
                      value={form.category}
                      onChange={e => setForm(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
                    >
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Gender</label>
                    <select
                      value={form.gender}
                      onChange={e => setForm(prev => ({ ...prev, gender: e.target.value as Product['gender'] }))}
                      className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
                    >
                      {GENDERS.map(g => <option key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Product Type</label>
                    <select
                      value={form.type}
                      onChange={e => setForm(prev => ({ ...prev, type: e.target.value as Product['type'] }))}
                      className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
                    >
                      {TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Badge (optional)</label>
                    <input
                      type="text"
                      value={form.badge || ''}
                      onChange={e => setForm(prev => ({ ...prev, badge: e.target.value || undefined }))}
                      placeholder="Sale, New, Bestseller"
                      className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-stone-700 mb-1">Image URL</label>
                    <input
                      type="url"
                      value={form.image}
                      onChange={e => setForm(prev => ({ ...prev, image: e.target.value }))}
                      required
                      placeholder="https://example.com/image.jpg"
                      className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
                    />
                    {form.image && (
                      <img src={form.image} alt="Preview" className="mt-2 w-24 h-24 object-cover rounded-md" />
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-stone-700 mb-1">Description</label>
                    <textarea
                      value={form.description}
                      onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))}
                      required
                      rows={3}
                      className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Sizes (comma separated)</label>
                    <input
                      type="text"
                      value={form.sizes.join(', ')}
                      onChange={e => handleArrayChange('sizes', e.target.value)}
                      required
                      className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Colors (comma separated)</label>
                    <input
                      type="text"
                      value={form.colors.join(', ')}
                      onChange={e => handleArrayChange('colors', e.target.value)}
                      required
                      className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
                    />
                  </div>
                  <div className="sm:col-span-2 flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="inStock"
                      checked={form.inStock}
                      onChange={e => setForm(prev => ({ ...prev, inStock: e.target.checked }))}
                      className="w-4 h-4 text-amber-700 border-stone-300 rounded focus:ring-amber-700"
                    />
                    <label htmlFor="inStock" className="text-sm text-stone-700">In Stock</label>
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-6 py-2 border border-stone-200 rounded-md text-stone-700 hover:bg-stone-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2 bg-stone-900 text-white rounded-md hover:bg-amber-700 transition-colors disabled:opacity-70"
                  >
                    {saving ? 'Saving...' : editProduct ? 'Save Changes' : 'Add Product'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
