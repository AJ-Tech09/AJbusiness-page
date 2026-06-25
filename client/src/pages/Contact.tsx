import { motion } from 'framer-motion';
import { useState } from 'react';
import Layout from '@/components/Layout';
import { messagesStorage } from '@/lib/storage';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { nanoid } from 'nanoid';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.name && formData.email && formData.message) {
      messagesStorage.add({
        id: nanoid(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        timestamp: Date.now(),
      });

      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });

      setTimeout(() => setSubmitted(false), 5000);
    }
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
              Get In Touch
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed"
            >
              Have a question or ready to get started? We'd love to hear from you.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-32 bg-white dark:bg-[#0F1419]">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-12"
          >
            {/* Contact Information */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <h2 className="text-2xl font-bold text-[#001F3F] dark:text-white mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#001F3F] to-[#6B5B95] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#001F3F] dark:text-white">Phone</p>
                    <p className="text-gray-600 dark:text-gray-400">+234 123 456 7890</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#001F3F] to-[#6B5B95] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#001F3F] dark:text-white">Email</p>
                    <p className="text-gray-600 dark:text-gray-400">hello@ajbusiness.com</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#001F3F] to-[#6B5B95] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#001F3F] dark:text-white">Address</p>
                    <p className="text-gray-600 dark:text-gray-400">
                      123 Business Street<br />
                      Imo, Nigeria
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="mt-8 p-6 rounded-lg bg-[#F8F9FA] dark:bg-[#1A1F2E]">
                  <p className="font-semibold text-[#001F3F] dark:text-white mb-2">
                    Business Hours
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 4:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-[#001F3F] dark:text-white mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="AJ Business"
                      className="w-full px-4 py-3 rounded-lg bg-[#F8F9FA] dark:bg-[#1A1F2E] border border-[#E8EAED] dark:border-[#2D3135] text-[#001F3F] dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#001F3F]"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-[#001F3F] dark:text-white mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="youremail@example.com"
                      className="w-full px-4 py-3 rounded-lg bg-[#F8F9FA] dark:bg-[#1A1F2E] border border-[#E8EAED] dark:border-[#2D3135] text-[#001F3F] dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#001F3F]"
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-[#001F3F] dark:text-white mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+234 123 456 7890"
                    className="w-full px-4 py-3 rounded-lg bg-[#F8F9FA] dark:bg-[#1A1F2E] border border-[#E8EAED] dark:border-[#2D3135] text-[#001F3F] dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#001F3F]"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-[#001F3F] dark:text-white mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg bg-[#F8F9FA] dark:bg-[#1A1F2E] border border-[#E8EAED] dark:border-[#2D3135] text-[#001F3F] dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#001F3F] resize-none"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send className="w-5 h-5" />
                </button>

                {/* Success Message */}
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400"
                  >
                    ✓ Thank you! Your message has been sent successfully. We'll get back to you soon.
                  </motion.div>
                )}
              </form>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 md:py-32 bg-[#F8F9FA] dark:bg-[#1A1F2E]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden h-96 bg-gradient-to-br from-[#001F3F]/10 to-[#6B5B95]/10 flex items-center justify-center"
          >
            <div className="text-center">
              <MapPin className="w-12 h-12 text-[#001F3F] dark:text-[#6B5B95] mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">
                Map integration coming soon
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
