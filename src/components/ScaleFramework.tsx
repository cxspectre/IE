'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { Target, Lightbulb, Wrench, Rocket, TrendingUp, Download } from 'lucide-react'

const ScaleFramework = () => {
  const [activePhase, setActivePhase] = useState(0)

  const phases = [
    {
      letter: 'S',
      name: 'Scope',
      description: 'Define objectives, risks, KPIs',
      deliverables: ['Target tree', 'Tech audit', 'Risk assessment', 'Success metrics'],
      color: 'ie-blue',
      icon: Target,
      details: 'We start by understanding your business goals, technical requirements, and success metrics. Our comprehensive audit identifies opportunities and potential risks.',
    },
    {
      letter: 'C',
      name: 'Concept',
      description: 'Prototype the solution',
      deliverables: ['Wireframes', 'Design tokens', 'User flows', 'Technical architecture'],
      color: 'ie-cyan',
      icon: Lightbulb,
      details: 'Rapid prototyping and design system creation ensure we\'re building the right solution. User flows and technical architecture are validated early.',
    },
    {
      letter: 'A',
      name: 'Assemble',
      description: 'Build with precision',
      deliverables: ['Component library', 'CI/CD pipeline', 'Quality assurance', 'Performance optimization'],
      color: 'ie-coral',
      icon: Wrench,
      details: 'Development with precision and quality. Our component-driven approach ensures consistency and maintainability across the entire solution.',
    },
    {
      letter: 'L',
      name: 'Launch',
      description: 'Deliver & measure',
      deliverables: ['Hardening', 'Analytics setup', 'Runbook', 'Go-live support'],
      color: 'ie-violet',
      icon: Rocket,
      details: 'Seamless deployment with comprehensive monitoring and support. We ensure everything works perfectly from day one.',
    },
    {
      letter: 'E',
      name: 'Enhance',
      description: 'Continuous improvement',
      deliverables: ['A/B testing', 'Performance reports', 'Feature roadmap', 'Ongoing optimization'],
      color: 'green-500',
      icon: TrendingUp,
      details: 'Data-driven optimization and continuous improvement. We monitor performance and implement enhancements based on real user behavior.',
    },
  ]

  return (
    <section id="scale" className="py-24 lg:py-32 bg-ie-base">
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
            Our methodology for{' '}
            <span className="bg-grad-text">
              measurable results.
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            SCALE defines how we take every project from concept to long-term impact.
          </p>
        </motion.div>

        {/* SCALE Timeline */}
        <div className="relative">
          {/* Mobile rail */}
          <div className="lg:hidden overflow-x-auto snap-x snap-mandatory flex gap-4 pb-2 [-ms-overflow-style:none] [scrollbar-width:none]">
            {phases.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex-shrink-0 w-48 snap-center"
              >
                <motion.button
                  onClick={() => setActivePhase(index)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-white font-bold text-xl font-general shadow-lg transition-all duration-300 cursor-pointer select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 ${
                    activePhase === index
                      ? `bg-${phase.color} shadow-ie-glow scale-110`
                      : `bg-${phase.color} hover:scale-105`
                  }`}
                >
                  {phase.letter}
                </motion.button>

                <div className="text-center">
                  <h3 className="text-sm font-bold font-general text-ie-gray-800 mb-1">
                    {phase.name}
                  </h3>
                  <p className="text-xs text-slate-600">
                    {phase.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Desktop grid */}
          <div className="hidden lg:block">
            {/* Timeline Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-ie-gray-200 transform -translate-y-1/2 z-0"></div>

            {/* Phase Nodes */}
            <div className="grid grid-cols-5 gap-4">
              {phases.map((phase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Phase Node */}
                  <motion.button
                    onClick={() => setActivePhase(index)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center text-white font-bold text-2xl font-general shadow-lg transition-all duration-300 cursor-pointer select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 ${
                      activePhase === index
                        ? `bg-${phase.color} shadow-ie-glow scale-110`
                        : `bg-${phase.color} hover:scale-105`
                    }`}
                  >
                    {phase.letter}
                    
                    {/* Active indicator */}
                    {activePhase === index && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -inset-2 rounded-full border-2 border-white/50"
                      />
                    )}
                  </motion.button>

                  {/* Phase Info */}
                  <div className="text-center">
                    <h3 className="text-lg font-bold font-general text-ie-gray-800 mb-2">
                      {phase.name}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {phase.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Active Phase Details */}
        <motion.div
          key={activePhase}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-16"
        >
          <div className="bg-white rounded-2xl p-8 shadow-ie-card">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              {/* Phase Details */}
              <div>
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`w-16 h-16 bg-${phases[activePhase].color} rounded-xl flex items-center justify-center`}>
                    {React.createElement(phases[activePhase].icon, { className: "w-8 h-8 text-white" })}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-general text-ie-gray-800">
                      {phases[activePhase].name}
                    </h3>
                    <p className="text-slate-600">
                      {phases[activePhase].description}
                    </p>
                  </div>
                </div>

                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  {phases[activePhase].details}
                </p>

                <div>
                  <h4 className="text-lg font-semibold font-general text-ie-gray-800 mb-4">
                    Key Deliverables:
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {phases[activePhase].deliverables.map((deliverable, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-ie-gradient rounded-full mr-3"></div>
                        <span className="text-slate-600 text-sm">{deliverable}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Visual Element */}
              <div className="flex justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className={`w-48 h-48 bg-gradient-to-br from-${phases[activePhase].color} to-${phases[activePhase].color}-light rounded-full flex items-center justify-center shadow-ie-glow`}
                >
                  {React.createElement(phases[activePhase].icon, { className: "w-16 h-16 text-white" })}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-ie-gradient rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold font-general mb-4">
              Want the full methodology?
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Download our comprehensive SCALE Playbook with detailed processes, templates, and best practices.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-4 bg-white text-ie-blue font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer select-none"
            >
              <Download className="mr-2 w-5 h-5" />
              <span className="select-none">Request the SCALE Playbook PDF</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ScaleFramework
