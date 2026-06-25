import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import { Calendar, User, ArrowRight } from 'lucide-react';

export default function Blog() {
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

  const articles = [
    {
      id: 1,
      title: '10 Essential Tips for Digital Transformation',
      excerpt: 'Learn how to successfully navigate your business through digital transformation with these proven strategies.',
      category: 'Digital Strategy',
      author: 'AJ Tech',
      date: 'June 20, 2024',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop',
      featured: true,
    },
    {
      id: 2,
      title: 'The Future of Web Development',
      excerpt: 'Explore the latest trends and technologies shaping the future of web development in 2024.',
      category: 'Technology',
      author: 'Okoro Samuel',
      date: 'June 18, 2024',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
      featured: true,
    },
    {
      id: 3,
      title: 'Building a Strong Brand Identity',
      excerpt: 'Discover the key elements of a successful brand identity and how to build one that resonates.',
      category: 'Branding',
      author: 'Michael Daniel',
      date: 'June 15, 2024',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop',
      featured: false,
    },
    {
      id: 4,
      title: 'Mobile-First Design: Best Practices',
      excerpt: 'Master the art of mobile-first design and create experiences that work seamlessly across all devices.',
      category: 'Design',
      author: 'Chimaobi Obinna',
      date: 'June 12, 2024',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop',
      featured: false,
    },
    {
      id: 5,
      title: 'E-commerce Optimization Strategies',
      excerpt: 'Increase your online sales with these proven e-commerce optimization techniques.',
      category: 'E-commerce',
      author: 'David Emmanuel',
      date: 'June 10, 2024',
      image: 'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=800&h=400&fit=crop',
      featured: false,
    },
    {
      id: 6,
      title: 'Data-Driven Decision Making',
      excerpt: 'Learn how to leverage data analytics to make better business decisions.',
      category: 'Analytics',
      author: 'Lucy Benedict',
      date: 'June 8, 2024',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
      featured: false,
    },
  ];

  const categories = ['All', 'Digital Strategy', 'Technology', 'Branding', 'Design', 'E-commerce', 'Analytics'];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-20 md:pb-32 bg-gradient-to-b from-white to-[#F8F9FA] dark:from-[#0F1419] dark:to-[#1A1F2E]">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl mx-auto text-center"
          >
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl font-bold text-[#001F3F] dark:text-white mb-6"
            >
              Our Blog
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed"
            >
              Insights, tips, and industry trends to help your business succeed.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-20 md:py-32 bg-white dark:bg-[#0F1419]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-[#001F3F] dark:text-white mb-8">
              Featured Articles
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
          >
            {articles.filter((a) => a.featured).map((article) => (
              <motion.div
                key={article.id}
                variants={itemVariants}
                className="card-premium group overflow-hidden cursor-pointer"
              >
                <div className="overflow-hidden rounded-lg mb-4 h-48">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#001F3F]/10 dark:bg-[#6B5B95]/20 text-[#001F3F] dark:text-[#6B5B95] text-xs font-semibold mb-3">
                  {article.category}
                </span>
                <h3 className="text-xl font-bold text-[#001F3F] dark:text-white mb-2">
                  {article.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {article.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {article.author}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* All Articles */}
      <section className="py-20 md:py-32 bg-[#F8F9FA] dark:bg-[#1A1F2E]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-[#001F3F] dark:text-white mb-8">
              All Articles
            </h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className="px-4 py-2 rounded-lg bg-white dark:bg-[#2D3135] text-gray-600 dark:text-gray-400 hover:text-[#001F3F] dark:hover:text-white transition-colors text-sm font-medium"
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {articles.map((article) => (
              <motion.div
                key={article.id}
                variants={itemVariants}
                className="card-premium group cursor-pointer flex gap-6"
              >
                <div className="hidden md:block w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#001F3F]/10 dark:bg-[#6B5B95]/20 text-[#001F3F] dark:text-[#6B5B95] text-xs font-semibold mb-2">
                    {article.category}
                  </span>
                  <h3 className="text-lg font-bold text-[#001F3F] dark:text-white mb-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {article.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {article.author}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-[#001F3F] via-[#6B5B95] to-[#2D6A4F]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-white max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Stay Updated
            </h2>
            <p className="text-lg mb-8 text-white/90">
              Subscribe to our newsletter to get the latest articles and insights delivered to your inbox.
            </p>
            <div className="flex gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/20 backdrop-blur-xl border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="px-6 py-3 rounded-lg bg-white text-[#001F3F] font-bold hover:shadow-lg transition-all duration-200 hover:scale-[0.98] active:scale-[0.95]">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
