import { useEffect, useState } from 'react';
import { Mail, Trash2, Eye, EyeOff, RefreshCw, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAdmin, type ContactMessage } from '../../context/AdminContext';
import { formatDate } from '../../lib/format';

export default function AdminContactMessages() {
  const { contactMessages, loadContactMessages, markContactMessageRead, deleteContactMessage } = useAdmin();
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        await loadContactMessages();
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [loadContactMessages]);

  const unreadCount = contactMessages.filter(m => !m.isRead).length;

  const handleView = async (msg: ContactMessage) => {
    setSelectedMessage(msg);
    if (!msg.isRead) {
      await markContactMessageRead(msg.id, true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-stone-900">Contact Messages</h1>
          <p className="text-stone-500">
            {unreadCount} unread • {contactMessages.length} total
          </p>
        </div>
        <button
          onClick={() => loadContactMessages()}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 border border-stone-200 rounded-md text-stone-600 hover:bg-stone-100 transition-colors disabled:opacity-70"
        >
          <RefreshCw size={18} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-stone-50 border-b border-stone-100">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Status</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">From</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Subject</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Date</th>
                <th className="text-right px-6 py-4 text-sm font-semibold text-stone-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {contactMessages.map(msg => (
                <tr key={msg.id} className={`border-b border-stone-50 hover:bg-stone-50/50 ${!msg.isRead ? 'bg-amber-50/30' : ''}`}>
                  <td className="px-6 py-4">
                    {!msg.isRead ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700">
                        <Mail size={14} /> Unread
                      </span>
                    ) : (
                      <span className="text-xs text-stone-400">Read</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-stone-900">{msg.name}</p>
                    <p className="text-xs text-stone-500">{msg.email}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-stone-700 capitalize">{msg.subject}</td>
                  <td className="px-6 py-4 text-sm text-stone-500">{formatDate(msg.createdAt)}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleView(msg)}
                        className="p-2 text-stone-600 hover:bg-stone-100 rounded-md transition-colors"
                        title="View message"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => markContactMessageRead(msg.id, !msg.isRead)}
                        className="p-2 text-stone-600 hover:bg-stone-100 rounded-md transition-colors"
                        title={msg.isRead ? 'Mark unread' : 'Mark read'}
                      >
                        {msg.isRead ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                      <button
                        onClick={() => deleteContactMessage(msg.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                        title="Delete"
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
        {contactMessages.length === 0 && (
          <div className="text-center py-16 text-stone-500">
            <Mail size={48} className="mx-auto mb-4 text-stone-300" />
            <p>No contact messages yet.</p>
          </div>
        )}
      </div>

      {/* Message Detail Modal */}
      <AnimatePresence>
        {selectedMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white border-b border-stone-100 p-6 flex justify-between items-center">
                <h2 className="font-serif text-xl font-bold text-stone-900">Message Details</h2>
                <button onClick={() => setSelectedMessage(null)} className="p-2 hover:bg-stone-100 rounded-md">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-stone-500">From</p>
                    <p className="font-medium text-stone-900">{selectedMessage.name}</p>
                    <p className="text-stone-600">{selectedMessage.email}</p>
                  </div>
                  <div>
                    <p className="text-stone-500">Date</p>
                    <p className="font-medium text-stone-900">{formatDate(selectedMessage.createdAt)}</p>
                  </div>
                </div>
                <div>
                  <p className="text-stone-500 text-sm mb-1">Subject</p>
                  <p className="font-medium text-stone-900 capitalize">{selectedMessage.subject}</p>
                </div>
                <div className="bg-stone-50 p-4 rounded-lg">
                  <p className="text-stone-500 text-sm mb-2">Message</p>
                  <p className="text-stone-700 leading-relaxed whitespace-pre-wrap">{selectedMessage.message}</p>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    onClick={() => {
                      markContactMessageRead(selectedMessage.id, !selectedMessage.isRead);
                      setSelectedMessage(null);
                    }}
                    className="px-4 py-2 border border-stone-200 rounded-md text-stone-700 hover:bg-stone-100 transition-colors"
                  >
                    {selectedMessage.isRead ? 'Mark Unread' : 'Mark Read'}
                  </button>
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                    className="px-4 py-2 bg-stone-900 text-white rounded-md hover:bg-amber-700 transition-colors"
                  >
                    Reply via Email
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
