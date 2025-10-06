'use client'

import { motion } from 'framer-motion'
import { Globe, Smartphone, Cloud, Server, ArrowRight } from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: 'Websites & Web Apps',
      description: 'Fast, scalable, and CMS-ready. Built with Next.js 15 and headless architectures.',
      features: ['Next.js 15', 'Headless CMS', 'Server-side rendering', 'Progressive Web Apps'],
      cta: 'Explore websites',
      gradient: 'from-ie-blue to-ie-blue-light',
    },
    {
      icon: Smartphone,
      title: 'Mobile & Cross-Platform Apps',
      description: 'Native feel, cloud-connected, offline-first experiences.',
      features: ['React Native', 'Offline-first', 'Push notifications', 'App store deployment'],
      cta: 'See app capabilities',
      gradient: 'from-ie-cyan to-ie-cyan-light',
    },
    {
      icon: Cloud,
      title: 'Microsoft 365 & Intune Solutions',
      description: 'Secure, zero-touch device rollouts and intelligent collaboration environments.',
      features: ['Zero-touch deployment', 'Security policies', 'Team collaboration', 'Device management'],
      cta: 'Learn about M365 integration',
      gradient: 'from-ie-coral to-pink-400',
    },
    {
      icon: Server,
      title: 'Hosting & Performance Care',
      description: '99.9% uptime, proactive monitoring, and continuous improvement.',
      features: ['99.9% uptime SLA', '24/7 monitoring', 'Performance optimization', 'Security updates'],
      cta: 'View care plans',
      gradient: 'from-ie-violet to-purple-400',
    },
  ]

  return (
    <section id="services" className="py-24 lg:py-32 bg-ie-base">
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
            Everything you need,{' '}
            <span className="bg-grad-text">
              built the right way.
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            From concept to deployment, we deliver complete digital solutions that scale with your business.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="relative p-6 lg:p-8 h-full bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 shadow-ie-card hover:shadow-ie-glow transition-all duration-300 flex flex-col">
                {/* Icon + Title */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md select-none`}>
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold font-general text-ie-gray-800">
                    {service.title}
                  </h3>
                </div>
                
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="mt-3 space-y-1 text-slate-600 text-sm mb-6 flex-grow">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-ie-gradient rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Footer */}
                <div className="mt-6 pt-4 border-t border-slate-200 flex justify-between">
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center text-sm font-medium text-sky-600 hover:text-sky-700 transition-colors duration-200 cursor-pointer select-none"
                  >
                    <span className="select-none">Explore →</span>
                  </motion.button>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-ie-gradient opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-ie-gradient text-white font-semibold rounded-full shadow-lg hover:shadow-ie-glow transition-all duration-200 cursor-pointer select-none"
            >
              <span className="select-none">Get a custom quote</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-ie-cyan text-ie-cyan font-semibold rounded-full hover:bg-ie-cyan hover:text-white transition-all duration-200 cursor-pointer select-none"
            >
              <span className="select-none">Schedule a call</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
