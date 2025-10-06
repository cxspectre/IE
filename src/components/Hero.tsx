'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Zap, TrendingUp, Shield } from 'lucide-react'
import PerformanceOrb from './PerformanceOrb'

const Hero = () => {
  const metrics = [
    { icon: Zap, value: '< 1s', label: 'Load time' },
    { icon: TrendingUp, value: '+ 31%', label: 'Conversion lift' },
    { icon: Shield, value: '99.9%', label: 'Uptime' },
  ]

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-hero-gradient -z-10"></div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 -z-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #2A7FFF 2px, transparent 2px),
                           radial-gradient(circle at 75% 75%, #18C8D8 2px, transparent 2px)`,
          backgroundSize: '60px 60px',
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
            className="text-center lg:text-left motion"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
              className="text-5xl md:text-7xl font-semibold font-general text-ie-gray-800 leading-tight mb-6 motion"
            >
              Built to perform.{' '}
              <span className="bg-grad-text">
                Designed to last.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
              className="text-lg md:text-xl text-slate-600 mb-8 max-w-[68ch] mx-auto lg:mx-0 motion"
            >
              Web, mobile, and M365 platforms engineered for speed, security, and sustainable growth.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-16 motion"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-ie-gradient text-white font-semibold rounded-full shadow-lg hover:shadow-ie-glow transition-all duration-200 flex items-center justify-center group cursor-pointer select-none"
              >
                <span className="select-none">Start a project</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-ie-cyan text-ie-cyan font-semibold rounded-full hover:bg-ie-cyan hover:text-white transition-all duration-200 cursor-pointer select-none"
              >
                <span className="select-none">See our work</span>
              </motion.button>
            </motion.div>

            {/* Micro Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
              className="grid grid-cols-3 gap-4 md:gap-6 max-w-md mx-auto lg:mx-0 motion"
            >
              {metrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                  className="text-center select-none"
                >
                  <div className="w-14 h-14 bg-ie-gradient rounded-lg flex items-center justify-center mx-auto mb-3 shadow-md">
                    <metric.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-ie-gray-800 font-general mb-1">
                    {metric.value}
                  </div>
                  <div className="text-xs sm:text-sm text-ie-gray-600 leading-tight">
                    {metric.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Performance Orb */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
            className="flex justify-center lg:justify-end motion"
          >
            <PerformanceOrb />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-ie-gray-400 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-ie-gradient rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
