import { Link } from 'wouter';
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Services', href: '/services' },
        { label: 'Portfolio', href: '/portfolio' },
        { label: 'Pricing', href: '/pricing' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Blog', href: '/blog' },
        { label: 'Documentation', href: '#' },
        { label: 'FAQ', href: '#' },
        { label: 'Support', href: '#' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '#' },
        { label: 'Terms of Service', href: '#' },
        { label: 'Cookie Policy', href: '#' },
        { label: 'Sitemap', href: '#' },
      ],
    },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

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
    <footer className="bg-white dark:bg-[#0F1419] border-t border-[#E8EAED] dark:border-[#2D3135]">
      <div className="container py-16 md:py-20">
        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12"
        >
          {/* Brand Section */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Link href="/">
              <a className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#001F3F] to-[#6B5B95] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">AJ</span>
                </div>
                <span className="font-bold text-lg text-[#001F3F] dark:text-white">
                  AJ Business
                </span>
              </a>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              Premium business platform delivering innovative solutions for companies worldwide. We help businesses grow faster with cutting-edge technology and expert guidance.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <Phone className="w-5 h-5 text-[#001F3F] dark:text-[#6B5B95]" />
                <span>+234 123 456 7890</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <Mail className="w-5 h-5 text-[#001F3F] dark:text-[#6B5B95]" />
                <span>hello@ajbusiness.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <MapPin className="w-5 h-5 text-[#001F3F] dark:text-[#6B5B95]" />
                <span>Imo, Nigeria</span>
              </div>
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <motion.div key={index} variants={itemVariants}>
              <h4 className="font-bold text-[#001F3F] dark:text-white mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link href={link.href}>
                      <a className="text-gray-600 dark:text-gray-400 hover:text-[#001F3F] dark:hover:text-white transition-colors">
                        {link.label}
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Newsletter */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold text-[#001F3F] dark:text-white mb-4">
              Newsletter
            </h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              Subscribe to get the latest updates and insights.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 rounded-lg bg-[#F8F9FA] dark:bg-[#1A1F2E] border border-[#E8EAED] dark:border-[#2D3135] text-sm focus:outline-none focus:ring-2 focus:ring-[#001F3F]"
              />
              <button className="px-3 py-2 rounded-lg bg-gradient-to-r from-[#001F3F] to-[#0D3B66] text-white hover:shadow-lg transition-all duration-200">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-[#E8EAED] dark:border-[#2D3135] my-8" />

        {/* Bottom Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          {/* Copyright */}
          <motion.p variants={itemVariants} className="text-gray-600 dark:text-gray-400 text-sm">
            © {currentYear} AJ Business. All rights reserved.
          </motion.p>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex items-center gap-4">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-[#F8F9FA] dark:bg-[#1A1F2E] flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-[#001F3F] dark:hover:text-white hover:bg-[#E8EAED] dark:hover:bg-[#2D3135] transition-all duration-200"
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
