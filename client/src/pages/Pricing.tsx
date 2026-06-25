import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

export default function Pricing() {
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

  const plans = [
    {
      name: 'Starter',
      price: 'N9,999',
      period: '/month',
      description: 'Perfect for small businesses getting started',
      features: [
        'Up to 5 projects',
        'Basic analytics',
        'Email support',
        'Standard templates',
        'Monthly reports',
      ],
      cta: 'Get Started',
      highlighted: false,
    },
    {
      name: 'Professional',
      price: 'N52,900',
      period: '/month',
      description: 'For growing businesses with advanced needs',
      features: [
        'Unlimited projects',
        'Advanced analytics',
        'Priority support',
        'Custom templates',
        'Weekly reports',
        'API access',
        'Team collaboration',
      ],
      cta: 'Get Started',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      description: 'For large organizations with unique requirements',
      features: [
        'Everything in Professional',
        'Dedicated account manager',
        'Custom integrations',
        'SLA guarantee',
        'Advanced security',
        'Training & onboarding',
        'Custom development',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ];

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
              Simple, Transparent Pricing
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed"
            >
              Choose the perfect plan for your business. No hidden fees, no surprises.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 md:py-32 bg-white dark:bg-[#0F1419]">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`rounded-xl p-8 transition-all duration-300 ${
                  plan.highlighted
                    ? 'card-premium shadow-premium-lg ring-2 ring-[#001F3F] scale-105 md:scale-110'
                    : 'card-premium'
                }`}
              >
                {/* Badge */}
                {plan.highlighted && (
                  <div className="mb-4 inline-block px-3 py-1 rounded-full bg-gradient-to-r from-[#001F3F] to-[#6B5B95] text-white text-xs font-bold">
                    RECOMMENDED
                  </div>
                )}

                {/* Plan Name */}
                <h3 className="text-2xl font-bold text-[#001F3F] dark:text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-4xl font-bold text-[#001F3F] dark:text-white">
                    {plan.price}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400 ml-2">
                    {plan.period}
                  </span>
                </div>

                {/* CTA */}
                <Link href="/contact">
                  <a
                    className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 mb-8 ${
                      plan.highlighted
                        ? 'bg-gradient-to-r from-[#001F3F] to-[#0D3B66] text-white hover:shadow-lg hover:scale-[0.98]'
                        : 'border-2 border-[#001F3F] text-[#001F3F] dark:border-[#6B5B95] dark:text-[#6B5B95] hover:bg-[#001F3F]/5 dark:hover:bg-[#6B5B95]/10'
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </Link>

                {/* Features */}
                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[#2D6A4F] flex-shrink-0" />
                      <span className="text-gray-600 dark:text-gray-400 text-sm">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32 bg-[#F8F9FA] dark:bg-[#1A1F2E]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#001F3F] dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-4"
          >
            {[
              {
                question: 'Can I change plans anytime?',
                answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the beginning of your next billing cycle.',
              },
              {
                question: 'Is there a free trial?',
                answer: 'We offer a 14-day free trial for all plans. No credit card required to get started.',
              },
              {
                question: 'What payment methods do you accept?',
                answer: 'We accept all major credit cards, PayPal, and bank transfers for enterprise customers.',
              },
              {
                question: 'Do you offer discounts for annual billing?',
                answer: 'Yes! Get 20% off when you choose annual billing instead of monthly.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card-premium"
              >
                <h3 className="text-lg font-bold text-[#001F3F] dark:text-white mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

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
              Choose your plan and start growing your business today.
            </p>
            <Link href="/contact">
              <a className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-white text-[#001F3F] font-bold hover:shadow-lg transition-all duration-200 hover:scale-[0.98] active:scale-[0.95]">
                Get Started Now
                <ArrowRight className="w-5 h-5" />
              </a>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
