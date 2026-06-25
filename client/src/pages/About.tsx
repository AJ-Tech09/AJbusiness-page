import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import { CheckCircle, Users, Target, Heart } from 'lucide-react';

export default function About() {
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

  const teamMembers = [
    {
      name: 'Wisdom Charles',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1487147264018-f937fba0c817?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmxhbmslMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww',
    },
    {
      name: 'Jessica Okafor',
      role: 'CTO',
      image: 'https://images.unsplash.com/photo-1487147264018-f937fba0c817?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmxhbmslMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww',
    },
    {
      name: 'Michael Christopher',
      role: 'Head of Design',
      image: 'https://images.unsplash.com/photo-1487147264018-f937fba0c817?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmxhbmslMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww',
    },
    {
      name: 'Salisu Adam',
      role: 'Head of Marketing',
      image: 'https://images.unsplash.com/photo-1487147264018-f937fba0c817?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmxhbmslMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww',
    },
  ];

  const timeline = [
    { year: '2014', event: 'AJ Business Founded' },
    { year: '2016', event: 'Reached 100+ Clients' },
    { year: '2018', event: 'Expanded to 50+ Team Members' },
    { year: '2020', event: 'Launched Premium Platform' },
    { year: '2023', event: 'Served 500+ Projects' },
    { year: '2024', event: 'Industry Recognition' },
  ];

  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in every project and interaction',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and partnership',
    },
    {
      icon: Heart,
      title: 'Innovation',
      description: 'We constantly innovate to stay ahead of the curve',
    },
    {
      icon: CheckCircle,
      title: 'Integrity',
      description: 'We operate with honesty and transparency',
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
              About AJ Business
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed"
            >
              We're a team of passionate professionals dedicated to helping businesses achieve their goals
              through innovative solutions and expert guidance.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 md:py-32 bg-white dark:bg-[#0F1419]">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl font-bold text-[#001F3F] dark:text-white mb-6">
                Our Story
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                AJ Business was founded in 2014 with a simple mission: to help businesses grow faster
                through innovative technology and expert guidance. What started as a small team of
                passionate developers has grown into a leading business solutions provider.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Over the years, we've worked with hundreds of companies across various industries,
                helping them transform their digital presence and achieve remarkable growth. Our
                commitment to excellence and innovation has made us a trusted partner for businesses
                of all sizes.
              </p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-[#001F3F]/10 to-[#6B5B95]/10 dark:from-[#001F3F]/20 dark:to-[#6B5B95]/20 rounded-xl p-8 h-64 flex items-center justify-center"
            >
              <div className="text-center">
                <div className="text-6xl font-bold bg-gradient-to-r from-[#001F3F] to-[#6B5B95] bg-clip-text text-transparent mb-2">
                  10+
                </div>
                <p className="text-gray-600 dark:text-gray-400">Years of Excellence</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-32 bg-[#F8F9FA] dark:bg-[#1A1F2E]">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <motion.div variants={itemVariants} className="card-premium">
              <h3 className="text-2xl font-bold text-[#001F3F] dark:text-white mb-4">
                Our Mission
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To empower businesses with innovative solutions and expert guidance that drive growth,
                success, and sustainable value creation in the digital age.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="card-premium">
              <h3 className="text-2xl font-bold text-[#001F3F] dark:text-white mb-4">
                Our Vision
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To be the most trusted and innovative business solutions provider, recognized for
                delivering exceptional results and transforming the way companies operate and grow.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-32 bg-white dark:bg-[#0F1419]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#001F3F] dark:text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              These principles guide everything we do
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div key={index} variants={itemVariants} className="card-premium text-center">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#001F3F] to-[#6B5B95] flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#001F3F] dark:text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-32 bg-[#F8F9FA] dark:bg-[#1A1F2E]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#001F3F] dark:text-white mb-4">
              Our Journey
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#001F3F] to-[#6B5B95] transform -translate-x-1/2" />

            {/* Timeline items */}
            <div className="space-y-8 md:space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`flex gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="flex-1 md:text-right">
                    <h3 className="text-2xl font-bold text-[#001F3F] dark:text-white">
                      {item.year}
                    </h3>
                  </div>
                  <div className="hidden md:flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-[#6B5B95] ring-4 ring-white dark:ring-[#1A1F2E]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-600 dark:text-gray-400">
                      {item.event}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-32 bg-white dark:bg-[#0F1419]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#001F3F] dark:text-white mb-4">
              Our Team
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Meet the talented people behind AJ Business
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {teamMembers.map((member, index) => (
              <motion.div key={index} variants={itemVariants} className="card-premium text-center">
                <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gradient-to-br from-[#001F3F] to-[#6B5B95] overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-[#001F3F] dark:text-white">
                  {member.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {member.role}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
