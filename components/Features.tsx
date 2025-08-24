'use client';

import { motion } from 'framer-motion';

export default function Features() {
  const features = [
    {
      icon: (
        <svg
          className='w-8 h-8'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M13 10V3L4 14h7v7l9-11h-7z'
          />
        </svg>
      ),
      title: '3x Faster Learning Method',
      description: 'Skip the fluff. Our accelerated curriculum focuses only on what you need to get hired. Learn in weeks what takes others months.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: (
        <svg
          className='w-8 h-8'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6'
          />
        </svg>
      ),
      title: 'Working IT Professionals as Instructors',
      description: 'Learn from developers, engineers, and tech leads who work at real companies right now. They know what skills companies actually need.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: (
        <svg
          className='w-8 h-8'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
          />
        </svg>
      ),
      title: 'Real Company Projects',
      description: 'Build actual projects used in real companies. No toy examples or outdated tutorials - just industry-standard code that matters.',
      gradient: 'from-green-500 to-teal-500',
    },
    {
      icon: (
        <svg
          className='w-8 h-8'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
          />
        </svg>
      ),
      title: 'Time-Efficient Learning',
      description: 'Just 8 hours per week for 3 months. Designed for busy college students who want results without sacrificing their studies.',
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  };

  return (
    <section className='py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 relative overflow-hidden'>
      {/* Background Elements */}
      <div className='absolute inset-0'>
        <div className='absolute top-0 left-1/4 w-96 h-96 bg-blue-100/30 dark:bg-blue-900/10 rounded-full blur-3xl'></div>
        <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-purple-100/30 dark:bg-purple-900/10 rounded-full blur-3xl'></div>
      </div>

      <div className='relative z-10 max-w-7xl mx-auto'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className='text-center mb-16'>
          <span className='inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium mb-4'>
            Why Choose DevEdify?
          </span>
          <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6'>
            Learn Fast, Learn <span className='bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>Right</span>
          </h2>
          <p className='text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed'>
            No wasted time. No theoretical fluff. Just efficient, practical learning from working IT professionals who know what actually matters in the industry.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true }}
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                y: -10,
                transition: { duration: 0.3, ease: 'easeOut' as const },
              }}
              className='group'>
              <div className='relative h-full p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden'>
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

                {/* Icon */}
                <div
                  className={`relative w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>

                {/* Content */}
                <h3 className='text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300'>
                  {feature.title}
                </h3>
                <p className='text-gray-600 dark:text-gray-300 leading-relaxed'>{feature.description}</p>

                {/* Hover Effect Border */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none`}></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className='mt-20 text-center'>
          <div className='bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8 border border-blue-100 dark:border-blue-800'>
            <h3 className='text-2xl font-bold text-gray-900 dark:text-white mb-6'>Trusted by Students Worldwide</h3>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
              <div className='text-center'>
                <div className='text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2'>3 Months</div>
                <div className='text-gray-600 dark:text-gray-300'>To Job Ready</div>
              </div>
              <div className='text-center'>
                <div className='text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2'>8 hrs/week</div>
                <div className='text-gray-600 dark:text-gray-300'>Time Investment</div>
              </div>
              <div className='text-center'>
                <div className='text-3xl font-bold text-green-600 dark:text-green-400 mb-2'>100%</div>
                <div className='text-gray-600 dark:text-gray-300'>Working IT Pros</div>
              </div>
              <div className='text-center'>
                <div className='text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2'>No Fluff</div>
                <div className='text-gray-600 dark:text-gray-300'>Only What Matters</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
