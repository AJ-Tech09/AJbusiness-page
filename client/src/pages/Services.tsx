import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Layout from '@/components/Layout';
import { servicesStorage } from '@/lib/storage';
import { X, CheckCircle, ArrowRight } from 'lucide-react';

interface ServiceDetail {
  id: string;
  title: string;
  description: string;
  icon: string;
  benefits: string[];
  price?: string;
}

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);
  const services = servicesStorage.getAll();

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
              Our Services
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed"
            >
              Comprehensive solutions tailored to help your business thrive in the digital age.
              From web development to business consulting, we've got you covered.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-32 bg-white dark:bg-[#0F1419]">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                onClick={() => setSelectedService(service)}
                className="card-premium group cursor-pointer hover:shadow-premium-lg transition-all duration-300"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-[#001F3F] dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Benefits Preview */}
                <ul className="space-y-2 mb-6">
                  {service.benefits.slice(0, 2).map((benefit, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <CheckCircle className="w-4 h-4 text-[#2D6A4F] flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => setSelectedService(service)}
                  className="inline-flex items-center gap-2 text-[#001F3F] dark:text-[#6B5B95] font-semibold group-hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[#1A1F2E] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="sticky top-4 right-4 float-right p-2 rounded-lg hover:bg-[#F8F9FA] dark:hover:bg-[#2D3135] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Content */}
              <div className="p-8">
                <div className="text-6xl mb-4">{selectedService.icon}</div>
                <h2 className="text-4xl font-bold text-[#001F3F] dark:text-white mb-4">
                  {selectedService.title}
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                  {selectedService.description}
                </p>

                {/* Benefits */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-[#001F3F] dark:text-white mb-4">
                    Key Benefits
                  </h3>
                  <ul className="space-y-3">
                    {selectedService.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                        <CheckCircle className="w-5 h-5 text-[#2D6A4F] flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price */}
                {selectedService.price && (
                  <div className="mb-8 p-4 rounded-lg bg-[#F8F9FA] dark:bg-[#2D3135]">
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">
                      Starting Price
                    </p>
                    <p className="text-2xl font-bold text-[#001F3F] dark:text-white">
                      {selectedService.price}
                    </p>
                  </div>
                )}

                {/* CTA */}
                <button
                  onClick={() => {
                    setSelectedService(null);
                    window.location.href = '/contact';
                  }}
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-[#001F3F] to-[#0D3B66]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-white max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg mb-8 text-white/90">
              Let's discuss which service is the best fit for your business needs.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-white text-[#001F3F] font-bold hover:shadow-lg transition-all duration-200 hover:scale-[0.98] active:scale-[0.95]"
            >
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
