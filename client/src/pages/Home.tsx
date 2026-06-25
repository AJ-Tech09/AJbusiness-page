import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';
import Layout from '@/components/Layout';
import { servicesStorage, portfolioStorage } from '@/lib/storage';

export default function Home() {
  const services = servicesStorage.getAll().slice(0, 6);
  const portfolio = portfolioStorage.getAll().slice(0, 3);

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
            className="max-w-4xl mx-auto text-center"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-block px-4 py-2 rounded-full bg-[#001F3F]/10 dark:bg-[#6B5B95]/20 text-[#001F3F] dark:text-[#6B5B95] font-semibold text-sm">
                ✨ Welcome to AJ Business
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold text-[#001F3F] dark:text-white mb-6 leading-tight"
            >
              Helping Businesses{' '}
              <span className="bg-gradient-to-r from-[#001F3F] via-[#6B5B95] to-[#2D6A4F] bg-clip-text text-transparent">
                Grow Faster
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed"
            >
              A modern business platform delivering innovative solutions for companies worldwide.
              We combine cutting-edge technology with expert guidance to accelerate your growth.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/contact">
                <a className="btn-primary flex items-center gap-2 group">
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Link>
              <Link href="/services">
                <a className="btn-outline">
                  Learn More
                </a>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trusted Companies */}
      <section className="py-12 md:py-16 bg-white dark:bg-[#0F1419] border-b border-[#E8EAED] dark:border-[#2D3135]">
        <div className="container">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-gray-600 dark:text-gray-400 text-sm font-semibold mb-8"
          >
            TRUSTED BY LEADING COMPANIES
          </motion.p>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center"
          >
            {['TechCorp', 'StartupX', 'InnovateCo', 'GrowthHub', 'FutureAI', 'CloudPro'].map(
              (company, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-center justify-center h-12 px-4 rounded-lg bg-[#F8F9FA] dark:bg-[#1A1F2E] text-gray-600 dark:text-gray-400 font-semibold text-sm hover:bg-[#E8EAED] dark:hover:bg-[#2D3135] transition-colors"
                >
                  {company}
                </motion.div>
              )
            )}
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 md:py-32 bg-white dark:bg-[#0F1419]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#001F3F] dark:text-white mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Comprehensive solutions tailored to help your business thrive in the digital age
            </p>
          </motion.div>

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
                className="card-premium group cursor-pointer"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-[#001F3F] dark:text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.benefits.slice(0, 2).map((benefit, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <CheckCircle className="w-4 h-4 text-[#2D6A4F]" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <Link href="/services">
                  <a className="inline-flex items-center gap-2 text-[#001F3F] dark:text-[#6B5B95] font-semibold group-hover:gap-3 transition-all">
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/services">
              <a className="btn-primary">
                View All Services
              </a>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-[#001F3F] to-[#0D3B66] dark:from-[#1A1F2E] dark:to-[#2D3135]">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { number: '500+', label: 'Projects Completed' },
              { number: '200+', label: 'Happy Clients' },
              { number: '98%', label: 'Satisfaction Rate' },
              { number: '10+', label: 'Years Experience' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center text-white"
              >
                <motion.div
                  className="text-4xl md:text-5xl font-bold mb-2"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {stat.number}
                </motion.div>
                <p className="text-white/80">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-32 bg-white dark:bg-[#0F1419]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#001F3F] dark:text-white mb-4">
              Why Choose Us
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              We deliver results that exceed expectations
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {[
              { title: 'Expert Team', description: 'Highly skilled professionals with years of experience' },
              { title: 'Custom Solutions', description: 'Tailored approaches for your unique business needs' },
              { title: 'Fast Delivery', description: 'Quick turnaround without compromising quality' },
              { title: '24/7 Support', description: 'Always available to help and support your success' },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card-premium"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#001F3F] to-[#6B5B95] flex items-center justify-center mb-4">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#001F3F] dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32 bg-[#F8F9FA] dark:bg-[#1A1F2E]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#001F3F] dark:text-white mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Real feedback from our satisfied clients
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                name: 'AJ Michael',
                role: 'CEO, TechCorp',
                text: 'AJ Business transformed our digital presence. Highly professional and results-driven.',
              },
              {
                name: 'Kingsley Okeke',
                role: 'Founder, StartupX',
                text: 'Outstanding service! They understood our vision and delivered beyond expectations.',
              },
              {
                name: 'Olamide Johnson',
                role: 'Director, InnovateCo',
                text: 'The best investment we made for our business. Highly recommended!',
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card-glass"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-bold text-[#001F3F] dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-[#001F3F] via-[#6B5B95] to-[#2D6A4F]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-white max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg mb-8 text-white/90">
              Join hundreds of companies that have already achieved remarkable growth with AJ Business.
            </p>
            <Link href="/contact">
              <a className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-white text-[#001F3F] font-bold hover:shadow-lg transition-all duration-200 hover:scale-[0.98] active:scale-[0.95]">
                Start Your Journey
                <ArrowRight className="w-5 h-5" />
              </a>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
