import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { products as defaultProducts, type Product } from '../data/products';
import { supabase, isSupabaseConfigured, getProducts } from '../lib/supabase';
import { formatPrice } from '../lib/format';

export interface OrderItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentMethod = 'card' | 'cod';

export interface Order {
  id: string;
  customer: {
    email: string;
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    postalCode: string;
    phone: string;
  };
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  createdAt: string;
  notes?: string;
}

export interface SiteSettings {
  storeName: string;
  logoUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImageUrl: string;
  currencySymbol: string;
  freeShippingThreshold: number;
  shippingCost: number;
  taxRate: number;
  enableCod: boolean;
  whatsappNumber: string;
  phone: string;
  email: string;
  address: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

const DEFAULT_SETTINGS: SiteSettings = {
  storeName: 'fasfashion',
  logoUrl: '/images/logo.png',
  heroTitle: 'Sri Lankan Elegance',
  heroSubtitle: 'Discover curated dresses for every island occasion. From Colombo office wear to Kandyan weddings, find your perfect look with island-wide delivery.',
  heroImageUrl: '/images/hero-dress.jpg',
  currencySymbol: 'රු.',
  freeShippingThreshold: 10000,
  shippingCost: 450,
  taxRate: 0.08,
  enableCod: true,
  whatsappNumber: '+94112345678',
  phone: '+94 11 234 5678',
  email: 'hello@fasfashion.com',
  address: '45 Galle Road, Colombo 03, Sri Lanka',
};

const ADMIN_PASSWORD = 'admin123';

interface AdminContextType {
  // Auth
  isAuthenticated: boolean;
  isSupabaseMode: boolean;
  user: { email: string; isAdmin: boolean; isSupabaseAdmin: boolean } | null;
  login: (password: string) => Promise<boolean>;
  loginWithEmail: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  // Data
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  updateProduct: (id: number, product: Partial<Product>) => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;
  resetProducts: () => void;
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => Promise<void>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  deleteOrder: (orderId: string) => Promise<void>;
  settings: SiteSettings;
  updateSettings: (settings: Partial<SiteSettings>) => Promise<void>;
  resetSettings: () => Promise<void>;
  exportData: () => void;
  importData: (json: string) => boolean;
  saveContactMessage: (message: { name: string; email: string; subject: string; message: string }) => Promise<void>;
  contactMessages: ContactMessage[];
  loadContactMessages: () => Promise<void>;
  markContactMessageRead: (id: string, isRead: boolean) => Promise<void>;
  deleteContactMessage: (id: string) => Promise<void>;
  stats: {
    totalOrders: number;
    totalRevenue: number;
    totalProducts: number;
    pendingOrders: number;
  };
  loading: boolean;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

// LocalStorage helpers
function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : fallback;
}

function saveToStorage(key: string, value: unknown) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(value));
  }
}

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return loadFromStorage('fasfashion-admin-auth', false);
  });
  const [user, setUser] = useState<{ email: string; isAdmin: boolean; isSupabaseAdmin: boolean } | null>(null);
  const [loading, setLoading] = useState(true);

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = loadFromStorage<Product[]>('fasfashion-products', defaultProducts);
    return saved.map(p => ({
      ...p,
      gender: p.gender || 'women',
      type: p.type || 'dress',
    }));
  });
  const [orders, setOrders] = useState<Order[]>(() => loadFromStorage('fasfashion-orders', []));
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() => loadFromStorage('fasfashion-contact-messages', []));
  const [settings, setSettings] = useState<SiteSettings>(() =>
    ({ ...DEFAULT_SETTINGS, ...loadFromStorage<Partial<SiteSettings>>('fasfashion-settings', {}) })
  );

  // Check Supabase auth status on mount and load data
  useEffect(() => {
    async function init() {
      if (!isSupabaseConfigured || !supabase) {
        setLoading(false);
        return;
      }

      try {
        // Check current session
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('is_admin, email')
            .eq('id', session.user.id)
            .single();

          if (profile?.is_admin) {
            setUser({ email: profile.email, isAdmin: true, isSupabaseAdmin: true });
            setIsAuthenticated(true);
          }
        }

        // Load products from Supabase
        const dbProducts = await getProducts();
        setProducts(dbProducts);
        saveToStorage('fasfashion-products', dbProducts);

        // Load orders from Supabase
        const { data: dbOrders, error: ordersError } = await supabase
          .from('orders')
          .select('*')
          .order('created_at', { ascending: false });
        if (!ordersError && dbOrders) {
          const mappedOrders = dbOrders.map(rowToOrder);
          setOrders(mappedOrders);
          saveToStorage('fasfashion-orders', mappedOrders);
        }

        // Load contact messages from Supabase
        const { data: dbMessages, error: messagesError } = await supabase
          .from('contact_messages')
          .select('*')
          .order('created_at', { ascending: false });
        if (!messagesError && dbMessages) {
          const mappedMessages = dbMessages.map(rowToContactMessage);
          setContactMessages(mappedMessages);
          saveToStorage('fasfashion-contact-messages', mappedMessages);
        }

        // Load settings from Supabase
        const { data: dbSettings, error: settingsError } = await supabase
          .from('site_settings')
          .select('*')
          .eq('id', 1)
          .single();
        if (!settingsError && dbSettings) {
          const mappedSettings = rowToSettings(dbSettings);
          setSettings(mappedSettings);
          saveToStorage('fasfashion-settings', mappedSettings);
        }
      } catch (err) {
        console.error('Supabase init error:', err);
      } finally {
        setLoading(false);
      }
    }

    init();
  }, []);

  // Listen to auth changes
  useEffect(() => {
    const client = supabase;
    if (!client) return;
    const { data: { subscription } } = client.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const { data: profile } = await client
          .from('profiles')
          .select('is_admin, email')
          .eq('id', session.user.id)
          .single();
        if (profile?.is_admin) {
          setUser({ email: profile.email, isAdmin: true, isSupabaseAdmin: true });
          setIsAuthenticated(true);
          saveToStorage('fasfashion-admin-auth', true);
        }
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        setIsAuthenticated(false);
        saveToStorage('fasfashion-admin-auth', false);
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  // Persist local state to localStorage as fallback
  useEffect(() => { saveToStorage('fasfashion-products', products); }, [products]);
  useEffect(() => { saveToStorage('fasfashion-orders', orders); }, [orders]);
  useEffect(() => { saveToStorage('fasfashion-contact-messages', contactMessages); }, [contactMessages]);
  useEffect(() => { saveToStorage('fasfashion-settings', settings); }, [settings]);
  useEffect(() => { saveToStorage('fasfashion-admin-auth', isAuthenticated); }, [isAuthenticated]);

  // Auth methods
  const login = async (password: string): Promise<boolean> => {
    if (!isSupabaseConfigured) {
      if (password === ADMIN_PASSWORD) {
        setIsAuthenticated(true);
        setUser({ email: 'admin@local', isAdmin: true, isSupabaseAdmin: false });
        saveToStorage('fasfashion-admin-auth', true);
        return true;
      }
      return false;
    }
    return false; // In Supabase mode, use email login
  };

  const loginWithEmail = async (email: string, password: string) => {
    if (!supabase) return { success: false, error: 'Supabase not configured' };
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { success: false, error: error.message };

    const { data: profile } = await supabase
      .from('profiles')
      .select('is_admin')
      .eq('id', data.user.id)
      .single();

    if (!profile?.is_admin) {
      await supabase.auth.signOut();
      return { success: false, error: 'This account is not an admin.' };
    }

    return { success: true };
  };

  const signUp = async (email: string, password: string) => {
    if (!supabase) return { success: false, error: 'Supabase not configured' };
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) return { success: false, error: error.message };
    return { success: true, error: 'Check your email to confirm your account. Then ask the owner to make you admin.' };
  };

  const logout = async () => {
    if (supabase) await supabase.auth.signOut();
    setIsAuthenticated(false);
    setUser(null);
    saveToStorage('fasfashion-admin-auth', false);
  };

  // Product methods
  const addProduct = async (product: Omit<Product, 'id'>) => {
    if (supabase && user?.isSupabaseAdmin) {
      const { data, error } = await supabase
        .from('products')
        .insert({
          name: product.name,
          price: product.price,
          original_price: product.originalPrice,
          category: product.category,
          gender: product.gender,
          type: product.type,
          image_url: product.image,
          rating: product.rating,
          reviews: product.reviews,
          description: product.description,
          sizes: product.sizes,
          colors: product.colors,
          in_stock: product.inStock,
          badge: product.badge,
        })
        .select()
        .single();
      if (error) throw error;
      if (data) {
        setProducts(prev => [...prev, rowToProduct(data)]);
        return;
      }
    }
    const newId = Math.max(...products.map(p => p.id), 0) + 1;
    setProducts(prev => [...prev, { ...product, id: newId }]);
  };

  const updateProduct = async (id: number, updates: Partial<Product>) => {
    if (supabase && user?.isSupabaseAdmin) {
      const dbUpdates: any = {};
      if (updates.name !== undefined) dbUpdates.name = updates.name;
      if (updates.price !== undefined) dbUpdates.price = updates.price;
      if (updates.originalPrice !== undefined) dbUpdates.original_price = updates.originalPrice;
      if (updates.category !== undefined) dbUpdates.category = updates.category;
      if (updates.gender !== undefined) dbUpdates.gender = updates.gender;
      if (updates.type !== undefined) dbUpdates.type = updates.type;
      if (updates.image !== undefined) dbUpdates.image_url = updates.image;
      if (updates.rating !== undefined) dbUpdates.rating = updates.rating;
      if (updates.reviews !== undefined) dbUpdates.reviews = updates.reviews;
      if (updates.description !== undefined) dbUpdates.description = updates.description;
      if (updates.sizes !== undefined) dbUpdates.sizes = updates.sizes;
      if (updates.colors !== undefined) dbUpdates.colors = updates.colors;
      if (updates.inStock !== undefined) dbUpdates.in_stock = updates.inStock;
      if (updates.badge !== undefined) dbUpdates.badge = updates.badge;

      const { data, error } = await supabase.from('products').update(dbUpdates).eq('id', id).select().single();
      if (error) throw error;
      if (data) {
        setProducts(prev => prev.map(p => (p.id === id ? rowToProduct(data) : p)));
        return;
      }
    }
    setProducts(prev => prev.map(p => (p.id === id ? { ...p, ...updates } : p)));
  };

  const deleteProduct = async (id: number) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    if (supabase && user?.isSupabaseAdmin) {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;
    }
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const resetProducts = () => {
    if (confirm('Are you sure you want to reset all products to default?')) {
      setProducts(defaultProducts);
    }
  };

  // Order methods
  const addOrder = async (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => {
    const newOrder: Order = {
      ...order,
      id: `ORD-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };

    if (supabase) {
      const { data, error } = await supabase.from('orders').insert({
        customer_email: order.customer.email,
        customer_first_name: order.customer.firstName,
        customer_last_name: order.customer.lastName,
        customer_address: order.customer.address,
        customer_city: order.customer.city,
        customer_postal_code: order.customer.postalCode,
        customer_phone: order.customer.phone,
        items: order.items,
        subtotal: order.subtotal,
        shipping: order.shipping,
        tax: order.tax,
        total: order.total,
        payment_method: order.paymentMethod,
      }).select().single();
      if (error) throw error;
      if (data) {
        const mapped = rowToOrder(data);
        setOrders(prev => [mapped, ...prev]);
        return;
      }
    }
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    if (supabase && user?.isSupabaseAdmin) {
      const { error } = await supabase.from('orders').update({ status }).eq('id', orderId);
      if (error) throw error;
    }
    setOrders(prev => prev.map(o => (o.id === orderId ? { ...o, status } : o)));
  };

  const deleteOrder = async (orderId: string) => {
    if (!confirm('Are you sure you want to delete this order?')) return;
    if (supabase && user?.isSupabaseAdmin) {
      const { error } = await supabase.from('orders').delete().eq('id', orderId);
      if (error) throw error;
    }
    setOrders(prev => prev.filter(o => o.id !== orderId));
  };

  const saveContactMessage = async (msg: { name: string; email: string; subject: string; message: string }) => {
    if (supabase) {
      const { error } = await supabase.from('contact_messages').insert({
        name: msg.name,
        email: msg.email,
        subject: msg.subject,
        message: msg.message,
      });
      if (error) throw error;
    }
    // Also save to localStorage as backup
    const newMessage: ContactMessage = {
      id: `MSG-${Date.now()}`,
      ...msg,
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    setContactMessages(prev => [newMessage, ...prev]);
  };

  const loadContactMessages = async () => {
    if (supabase && user?.isSupabaseAdmin) {
      const { data, error } = await supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      if (data) {
        const mapped = data.map(rowToContactMessage);
        setContactMessages(mapped);
        saveToStorage('fasfashion-contact-messages', mapped);
      }
    }
  };

  const markContactMessageRead = async (id: string, isRead: boolean) => {
    if (supabase && user?.isSupabaseAdmin) {
      const { error } = await supabase.from('contact_messages').update({ is_read: isRead }).eq('id', id);
      if (error) throw error;
    }
    setContactMessages(prev => prev.map(m => (m.id === id ? { ...m, isRead } : m)));
  };

  const deleteContactMessage = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    if (supabase && user?.isSupabaseAdmin) {
      const { error } = await supabase.from('contact_messages').delete().eq('id', id);
      if (error) throw error;
    }
    setContactMessages(prev => prev.filter(m => m.id !== id));
  };

  // Settings methods
  const updateSettings = async (updates: Partial<SiteSettings>) => {
    if (supabase && user?.isSupabaseAdmin) {
      const dbUpdates: any = { id: 1 };
      if (updates.storeName !== undefined) dbUpdates.store_name = updates.storeName;
      if (updates.logoUrl !== undefined) dbUpdates.logo_url = updates.logoUrl;
      if (updates.heroTitle !== undefined) dbUpdates.hero_title = updates.heroTitle;
      if (updates.heroSubtitle !== undefined) dbUpdates.hero_subtitle = updates.heroSubtitle;
      if (updates.heroImageUrl !== undefined) dbUpdates.hero_image_url = updates.heroImageUrl;
      if (updates.currencySymbol !== undefined) dbUpdates.currency_symbol = updates.currencySymbol;
      if (updates.freeShippingThreshold !== undefined) dbUpdates.free_shipping_threshold = updates.freeShippingThreshold;
      if (updates.shippingCost !== undefined) dbUpdates.shipping_cost = updates.shippingCost;
      if (updates.taxRate !== undefined) dbUpdates.tax_rate = updates.taxRate;
      if (updates.enableCod !== undefined) dbUpdates.enable_cod = updates.enableCod;
      if (updates.whatsappNumber !== undefined) dbUpdates.whatsapp_number = updates.whatsappNumber;
      if (updates.phone !== undefined) dbUpdates.phone = updates.phone;
      if (updates.email !== undefined) dbUpdates.email = updates.email;
      if (updates.address !== undefined) dbUpdates.address = updates.address;
      dbUpdates.updated_at = new Date().toISOString();

      const { error } = await supabase.from('site_settings').upsert(dbUpdates, { onConflict: 'id' });
      if (error) {
        console.error('Supabase settings update error:', error);
        throw new Error(`Failed to save settings: ${error.message}`);
      }
    }
    setSettings(prev => ({ ...prev, ...updates }));
  };

  const resetSettings = async () => {
    if (!confirm('Are you sure you want to reset settings to default?')) return;

    if (supabase && user?.isAdmin) {
      const { error } = await supabase
        .from('site_settings')
        .update({
          store_name: DEFAULT_SETTINGS.storeName,
          logo_url: DEFAULT_SETTINGS.logoUrl,
          hero_title: DEFAULT_SETTINGS.heroTitle,
          hero_subtitle: DEFAULT_SETTINGS.heroSubtitle,
          hero_image_url: DEFAULT_SETTINGS.heroImageUrl,
          currency_symbol: DEFAULT_SETTINGS.currencySymbol,
          free_shipping_threshold: DEFAULT_SETTINGS.freeShippingThreshold,
          shipping_cost: DEFAULT_SETTINGS.shippingCost,
          tax_rate: DEFAULT_SETTINGS.taxRate,
          enable_cod: DEFAULT_SETTINGS.enableCod,
          phone: DEFAULT_SETTINGS.phone,
          email: DEFAULT_SETTINGS.email,
          address: DEFAULT_SETTINGS.address,
          updated_at: new Date().toISOString(),
        })
        .eq('id', 1);
      if (error) {
        console.error('Supabase reset settings error:', error);
        throw new Error(`Failed to reset settings: ${error.message}`);
      }
    }
    setSettings(DEFAULT_SETTINGS);
  };

  const exportData = () => {
    const data = { products, orders, settings, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fasfashion-backup-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const importData = (json: string) => {
    try {
      const data = JSON.parse(json);
      if (data.products) setProducts(data.products);
      if (data.orders) setOrders(data.orders);
      if (data.settings) setSettings({ ...DEFAULT_SETTINGS, ...data.settings });
      return true;
    } catch {
      return false;
    }
  };

  const stats = {
    totalOrders: orders.length,
    totalRevenue: orders.reduce((sum, o) => sum + o.total, 0),
    totalProducts: products.length,
    pendingOrders: orders.filter(o => o.status === 'pending').length,
  };

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated,
        isSupabaseMode: isSupabaseConfigured,
        user,
        login,
        loginWithEmail,
        signUp,
        logout,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        resetProducts,
        orders,
        addOrder,
        updateOrderStatus,
        deleteOrder,
        settings,
        updateSettings,
        resetSettings,
        exportData,
        importData,
        saveContactMessage,
        contactMessages,
        loadContactMessages,
        markContactMessageRead,
        deleteContactMessage,
        stats,
        loading,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}

export function useStoreSettings(): SiteSettings {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useStoreSettings must be used within an AdminProvider');
  return context.settings;
}

export function useStoreProducts(): Product[] {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useStoreProducts must be used within an AdminProvider');
  return context.products;
}

export function usePrice(): (amount: number) => string {
  const context = useContext(AdminContext);
  if (!context) throw new Error('usePrice must be used within an AdminProvider');
  return (amount: number) => formatPrice(amount, context.settings.currencySymbol);
}

// Row mappers
function rowToProduct(row: any): Product {
  return {
    id: row.id,
    name: row.name,
    price: Number(row.price),
    originalPrice: row.original_price ? Number(row.original_price) : undefined,
    category: row.category,
    gender: row.gender || 'women',
    type: row.type || 'dress',
    image: row.image_url,
    rating: Number(row.rating),
    reviews: Number(row.reviews),
    description: row.description,
    sizes: row.sizes || [],
    colors: row.colors || [],
    inStock: row.in_stock,
    badge: row.badge || undefined,
  };
}

function rowToOrder(row: any): Order {
  return {
    id: row.id,
    customer: {
      email: row.customer_email,
      firstName: row.customer_first_name,
      lastName: row.customer_last_name,
      address: row.customer_address,
      city: row.customer_city,
      postalCode: row.customer_postal_code,
      phone: row.customer_phone,
    },
    items: row.items || [],
    subtotal: Number(row.subtotal),
    shipping: Number(row.shipping),
    tax: Number(row.tax),
    total: Number(row.total),
    paymentMethod: row.payment_method,
    status: row.status,
    createdAt: row.created_at,
  };
}

function rowToContactMessage(row: any): ContactMessage {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    subject: row.subject,
    message: row.message,
    isRead: row.is_read,
    createdAt: row.created_at,
  };
}

function rowToSettings(row: any): SiteSettings {
  return {
    storeName: row.store_name,
    logoUrl: row.logo_url,
    heroTitle: row.hero_title,
    heroSubtitle: row.hero_subtitle,
    heroImageUrl: row.hero_image_url,
    currencySymbol: row.currency_symbol,
    freeShippingThreshold: Number(row.free_shipping_threshold),
    shippingCost: Number(row.shipping_cost),
    taxRate: Number(row.tax_rate),
    enableCod: row.enable_cod,
    whatsappNumber: row.whatsapp_number || '+94112345678',
    phone: row.phone,
    email: row.email,
    address: row.address,
  };
}
