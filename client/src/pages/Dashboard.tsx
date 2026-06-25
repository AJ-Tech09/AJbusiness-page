import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useLocation } from 'wouter';
import ProtectedRoute from '@/components/ProtectedRoute';
import { portfolioStorage, servicesStorage, messagesStorage } from '@/lib/storage';
import { BarChart3, FileText, MessageSquare, Settings, Plus, Edit2, Trash2, X, Save } from 'lucide-react';
import { nanoid } from 'nanoid';

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<'overview' | 'portfolio' | 'services' | 'messages' | 'settings'>('overview');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [newItem, setNewItem] = useState<any>({});

  const portfolio = portfolioStorage.getAll();
  const services = servicesStorage.getAll();
  const messages = messagesStorage.getAll();
  const adminName = localStorage.getItem('adminName') || 'Admin';

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('adminName');
    setLocation('/');
  };

  const handleDeletePortfolio = (id: string) => {
    portfolioStorage.delete(id);
    window.location.reload();
  };

  const handleDeleteService = (id: string) => {
    servicesStorage.delete(id);
    window.location.reload();
  };

  const handleDeleteMessage = (id: string) => {
    messagesStorage.delete(id);
    window.location.reload();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#0F1419]">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-white dark:bg-[#1A1F2E] border-b border-[#E8EAED] dark:border-[#2D3135] shadow-sm">
          <div className="container h-16 md:h-20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#001F3F] to-[#6B5B95] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">AJ</span>
              </div>
              <div>
                <h1 className="font-bold text-[#001F3F] dark:text-white">Dashboard</h1>
                {/* <p className="text-xs text-gray-600 dark:text-gray-400">Welcome, {adminName}</p> */}
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors font-medium text-sm"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Main Content */}
        <div className="container py-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          >
            {[
              { icon: BarChart3, label: 'Total Projects', value: portfolio.length },
              { icon: FileText, label: 'Total Services', value: services.length },
              { icon: MessageSquare, label: 'Messages', value: messages.length },
              { icon: Settings, label: 'Settings', value: '⚙️' },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div key={index} variants={itemVariants} className="card-premium">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{stat.label}</p>
                      <p className="text-3xl font-bold text-[#001F3F] dark:text-white">
                        {stat.value}
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#001F3F]/10 to-[#6B5B95]/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#001F3F] dark:text-[#6B5B95]" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Tabs */}
          <div className="mb-8 flex gap-2 overflow-x-auto">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'portfolio', label: 'Portfolio' },
              { id: 'services', label: 'Services' },
              { id: 'messages', label: 'Messages' },
              { id: 'settings', label: 'Settings' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-[#001F3F] to-[#0D3B66] text-white'
                    : 'bg-white dark:bg-[#1A1F2E] text-gray-600 dark:text-gray-400 hover:bg-[#F8F9FA] dark:hover:bg-[#2D3135]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Overview */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="card-premium">
                  <h2 className="text-2xl font-bold text-[#001F3F] dark:text-white mb-4">
                    Welcome to Your Dashboard
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Manage your portfolio, services, and customer messages all in one place.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button
                      onClick={() => {
                        setActiveTab('portfolio');
                        setShowModal(true);
                      }}
                      className="btn-primary flex items-center justify-center gap-2"
                    >
                      <Plus className="w-5 h-5" />
                      Add Portfolio Item
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab('services');
                        setShowModal(true);
                      }}
                      className="btn-primary flex items-center justify-center gap-2"
                    >
                      <Plus className="w-5 h-5" />
                      Add Service
                    </button>
                    <button
                      onClick={() => setActiveTab('messages')}
                      className="btn-outline flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-5 h-5" />
                      View Messages
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Portfolio */}
            {activeTab === 'portfolio' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-[#001F3F] dark:text-white">
                    Portfolio Items
                  </h2>
                  <button
                    onClick={() => {
                      setNewItem({});
                      setShowModal(true);
                    }}
                    className="btn-primary flex items-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    Add Item
                  </button>
                </div>
                <div className="space-y-4">
                  {portfolio.map((item) => (
                    <div key={item.id} className="card-premium flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-bold text-[#001F3F] dark:text-white">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {item.category}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingItem(item);
                            setShowModal(true);
                          }}
                          className="p-2 rounded-lg hover:bg-[#F8F9FA] dark:hover:bg-[#2D3135]"
                        >
                          <Edit2 className="w-5 h-5 text-blue-600" />
                        </button>
                        <button
                          onClick={() => handleDeletePortfolio(item.id)}
                          className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                        >
                          <Trash2 className="w-5 h-5 text-red-600" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Services */}
            {activeTab === 'services' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-[#001F3F] dark:text-white">
                    Services
                  </h2>
                  <button
                    onClick={() => {
                      setNewItem({});
                      setShowModal(true);
                    }}
                    className="btn-primary flex items-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    Add Service
                  </button>
                </div>
                <div className="space-y-4">
                  {services.map((service) => (
                    <div key={service.id} className="card-premium flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-bold text-[#001F3F] dark:text-white">
                          {service.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {service.description}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingItem(service);
                            setShowModal(true);
                          }}
                          className="p-2 rounded-lg hover:bg-[#F8F9FA] dark:hover:bg-[#2D3135]"
                        >
                          <Edit2 className="w-5 h-5 text-blue-600" />
                        </button>
                        <button
                          onClick={() => handleDeleteService(service.id)}
                          className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                        >
                          <Trash2 className="w-5 h-5 text-red-600" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Messages */}
            {activeTab === 'messages' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-[#001F3F] dark:text-white">
                  Contact Messages
                </h2>
                <div className="space-y-4">
                  {messages.length === 0 ? (
                    <div className="card-premium text-center py-8">
                      <p className="text-gray-600 dark:text-gray-400">
                        No messages yet
                      </p>
                    </div>
                  ) : (
                    messages.map((message) => (
                      <div key={message.id} className="card-premium">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-bold text-[#001F3F] dark:text-white">
                              {message.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {message.email} • {message.phone}
                            </p>
                          </div>
                          <button
                            onClick={() => handleDeleteMessage(message.id)}
                            className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                          >
                            <Trash2 className="w-5 h-5 text-red-600" />
                          </button>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-2">
                          {message.message}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          {new Date(message.timestamp).toLocaleString()}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Settings */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div className="card-premium">
                  <h2 className="text-2xl font-bold text-[#001F3F] dark:text-white mb-6">
                    Settings
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-[#001F3F] dark:text-white mb-2">
                        Admin Name
                      </label>
                      <input
                        type="text"
                        defaultValue={adminName}
                        className="w-full px-4 py-3 rounded-lg bg-[#F8F9FA] dark:bg-[#1A1F2E] border border-[#E8EAED] dark:border-[#2D3135] text-[#001F3F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#001F3F]"
                      />
                    </div>
                    <button className="btn-primary">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
