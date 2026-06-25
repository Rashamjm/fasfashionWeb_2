import { Link } from 'react-router-dom';
import { ShoppingBag, Package, TrendingUp, Clock, ArrowRight, Download, Upload } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAdmin, usePrice } from '../../context/AdminContext';
import { formatDate } from '../../lib/format';
import { useState, useRef } from 'react';

export default function AdminDashboard() {
  const { stats, orders, products, exportData, importData } = useAdmin();
  const formatPrice = usePrice();
  const [importMessage, setImportMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const recentOrders = orders.slice(0, 5);

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = event => {
      const success = importData(event.target?.result as string);
      setImportMessage(success ? 'Data imported successfully!' : 'Invalid backup file.');
      setTimeout(() => setImportMessage(''), 3000);
    };
    reader.readAsText(file);
  };

  const statCards = [
    { name: 'Total Orders', value: stats.totalOrders, icon: ShoppingBag, color: 'bg-blue-100 text-blue-700' },
    { name: 'Total Revenue', value: formatPrice(stats.totalRevenue), icon: TrendingUp, color: 'bg-green-100 text-green-700' },
    { name: 'Products', value: stats.totalProducts, icon: Package, color: 'bg-amber-100 text-amber-700' },
    { name: 'Pending Orders', value: stats.pendingOrders, icon: Clock, color: 'bg-red-100 text-red-700' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-stone-900">Dashboard</h1>
          <p className="text-stone-500">Overview of your fasfashion store</p>
        </div>
        <div className="flex gap-3">
          <input
            type="file"
            ref={fileInputRef}
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2 border border-stone-200 rounded-md text-stone-700 hover:bg-stone-100 transition-colors"
          >
            <Upload size={18} /> Import
          </button>
          <button
            onClick={exportData}
            className="flex items-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-md hover:bg-amber-700 transition-colors"
          >
            <Download size={18} /> Backup Data
          </button>
        </div>
      </div>

      {importMessage && (
        <div className={`p-3 rounded-md ${importMessage.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {importMessage}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-xl shadow-sm"
          >
            <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center mb-4`}>
              <stat.icon size={24} />
            </div>
            <p className="text-stone-500 text-sm">{stat.name}</p>
            <p className="text-2xl font-bold text-stone-900">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-semibold text-stone-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              to="/admin/products"
              className="flex items-center justify-between p-4 bg-stone-50 rounded-lg hover:bg-stone-100 transition-colors"
            >
              <span className="font-medium text-stone-700">Manage Products</span>
              <ArrowRight size={18} className="text-stone-400" />
            </Link>
            <Link
              to="/admin/orders"
              className="flex items-center justify-between p-4 bg-stone-50 rounded-lg hover:bg-stone-100 transition-colors"
            >
              <span className="font-medium text-stone-700">View Orders</span>
              <ArrowRight size={18} className="text-stone-400" />
            </Link>
            <Link
              to="/admin/settings"
              className="flex items-center justify-between p-4 bg-stone-50 rounded-lg hover:bg-stone-100 transition-colors"
            >
              <span className="font-medium text-stone-700">Store Settings</span>
              <ArrowRight size={18} className="text-stone-400" />
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-semibold text-stone-900 mb-4">Recent Orders</h2>
          {recentOrders.length === 0 ? (
            <p className="text-stone-500 text-sm">No orders yet.</p>
          ) : (
            <div className="space-y-3">
              {recentOrders.map(order => (
                <div key={order.id} className="flex justify-between items-center p-3 bg-stone-50 rounded-lg">
                  <div>
                    <p className="font-medium text-stone-900 text-sm">{order.id}</p>
                    <p className="text-xs text-stone-500">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-stone-900 text-sm">{formatPrice(order.total)}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                      order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
