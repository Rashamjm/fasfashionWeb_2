import { useState, useEffect } from 'react';
import { Save, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAdmin } from '../../context/AdminContext';

export default function AdminSettings() {
  const { settings, updateSettings, resetSettings } = useAdmin();
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);

  // Sync form with settings when settings change (e.g. after reset or Supabase load)
  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSettings(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      alert('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-stone-900">Settings</h1>
          <p className="text-stone-500">Customize your store design and business details</p>
        </div>
        <button
          onClick={async () => {
            setResetting(true);
            try {
              await resetSettings();
            } catch (err) {
              alert('Failed to reset settings');
            } finally {
              setResetting(false);
            }
          }}
          disabled={resetting}
          className="flex items-center gap-2 px-4 py-2 border border-stone-200 rounded-md text-stone-600 hover:bg-stone-100 transition-colors disabled:opacity-70"
        >
          <RotateCcw size={18} /> {resetting ? 'Resetting...' : 'Reset Default'}
        </button>
      </div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-sm p-8 space-y-8"
      >
        {saved && (
          <div className="p-3 bg-green-100 text-green-700 rounded-md text-sm">
            Settings saved successfully!
          </div>
        )}

        <section>
          <h2 className="font-semibold text-stone-900 mb-4 text-lg">Store Identity</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Store Name</label>
              <input
                type="text"
                name="storeName"
                value={form.storeName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Currency Symbol</label>
              <input
                type="text"
                name="currencySymbol"
                value={form.currencySymbol}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-stone-700 mb-2">Logo URL</label>
              <input
                type="url"
                name="logoUrl"
                value={form.logoUrl}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
              />
              {form.logoUrl && (
                <img src={form.logoUrl} alt="Logo preview" className="mt-2 h-12 w-auto" />
              )}
            </div>
          </div>
        </section>

        <section className="border-t border-stone-100 pt-8">
          <h2 className="font-semibold text-stone-900 mb-4 text-lg">Homepage Hero</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Hero Title</label>
              <input
                type="text"
                name="heroTitle"
                value={form.heroTitle}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Hero Image URL</label>
              <input
                type="url"
                name="heroImageUrl"
                value={form.heroImageUrl}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-stone-700 mb-2">Hero Subtitle</label>
              <textarea
                name="heroSubtitle"
                value={form.heroSubtitle}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700 resize-none"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-stone-100 pt-8">
          <h2 className="font-semibold text-stone-900 mb-4 text-lg">Pricing & Shipping</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Free Shipping Threshold</label>
              <input
                type="number"
                name="freeShippingThreshold"
                value={form.freeShippingThreshold}
                onChange={handleChange}
                min="0"
                className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Shipping Cost</label>
              <input
                type="number"
                name="shippingCost"
                value={form.shippingCost}
                onChange={handleChange}
                min="0"
                className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Tax Rate (decimal)</label>
              <input
                type="number"
                name="taxRate"
                value={form.taxRate}
                onChange={handleChange}
                min="0"
                max="1"
                step="0.01"
                className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
              />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <input
              type="checkbox"
              id="enableCod"
              checked={form.enableCod}
              onChange={e => setForm(prev => ({ ...prev, enableCod: e.target.checked }))}
              className="w-4 h-4 text-amber-700 border-stone-300 rounded focus:ring-amber-700"
            />
            <label htmlFor="enableCod" className="text-sm text-stone-700">Enable Cash on Delivery (COD)</label>
          </div>
        </section>

        <section className="border-t border-stone-100 pt-8">
          <h2 className="font-semibold text-stone-900 mb-4 text-lg">Contact Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Phone</label>
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">WhatsApp Number</label>
              <input
                type="text"
                name="whatsappNumber"
                value={form.whatsappNumber}
                onChange={handleChange}
                placeholder="+94123456789"
                className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
              />
              <p className="text-xs text-stone-500 mt-1">Format: +94 followed by number, no spaces</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-stone-700 mb-2">Address</label>
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
              />
            </div>
          </div>
        </section>

        <div className="flex justify-end pt-4 border-t border-stone-100">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-8 py-3 bg-stone-900 text-white rounded-md hover:bg-amber-700 transition-colors disabled:opacity-70"
          >
            <Save size={18} /> {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </motion.form>
    </div>
  );
}
