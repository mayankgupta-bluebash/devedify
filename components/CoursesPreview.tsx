'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function CoursesPreview() {
  const courses = [
    {
      title: 'Web Development',
      description: 'Skip the theory. Learn React, Next.js, and modern JavaScript from a senior developer at Meta. Build production-ready apps in 3 months, not years.',
      technologies: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Node.js', 'MongoDB'],
      duration: '12 weeks',
      level: 'Fast-Track Program',
      students: '250+ job-ready',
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
            d='M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9'
          />
        </svg>
      ),
      gradient: 'from-blue-500 to-cyan-500',
      bgPattern: 'web',
    },
    {
      title: 'DevOps & Cloud',
      description: "Learn from a DevOps engineer at Amazon. Master Docker, Kubernetes, and AWS the way they're actually used in production environments.",
      technologies: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Terraform', 'Jenkins'],
      duration: '10 weeks',
      level: 'Industry-Ready',
      students: '180+ deployed',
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
            d='M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10'
          />
        </svg>
      ),
      gradient: 'from-green-500 to-teal-500',
      bgPattern: 'cloud',
    },
    {
      title: 'UI/UX Design',
      description: 'Taught by a design lead at Spotify. Learn Figma, design systems, and user research methods that actually get you hired at top companies.',
      technologies: ['Figma', 'Design Systems', 'User Research', 'Prototyping', 'A/B Testing'],
      duration: '8 weeks',
      level: 'Portfolio-Ready',
      students: '320+ designing',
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
            d='M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM7 3H5a2 2 0 00-2 2v12a4 4 0 004 4h2M9 3h10a2 2 0 012 2v12a4 4 0 01-4 4H9'
          />
        </svg>
      ),
      gradient: 'from-purple-500 to-pink-500',
      bgPattern: 'design',
    },
    {
      title: 'Django & Backend',
      description: 'Learn from a backend engineer at Netflix. Build scalable APIs, handle databases, and deploy like the pros do. Real backend skills, fast.',
      technologies: ['Django', 'PostgreSQL', 'Redis', 'REST APIs', 'Docker', 'AWS'],
      duration: '14 weeks',
      level: 'Production-Ready',
      students: '150+ building APIs',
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
            d='M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4'
          />
        </svg>
      ),
      gradient: 'from-orange-500 to-red-500',
      bgPattern: 'backend',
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
    <section
      id='courses'
      className='py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 relative overflow-hidden'>
      {/* Background Elements */}
      <div className='absolute inset-0'>
        <div className='absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-100/30 to-purple-100/30 dark:from-blue-900/10 dark:to-purple-900/10 rounded-full blur-3xl'></div>
        <div className='absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-r from-green-100/30 to-orange-100/30 dark:from-green-900/10 dark:to-orange-900/10 rounded-full blur-3xl'></div>
      </div>

      <div className='relative z-10 max-w-7xl mx-auto'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className='text-center mb-16'>
          <span className='inline-block px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium mb-4'>
            Popular Courses
          </span>
          <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6'>
            Job-Ready in <span className='bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent'>3 Months</span>
          </h2>
          <p className='text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed'>
            No filler content. No outdated tutorials. Just fast-track courses taught by working IT professionals who know exactly what companies need today.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true }}
          className='grid grid-cols-1 md:grid-cols-2 gap-8 mb-16'>
          {courses.map((course, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                y: -10,
                transition: { duration: 0.3, ease: 'easeOut' as const },
              }}
              className='group'>
              <div className='relative h-full bg-white dark:bg-gray-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden'>
                {/* Gradient Header */}
                <div className={`h-24 bg-gradient-to-r ${course.gradient} relative`}>
                  <div className='absolute inset-0 bg-black/10'></div>
                  <div className='absolute top-4 left-6 flex items-center'>
                    <div className='w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white'>{course.icon}</div>
                  </div>
                  <div className='absolute top-4 right-6'>
                    <span className='bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium'>{course.students}</span>
                  </div>
                </div>

                {/* Content */}
                <div className='p-8'>
                  <div className='flex items-center justify-between mb-4'>
                    <h3 className='text-2xl font-bold text-gray-900 dark:text-white'>{course.title}</h3>
                  </div>

                  <div className='flex items-center gap-4 mb-6 text-sm'>
                    <span className={`bg-gradient-to-r ${course.gradient} bg-clip-text text-transparent font-semibold`}>{course.duration}</span>
                    <span className='text-gray-500 dark:text-gray-400'>•</span>
                    <span className='text-gray-600 dark:text-gray-400'>{course.level}</span>
                  </div>

                  <p className='text-gray-600 dark:text-gray-300 mb-6 leading-relaxed'>{course.description}</p>

                  <div className='mb-8'>
                    <h4 className='text-sm font-semibold text-gray-900 dark:text-white mb-3'>Technologies you&apos;ll master:</h4>
                    <div className='flex flex-wrap gap-2'>
                      {course.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className='bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors'>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className='flex items-center justify-between'>
                    <div className='flex items-center space-x-2'>
                      <div className='flex -space-x-2'>
                        {[1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className={`w-8 h-8 bg-gradient-to-br ${course.gradient} rounded-full border-2 border-white dark:border-gray-800 flex items-center justify-center text-white text-xs font-bold`}>
                            {i}
                          </div>
                        ))}
                      </div>
                      <span className='text-sm text-gray-500 dark:text-gray-400'>+{course.students.split('+')[0]} students</span>
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}>
                      <Link
                        href={`/courses/${course.title.toLowerCase().replace(/\s+/g, '-').replace('&', 'and')}`}
                        className={`inline-flex items-center bg-gradient-to-r ${course.gradient} hover:shadow-lg text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 group`}>
                        Learn More
                        <svg
                          className='w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'>
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M9 5l7 7-7 7'
                          />
                        </svg>
                      </Link>
                    </motion.div>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${course.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Courses CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className='text-center'>
          <div className='bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-blue-900/20 rounded-3xl p-8 border border-gray-100 dark:border-gray-700'>
            <h3 className='text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4'>Ready to Fast-Track Your Career?</h3>
            <p className='text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto'>
              Learn from working IT professionals in just 3 months. No wasted time, no outdated content - just the skills companies need right now.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}>
                <Link
                  href='/courses'
                  className='inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-xl text-lg transition-all duration-200 shadow-lg hover:shadow-xl'>
                  <svg
                    className='w-5 h-5 mr-2'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'
                    />
                  </svg>
                  View All Courses
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}>
                <Link
                  href='/pricing'
                  className='inline-flex items-center bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white border-2 border-gray-200 dark:border-gray-600 font-semibold py-4 px-8 rounded-xl text-lg transition-all duration-200 shadow-lg hover:shadow-xl'>
                  <svg
                    className='w-5 h-5 mr-2'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1'
                    />
                  </svg>
                  View Pricing
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
