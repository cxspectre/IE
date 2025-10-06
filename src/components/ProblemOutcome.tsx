'use client'

import { motion } from 'framer-motion'
import { Clock, Layers, TrendingDown, Zap, Shield, TrendingUp } from 'lucide-react'

const ProblemOutcome = () => {
  const solutions = [
    {
      problem: {
        icon: Clock,
        title: 'Slow systems',
        description: 'Pages that take forever to load, frustrating users and hurting conversions.',
        color: 'text-red-500',
        bgColor: 'bg-red-50',
      },
      outcome: {
        icon: Zap,
        title: 'Sub-second response times',
        description: 'Lightning-fast performance across all devices and networks.',
        metric: '< 1s',
        color: 'text-ie-blue',
        bgColor: 'bg-ie-blue/10',
      },
    },
    {
      problem: {
        icon: Layers,
        title: 'Scattered infrastructure',
        description: 'Disconnected tools and systems creating workflow bottlenecks.',
        color: 'text-orange-500',
        bgColor: 'bg-orange-50',
      },
      outcome: {
        icon: Shield,
        title: 'Unified cloud integration',
        description: 'Seamless Microsoft 365 and cloud platform integration.',
        metric: '100%',
        color: 'text-ie-cyan',
        bgColor: 'bg-ie-cyan/10',
      },
    },
    {
      problem: {
        icon: TrendingDown,
        title: 'Low engagement',
        description: 'Users bouncing away due to poor experience and unclear value.',
        color: 'text-purple-500',
        bgColor: 'bg-purple-50',
      },
      outcome: {
        icon: TrendingUp,
        title: 'Data-driven optimization',
        description: 'Continuous improvement boosting conversion rates significantly.',
        metric: '+ 31%',
        color: 'text-green-500',
        bgColor: 'bg-green-50',
      },
    },
  ]

  return (
    <section className="py-24 lg:py-32 bg-white">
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
            From friction to{' '}
            <span className="bg-grad-text">
              flow.
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We remove complexity from digital ecosystems, turning delays, downtime, and inefficiency into performance gains.
          </p>
        </motion.div>

        {/* Problem → Solution Cards */}
        <div className="space-y-16">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-10 items-start"
            >
              {/* Problem Card */}
              <motion.div
                whileHover={{ y: -5 }}
                className="relative p-8 rounded-2xl border border-slate-200 bg-white/70 shadow-[0_8px_24px_rgba(15,23,42,0.06)] select-none"
              >
                <div className="absolute top-4 right-4 text-red-400 text-sm font-medium select-none">
                  Problem
                </div>
                
                <div className={`w-16 h-16 ${solution.problem.bgColor} rounded-xl flex items-center justify-center mb-6`}>
                  <solution.problem.icon className={`w-8 h-8 ${solution.problem.color}`} />
                </div>
                
                <h3 className="text-2xl font-bold font-general text-ie-gray-800 mb-4">
                  {solution.problem.title}
                </h3>
                
                <p className="text-slate-600 text-lg">
                  {solution.problem.description}
                </p>
              </motion.div>

              {/* Arrow */}
              <div className="hidden md:flex flex-col items-center justify-between py-4">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
                  viewport={{ once: true }}
                  className="w-12 h-12 bg-ie-gradient rounded-full flex items-center justify-center"
                >
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </motion.div>
              </div>

              {/* Solution Card */}
              <motion.div
                whileHover={{ y: -5 }}
                className="relative p-8 rounded-2xl border border-slate-200 bg-white/70 shadow-[0_8px_24px_rgba(15,23,42,0.06)] select-none"
              >
                <div className="absolute top-4 right-4 text-ie-blue text-sm font-medium select-none">
                  Solution
                </div>
                
                <div className={`w-16 h-16 ${solution.outcome.bgColor} rounded-xl flex items-center justify-center mb-6`}>
                  <solution.outcome.icon className={`w-8 h-8 ${solution.outcome.color}`} />
                </div>
                
                <h3 className="text-2xl font-bold font-general text-ie-gray-800 mb-4">
                  {solution.outcome.title}
                </h3>
                
                <p className="text-slate-600 text-lg mb-6">
                  {solution.outcome.description}
                </p>
                
                <div className="inline-flex items-center px-4 py-2 bg-ie-gradient text-white rounded-full font-semibold select-none shadow-md">
                  {solution.outcome.metric}
                </div>
              </motion.div>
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
          <p className="text-lg text-slate-600 mb-8">
            Ready to transform your digital experience?
          </p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-ie-gradient text-white font-semibold rounded-full shadow-lg hover:shadow-ie-glow transition-all duration-200 cursor-pointer select-none"
          >
            <span className="select-none">Start your transformation</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default ProblemOutcome
