import { motion } from 'framer-motion';
import { useState } from 'react';
import { useLocation } from 'wouter';
import Layout from '@/components/Layout';
import { LogIn, AlertCircle } from 'lucide-react';

export default function Login() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Default credentials
    if (email === 'admin@ajbusiness.com' && password === 'admin123') {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('adminName', 'Admin User');
      setLocation('/dashboard');
    } else {
      setError('Invalid email or password. Try admin@ajbusiness.com / admin123');
    }

    setIsLoading(false);
  };

  return (
    <Layout>
      <section className="min-h-screen flex items-center justify-center py-20 bg-gradient-to-b from-white to-[#F8F9FA] dark:from-[#0F1419] dark:to-[#1A1F2E]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md"
        >
          <div className="card-premium">
            {/* Logo */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-[#001F3F] to-[#6B5B95] rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">AJ</span>
              </div>
              <h1 className="text-3xl font-bold text-[#001F3F] dark:text-white">
                Admin Login
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Sign in to access your dashboard
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
                  <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
                </motion.div>
              )}

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-[#001F3F] dark:text-white mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@ajbusiness.com"
                  className="w-full px-4 py-3 rounded-lg bg-[#F8F9FA] dark:bg-[#1A1F2E] border border-[#E8EAED] dark:border-[#2D3135] text-[#001F3F] dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#001F3F]"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-[#001F3F] dark:text-white mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-lg bg-[#F8F9FA] dark:bg-[#1A1F2E] border border-[#E8EAED] dark:border-[#2D3135] text-[#001F3F] dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#001F3F]"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
                <LogIn className="w-5 h-5" />
              </button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-8 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 mb-2">
                Demo Credentials:
              </p>
              <p className="text-xs text-blue-600 dark:text-blue-300">
                Email: <span className="font-mono">admin@ajbusiness.com</span>
              </p>
              <p className="text-xs text-blue-600 dark:text-blue-300">
                Password: <span className="font-mono">admin123</span>
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
}
