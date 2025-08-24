'use client';

import { motion } from 'framer-motion';

export default function Instructors() {
  const instructors = [
    {
      name: 'Arjun Singh',
      role: 'Senior Full Stack Developer',
      company: 'Meta (Facebook)',
      experience: '6+ years',
      specialization: 'React, Next.js, Node.js',
      teaches: 'Web Development',
      bio: 'Built scalable features used by 2+ billion users. Teaches the exact tech stack and practices used at Meta.',
      gradient: 'from-blue-500 to-cyan-500',
      companyLogo: 'M',
      projects: ['Facebook News Feed', 'Instagram Stories', 'WhatsApp Web'],
    },
    {
      name: 'Priya Nair',
      role: 'DevOps Lead',
      company: 'Amazon Web Services',
      experience: '8+ years',
      specialization: 'Docker, Kubernetes, AWS',
      teaches: 'DevOps & Cloud',
      bio: 'Manages infrastructure for services handling millions of requests. Shares real production deployment strategies.',
      gradient: 'from-orange-500 to-red-500',
      companyLogo: 'A',
      projects: ['AWS EC2 Scaling', 'Prime Video CDN', 'Alexa Infrastructure'],
    },
    {
      name: 'Rahul Gupta',
      role: 'Principal Design Lead',
      company: 'Spotify',
      experience: '7+ years',
      specialization: 'Design Systems, UX Research',
      teaches: 'UI/UX Design',
      bio: 'Designed interfaces used by 400+ million users. Teaches design thinking and user research methods from Spotify.',
      gradient: 'from-green-500 to-teal-500',
      companyLogo: 'S',
      projects: ['Spotify Mobile App', 'Podcast Discovery', 'Artist Dashboard'],
    },
    {
      name: 'Sneha Patel',
      role: 'Backend Architect',
      company: 'Netflix',
      experience: '9+ years',
      specialization: 'Django, Microservices, Databases',
      teaches: 'Django & Backend',
      bio: 'Architected systems serving 200+ million subscribers. Teaches scalable backend development and API design.',
      gradient: 'from-purple-500 to-pink-500',
      companyLogo: 'N',
      projects: ['Netflix Recommendations', 'Video Streaming API', 'Content Management'],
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
    <section className='py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 relative overflow-hidden'>
      {/* Background Elements */}
      <div className='absolute inset-0'>
        <div className='absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200/20 dark:bg-blue-900/10 rounded-full blur-3xl'></div>
        <div className='absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-3xl'></div>
      </div>

      <div className='relative z-10 max-w-7xl mx-auto'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className='text-center mb-16'>
          <span className='inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium mb-4'>Learn from the Best</span>
          <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6'>
            Working IT Professionals <span className='bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>Teaching Real Skills</span>
          </h2>
          <p className='text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed'>
            Our instructors aren&apos;t just teachers - they&apos;re current employees at top tech companies. They bring real-world experience, current industry practices, and
            insider knowledge to every lesson.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true }}
          className='grid grid-cols-1 md:grid-cols-2 gap-8 mb-16'>
          {instructors.map((instructor, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                y: -10,
                transition: { duration: 0.3, ease: 'easeOut' as const },
              }}
              className='group'>
              <div className='relative h-full bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden'>
                {/* Company Badge */}
                <div className='absolute top-6 right-6'>
                  <div className={`w-12 h-12 bg-gradient-to-br ${instructor.gradient} rounded-xl flex items-center justify-center text-white font-bold text-lg`}>
                    {instructor.companyLogo}
                  </div>
                </div>

                {/* Instructor Info */}
                <div className='mb-6'>
                  <div className={`w-20 h-20 bg-gradient-to-br ${instructor.gradient} rounded-2xl flex items-center justify-center text-white font-bold text-2xl mb-4`}>
                    {instructor.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <h3 className='text-2xl font-bold text-gray-900 dark:text-white mb-2'>{instructor.name}</h3>
                  <div className='space-y-1'>
                    <p className={`font-semibold bg-gradient-to-r ${instructor.gradient} bg-clip-text text-transparent`}>{instructor.role}</p>
                    <p className='text-gray-600 dark:text-gray-400 font-medium'>
                      {instructor.company} • {instructor.experience}
                    </p>
                  </div>
                </div>

                {/* Bio */}
                <p className='text-gray-700 dark:text-gray-300 mb-6 leading-relaxed'>{instructor.bio}</p>

                {/* Specialization */}
                <div className='mb-6'>
                  <h4 className='text-sm font-semibold text-gray-900 dark:text-white mb-3'>Specializes in:</h4>
                  <div className='flex flex-wrap gap-2'>
                    {instructor.specialization.split(', ').map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className={`bg-gradient-to-r ${instructor.gradient} text-white px-3 py-1 rounded-full text-sm font-medium`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div className='mb-6'>
                  <h4 className='text-sm font-semibold text-gray-900 dark:text-white mb-3'>Real projects worked on:</h4>
                  <ul className='space-y-1'>
                    {instructor.projects.map((project, projectIndex) => (
                      <li
                        key={projectIndex}
                        className='flex items-center text-gray-600 dark:text-gray-400 text-sm'>
                        <div className={`w-2 h-2 bg-gradient-to-r ${instructor.gradient} rounded-full mr-2`}></div>
                        {project}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Course Badge */}
                <div className='flex items-center justify-between'>
                  <div className='bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg'>
                    <span className='text-sm font-medium text-gray-700 dark:text-gray-300'>Teaches: {instructor.teaches}</span>
                  </div>
                  <div className='flex items-center text-green-600 dark:text-green-400'>
                    <svg
                      className='w-4 h-4 mr-1'
                      fill='currentColor'
                      viewBox='0 0 20 20'>
                      <path
                        fillRule='evenodd'
                        d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                        clipRule='evenodd'
                      />
                    </svg>
                    <span className='text-sm font-medium'>Currently Working</span>
                  </div>
                </div>

                {/* Hover Effect */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${instructor.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none rounded-3xl`}></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className='text-center'>
          <div className='bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white'>
            <h3 className='text-2xl md:text-3xl font-bold mb-4'>Why Learn from Working Professionals?</h3>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
              <div className='text-center'>
                <div className='text-4xl mb-2'>🔄</div>
                <h4 className='font-semibold mb-2'>Current Industry Practices</h4>
                <p className='text-blue-100 text-sm'>Learn tools and methods used in production today</p>
              </div>
              <div className='text-center'>
                <div className='text-4xl mb-2'>💼</div>
                <h4 className='font-semibold mb-2'>Real Interview Insights</h4>
                <p className='text-blue-100 text-sm'>Know exactly what companies look for in candidates</p>
              </div>
              <div className='text-center'>
                <div className='text-4xl mb-2'>🚀</div>
                <h4 className='font-semibold mb-2'>Career Guidance</h4>
                <p className='text-blue-100 text-sm'>Get mentored on actual career paths and growth</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='bg-white text-blue-600 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors duration-200'>
              Meet Your Instructors
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
