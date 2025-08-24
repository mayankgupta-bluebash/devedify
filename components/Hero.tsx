'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut' as const,
    },
  };

  return (
    <section className='relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-blue-900/20 dark:to-indigo-900/30'>
      {/* Background Elements */}
      <div className='absolute inset-0'>
        <div className='absolute top-1/4 left-1/4 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl'></div>
        <div className='absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl'></div>
        <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full'>
          <svg
            className='w-full h-full text-blue-100/30 dark:text-blue-900/30'
            viewBox='0 0 100 100'
            preserveAspectRatio='none'>
            <defs>
              <pattern
                id='grid'
                width='10'
                height='10'
                patternUnits='userSpaceOnUse'>
                <path
                  d='M 10 0 L 0 0 0 10'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='0.5'
                />
              </pattern>
            </defs>
            <rect
              width='100'
              height='100'
              fill='url(#grid)'
            />
          </svg>
        </div>
      </div>

      <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial='hidden'
            animate='visible'
            className='text-left'>
            <motion.div
              variants={itemVariants}
              className='mb-6'>
              <span className='inline-flex items-center px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium'>
                <svg
                  className='w-4 h-4 mr-2'
                  fill='currentColor'
                  viewBox='0 0 20 20'>
                  <path
                    fillRule='evenodd'
                    d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                    clipRule='evenodd'
                  />
                </svg>
                Learn 3x Faster - Taught by Working IT Pros
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className='text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight'>
              Learn Faster, Code <span className='bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent'>Smarter</span>
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className='text-xl md:text-2xl lg:text-3xl font-semibold text-gray-700 dark:text-gray-300 mb-6'>
              Master Tech Skills in Record Time with Working IT Professionals
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className='text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl leading-relaxed'>
              Skip the fluff. Learn directly from current IT professionals who bring real-world experience to every lesson. Get job-ready skills faster than traditional courses.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className='space-y-4 mb-8'>
              {[
                { text: 'Learn 3x faster with focused, practical curriculum designed by working developers' },
                { text: 'Get mentored by current IT professionals from top companies, not just teachers' },
                { text: 'Build real projects used in actual companies - no theoretical fluff' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className='flex items-center space-x-3'>
                  <div className='w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold'>✓</div>
                  <p className='text-gray-700 dark:text-gray-300'>{item.text}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className='flex flex-col sm:flex-row gap-4'>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}>
                <Link
                  href='#courses'
                  className='inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-full text-lg transition-all duration-200 shadow-xl hover:shadow-2xl'>
                  <svg
                    className='w-5 h-5 mr-2'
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
                  Explore Courses
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}>
                <Link
                  href='#free-session'
                  className='inline-flex items-center justify-center px-8 py-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white border-2 border-gray-200 dark:border-gray-600 font-semibold rounded-full text-lg transition-all duration-200 shadow-lg hover:shadow-xl'>
                  <svg
                    className='w-5 h-5 mr-2'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M19 10a9 9 0 11-18 0 9 9 0 0118 0z'
                    />
                  </svg>
                  Join Free Session
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Content - Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className='relative'>
            <motion.div
              animate={floatingAnimation}
              className='relative z-10'>
              <div className='relative w-full h-96 lg:h-[500px] bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-3xl shadow-2xl overflow-hidden'>
                {/* Code Editor Mockup */}
                <div className='absolute inset-0 p-6'>
                  <div className='flex items-center space-x-2 mb-4'>
                    <div className='w-3 h-3 bg-red-500 rounded-full'></div>
                    <div className='w-3 h-3 bg-yellow-500 rounded-full'></div>
                    <div className='w-3 h-3 bg-green-500 rounded-full'></div>
                  </div>
                  <div className='space-y-2'>
                    <div className='h-2 bg-blue-200 dark:bg-blue-800 rounded w-3/4'></div>
                    <div className='h-2 bg-purple-200 dark:bg-purple-800 rounded w-1/2'></div>
                    <div className='h-2 bg-green-200 dark:bg-green-800 rounded w-2/3'></div>
                    <div className='h-2 bg-orange-200 dark:bg-orange-800 rounded w-1/3'></div>
                  </div>

                  {/* Students Icons */}
                  <div className='absolute bottom-6 right-6 flex -space-x-2'>
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className='w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full border-2 border-white dark:border-gray-800 flex items-center justify-center text-white font-bold'>
                        {i}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' as const }}
              className='absolute -top-6 -left-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 border border-gray-100 dark:border-gray-700'>
              <div className='flex items-center space-x-2'>
                <div className='w-8 h-8 bg-green-500 rounded-full flex items-center justify-center'>
                  <svg
                    className='w-4 h-4 text-white'
                    fill='currentColor'
                    viewBox='0 0 20 20'>
                    <path
                      fillRule='evenodd'
                      d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z'
                      clipRule='evenodd'
                    />
                  </svg>
                </div>
                <span className='text-sm font-medium text-gray-900 dark:text-white'>Project Completed</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' as const, delay: 1 }}
              className='absolute -bottom-6 -right-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 border border-gray-100 dark:border-gray-700'>
              <div className='flex items-center space-x-2'>
                <div className='w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center'>
                  <svg
                    className='w-4 h-4 text-white'
                    fill='currentColor'
                    viewBox='0 0 20 20'>
                    <path d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' />
                  </svg>
                </div>
                <span className='text-sm font-medium text-gray-900 dark:text-white'>Live Session</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className='mt-20 grid grid-cols-2 md:grid-cols-4 gap-8'>
          {[
            { number: '3x', label: 'Faster Learning' },
            { number: '95%', label: 'Job Ready in 3 Months' },
            { number: '50+', label: 'Working IT Professionals' },
            { number: '8 hrs/week', label: 'Time Investment' },
          ].map((stat, index) => (
            <div
              key={index}
              className='text-center'>
              <div className='text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-1'>{stat.number}</div>
              <div className='text-sm text-gray-600 dark:text-gray-400'>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
