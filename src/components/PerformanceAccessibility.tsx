'use client'

import { motion } from 'framer-motion'
import { Zap, Shield, Eye, Globe, Smartphone, Monitor } from 'lucide-react'

const PerformanceAccessibility = () => {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Sub-second load times with optimized performance',
      metric: '< 1s',
      color: 'ie-blue',
    },
    {
      icon: Shield,
      title: 'Secure by Design',
      description: 'Enterprise-grade security and compliance',
      metric: '99.9%',
      color: 'ie-cyan',
    },
    {
      icon: Eye,
      title: 'Accessible to All',
      description: 'WCAG 2.1 AA compliant for inclusive experiences',
      metric: '100%',
      color: 'ie-coral',
    },
  ]

  const devices = [
    { icon: Monitor, label: 'Desktop' },
    { icon: Smartphone, label: 'Mobile' },
    { icon: Globe, label: 'Web' },
  ]

  return (
    <section className="py-24 lg:py-32 bg-ie-base relative z-0 mt-12 md:mt-16">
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
            Built for{' '}
            <span className="bg-grad-text">
              everyone.
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Performance, security, and accessibility aren't afterthoughts—they're the foundation of everything we build.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="space-y-4 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="grid grid-cols-[auto,1fr,auto] items-center gap-3 p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 shadow-ie-card hover:shadow-ie-glow transition-all duration-300"
            >
              {/* Icon */}
              <div className={`w-12 h-12 bg-${feature.color} rounded-xl flex items-center justify-center shadow-md`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <div>
                <h3 className="text-lg font-bold font-general text-ie-gray-800 mb-1">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-sm">
                  {feature.description}
                </p>
              </div>

              {/* Metric */}
              <div className="inline-flex items-center px-3 py-1 bg-ie-gradient text-white rounded-full font-semibold shadow-md text-sm">
                {feature.metric}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Device Support */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-ie-card"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold font-general text-ie-gray-800 mb-4">
              Cross-Platform Excellence
            </h3>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our solutions work seamlessly across all devices and platforms, ensuring consistent performance everywhere.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 max-w-md mx-auto">
            {devices.map((device, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-ie-gradient rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                  <device.icon className="w-8 h-8 text-white" />
                </div>
                <div className="font-semibold text-ie-gray-800">
                  {device.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default PerformanceAccessibility