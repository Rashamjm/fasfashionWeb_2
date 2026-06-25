import { useState } from 'react';
import { Eye, Trash2, X, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAdmin, usePrice, type Order, type OrderStatus } from '../../context/AdminContext';
import { formatDate } from '../../lib/format';

const STATUS_OPTIONS: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrders() {
  const { orders, updateOrderStatus, deleteOrder } = useAdmin();
  const formatStorePrice = usePrice();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-stone-900">Orders</h1>
        <p className="text-stone-500">Manage customer orders</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-stone-50 border-b border-stone-100">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Order ID</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Customer</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Date</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Total</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Payment</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Status</th>
                <th className="text-right px-6 py-4 text-sm font-semibold text-stone-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id} className="border-b border-stone-50 hover:bg-stone-50/50">
                  <td className="px-6 py-4 text-sm font-medium text-stone-900">{order.id}</td>
                  <td className="px-6 py-4 text-sm text-stone-600">
                    {order.customer.firstName} {order.customer.lastName}
                  </td>
                  <td className="px-6 py-4 text-sm text-stone-500">{formatDate(order.createdAt)}</td>
                  <td className="px-6 py-4 text-sm font-medium text-stone-900">{formatStorePrice(order.total)}</td>
                  <td className="px-6 py-4 text-sm text-stone-600 uppercase">{order.paymentMethod}</td>
                  <td className="px-6 py-4">
                    <select
                      value={order.status}
                      onChange={async e => {
                        try {
                          await updateOrderStatus(order.id, e.target.value as OrderStatus);
                        } catch (err) {
                          alert('Failed to update status');
                        }
                      }}
                      className={`text-xs px-2 py-1 rounded-full border-0 capitalize cursor-pointer ${
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        order.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'shipped' ? 'bg-purple-100 text-purple-700' :
                        order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }`}
                    >
                      {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-2 text-stone-600 hover:bg-stone-100 rounded-md transition-colors"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={async () => {
                          try {
                            await deleteOrder(order.id);
                          } catch (err) {
                            alert('Failed to delete order');
                          }
                        }}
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
        {orders.length === 0 && (
          <div className="text-center py-16 text-stone-500">
            <Package size={48} className="mx-auto mb-4 text-stone-300" />
            <p>No orders yet. Orders will appear here after customers checkout.</p>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white border-b border-stone-100 p-6 flex justify-between items-center">
                <h2 className="font-serif text-xl font-bold text-stone-900">Order {selectedOrder.id}</h2>
                <button onClick={() => setSelectedOrder(null)} className="p-2 hover:bg-stone-100 rounded-md">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-stone-500">Status</p>
                    <span className={`inline-block mt-1 px-2 py-1 rounded-full text-xs capitalize ${
                      selectedOrder.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      selectedOrder.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                      selectedOrder.status === 'shipped' ? 'bg-purple-100 text-purple-700' :
                      selectedOrder.status === 'delivered' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {selectedOrder.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-stone-500">Payment Method</p>
                    <p className="font-medium text-stone-900 uppercase">{selectedOrder.paymentMethod}</p>
                  </div>
                  <div>
                    <p className="text-stone-500">Date</p>
                    <p className="font-medium text-stone-900">{formatDate(selectedOrder.createdAt)}</p>
                  </div>
                  <div>
                    <p className="text-stone-500">Phone</p>
                    <p className="font-medium text-stone-900">{selectedOrder.customer.phone}</p>
                  </div>
                </div>

                <div>
                  <p className="text-stone-500 text-sm mb-2">Customer</p>
                  <p className="font-medium text-stone-900">
                    {selectedOrder.customer.firstName} {selectedOrder.customer.lastName}
                  </p>
                  <p className="text-sm text-stone-600">{selectedOrder.customer.email}</p>
                  <p className="text-sm text-stone-600 mt-1">
                    {selectedOrder.customer.address}, {selectedOrder.customer.city}, {selectedOrder.customer.postalCode}
                  </p>
                </div>

                <div>
                  <p className="text-stone-500 text-sm mb-3">Items</p>
                  <div className="space-y-2">
                    {selectedOrder.items.map((item, i) => (
                      <div key={i} className="flex justify-between items-center p-3 bg-stone-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <img src={item.product.image} alt={item.product.name} className="w-10 h-10 object-cover rounded" />
                          <div>
                            <p className="text-sm font-medium text-stone-900">{item.product.name}</p>
                            <p className="text-xs text-stone-500">{item.size} / {item.color} × {item.quantity}</p>
                          </div>
                        </div>
                        <span className="text-sm font-medium">{formatStorePrice(item.product.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-stone-100 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-stone-500">Subtotal</span>
                    <span className="font-medium">{formatStorePrice(selectedOrder.subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Shipping</span>
                    <span className="font-medium">{selectedOrder.shipping === 0 ? 'Free' : formatStorePrice(selectedOrder.shipping)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Tax</span>
                    <span className="font-medium">{formatStorePrice(selectedOrder.tax)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold pt-2 border-t border-stone-100">
                    <span>Total</span>
                    <span>{formatStorePrice(selectedOrder.total)}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
