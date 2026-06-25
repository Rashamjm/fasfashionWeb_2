import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingBag, Mail, Settings, LogOut, Store, ChevronRight } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function AdminLayout() {
  const { logout, settings } = useAdmin();
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Products', path: '/admin/products', icon: Package },
    { name: 'Orders', path: '/admin/orders', icon: ShoppingBag },
    { name: 'Messages', path: '/admin/messages', icon: Mail },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-stone-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-stone-900 text-white flex flex-col fixed h-full">
        <div className="p-6 border-b border-stone-800">
          <Link to="/" className="flex items-center gap-2">
            <img src={settings.logoUrl} alt={settings.storeName} className="h-10 w-auto brightness-0 invert" />
            <span className="font-serif text-xl font-bold">{settings.storeName}</span>
          </Link>
          <p className="text-stone-400 text-xs mt-2">Admin Panel</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive ? 'bg-amber-700 text-white' : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                <item.icon size={18} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-stone-800 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 text-stone-300 hover:bg-stone-800 hover:text-white rounded-lg transition-colors"
          >
            <Store size={18} /> View Store
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-stone-300 hover:bg-stone-800 hover:text-white rounded-lg transition-colors text-left"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <Outlet />
      </main>
    </div>
  );
}
