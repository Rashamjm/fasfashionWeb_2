import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, Mail, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAdmin } from '../../context/AdminContext';

export default function AdminLogin() {
  const [mode, setMode] = useState<'password' | 'email'>('password');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [emailPassword, setEmailPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const { login, loginWithEmail, isSupabaseMode, loading } = useAdmin();
  const navigate = useNavigate();

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await login(password);
    if (success) {
      navigate('/admin/dashboard');
    } else {
      setError('Incorrect password.');
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    const result = await loginWithEmail(email, emailPassword);
    if (result.success) {
      navigate('/admin/dashboard');
    } else {
      setError(result.error || 'Login failed');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-100 flex items-center justify-center">
        <p className="text-stone-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 sm:p-12 rounded-2xl shadow-lg w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="text-amber-700" size={28} />
          </div>
          <h1 className="font-serif text-3xl font-bold text-stone-900">Admin Login</h1>
          <p className="text-stone-500 mt-2">Sign in to manage your fasfashion store</p>
          {isSupabaseMode && (
            <p className="text-xs text-green-600 mt-2 bg-green-50 py-1 px-3 rounded-full inline-block">
              Supabase mode active
            </p>
          )}
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-md">{error}</div>
        )}
        {message && (
          <div className="mb-4 p-3 bg-green-50 text-green-700 text-sm rounded-md">{message}</div>
        )}

        {isSupabaseMode ? (
          <form onSubmit={handleEmailLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={emailPassword}
                  onChange={e => setEmailPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full px-4 py-3 pr-12 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-stone-900 text-white py-3 rounded-md font-medium hover:bg-amber-700 transition-colors"
            >
              Sign In with Email
            </button>
          </form>
        ) : (
          <form onSubmit={handlePasswordLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Admin Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full px-4 py-3 pr-12 border border-stone-200 rounded-md focus:outline-none focus:border-amber-700"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-stone-900 text-white py-3 rounded-md font-medium hover:bg-amber-700 transition-colors"
            >
              Sign In
            </button>
            <p className="text-center text-xs text-stone-400">
              Default password: <span className="font-mono">admin123</span>
            </p>
          </form>
        )}

        <div className="mt-6 p-4 bg-stone-50 rounded-lg text-xs text-stone-500">
          <p className="font-medium text-stone-700 mb-1">Not configured Supabase yet?</p>
          <p>
            Create a free account at{' '}
            <a href="https://supabase.com" target="_blank" rel="noreferrer" className="text-amber-700 hover:underline">
              supabase.com
            </a>
            , then add your project URL and anon key to a <code className="font-mono">.env</code> file.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
