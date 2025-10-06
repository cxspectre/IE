'use client'

import { motion } from 'framer-motion'
import { ArrowRight, TrendingUp, Users, Wrench } from 'lucide-react'

const RealResults = () => {
  const caseStudies = [
    {
      company: 'TechCorp',
      industry: 'E-Commerce',
      metric: '+ 31%',
      metricLabel: 'signup rate in 6 weeks',
      stack: ['Next.js', 'Vercel', 'Sanity'],
      description: 'Transformed a slow, outdated e-commerce platform into a lightning-fast conversion machine.',
      results: [
        'Page load time reduced from 4.2s to 0.8s',
        'Mobile conversion rate increased by 31%',
        'Cart abandonment decreased by 24%',
      ],
      cta: 'View case',
      image: '/api/placeholder/600/400',
      gradient: 'from-ie-blue to-ie-blue-light',
    },
    {
      company: 'Medina Health',
      industry: 'Healthcare',
      metric: '+ 70%',
      metricLabel: 'patient engagement after portal redesign',
      stack: ['React Native', 'Azure'],
      description: 'Redesigned patient portal with intuitive UX and seamless mobile experience.',
      results: [
        'Patient portal adoption increased by 70%',
        'Appointment scheduling time reduced by 45%',
        'Patient satisfaction score improved to 4.8/5',
      ],
      cta: 'Read story',
      image: '/api/placeholder/600/400',
      gradient: 'from-ie-cyan to-ie-cyan-light',
    },
    {
      company: 'Volto Energy',
      industry: 'Enterprise IT',
      metric: '– 42%',
      metricLabel: 'support tickets, + 20% efficiency',
      stack: ['M365', 'Intune'],
      description: 'Implemented comprehensive Microsoft 365 solution with zero-touch device management.',
      results: [
        'IT support tickets reduced by 42%',
        'Employee productivity increased by 20%',
        'Security incidents dropped to zero',
      ],
      cta: 'Explore project',
      image: '/api/placeholder/600/400',
      gradient: 'from-ie-coral to-pink-400',
    },
  ]

  return (
    <section id="work" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-general text-ie-gray-800 mb-6">
            Proof in{' '}
            <span className="bg-grad-text">
              performance.
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Real results from real projects. See how we&apos;ve transformed businesses across industries.
          </p>
        </motion.div>

        {/* Case Studies */}
        <div className="space-y-16">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              {/* Image Placeholder */}
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative h-80 bg-gradient-to-br from-ie-gray-100 to-ie-gray-200 rounded-2xl overflow-hidden shadow-lg select-none"
                >
                  {/* Placeholder content */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                      <div className={`w-20 h-20 bg-gradient-to-br ${study.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                        {index === 0 && <TrendingUp className="w-10 h-10 text-white" />}
                        {index === 1 && <Users className="w-10 h-10 text-white" />}
                        {index === 2 && <Wrench className="w-10 h-10 text-white" />}
                      </div>
                      <p className="text-ie-gray-500 font-medium">
                        {study.company} Case Study
                      </p>
                    </div>
                  </div>
                  
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${study.gradient} opacity-10 pointer-events-none`}></div>
                </motion.div>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`w-12 h-12 bg-gradient-to-br ${study.gradient} rounded-lg flex items-center justify-center shadow-md select-none`}>
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-general text-ie-gray-800">
                      {study.company}
                    </h3>
                    <p className="text-slate-600">{study.industry}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="inline-flex items-center gap-1 rounded-full bg-sky-50 text-sky-700 text-xs px-2 py-1 mb-2">
                    <span className="font-semibold">{study.metric}</span>
                    <span>{study.metricLabel}</span>
                  </div>
                </div>

                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  {study.description}
                </p>

                {/* Results */}
                <div className="space-y-3 mb-8">
                  {study.results.map((result, resultIndex) => (
                    <div key={resultIndex} className="flex items-start">
                      <div className="w-2 h-2 bg-ie-gradient rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-slate-600">{result}</span>
                    </div>
                  ))}
                </div>

                {/* Stack */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {study.stack.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-ie-gray-100 text-ie-gray-700 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center text-ie-blue font-semibold hover:text-ie-blue-dark transition-colors duration-200 cursor-pointer select-none"
                >
                  <span className="select-none">{study.cta}</span>
                  <ArrowRight className="ml-2 w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="bg-ie-base rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-bold font-general text-ie-gray-800 mb-4">
              Ready to see results like these?
            </h3>
            <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss your project and create a custom solution that delivers measurable results.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-ie-gradient text-white font-semibold rounded-full shadow-lg hover:shadow-ie-glow transition-all duration-200 cursor-pointer select-none"
            >
              <span className="select-none">Start your project</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default RealResults
