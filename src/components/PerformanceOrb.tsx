'use client'

import { motion } from 'framer-motion'

const PerformanceOrb = () => {
  const scaleColors = [
    '#2A7FFF', // IE Blue - Scope
    '#18C8D8', // IE Cyan - Concept
    '#FF6B6B', // Coral - Assemble
    '#8B5CF6', // Violet - Launch
    '#10B981', // Green - Enhance
  ]

  return (
    <div className="relative w-80 h-80 mx-auto">
      {/* Main Orb */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute inset-0 w-full h-full"
      >
        {/* Outer Ring */}
        <div className="absolute inset-0 w-full h-full rounded-full border-2 border-ie-gray-200/30"></div>
        
        {/* SCALE Arcs */}
        {scaleColors.map((color, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: index * 0.2,
              duration: 0.8,
              ease: 'easeOut',
            }}
            className="absolute inset-0 w-full h-full"
            style={{
              transform: `rotate(${index * 72}deg)`,
            }}
          >
            <div
              className="absolute top-0 left-1/2 w-1 h-20 rounded-full transform -translate-x-1/2"
              style={{
                background: `linear-gradient(to bottom, ${color}, transparent)`,
                boxShadow: `0 0 20px ${color}40`,
              }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Inner Glow */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-8 w-64 h-64 bg-ie-gradient rounded-full opacity-30 blur-xl"
      />

      {/* Center Core */}
      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute inset-16 w-48 h-48 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 flex items-center justify-center"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-24 h-24 bg-ie-gradient rounded-full flex items-center justify-center shadow-ie-glow"
        >
          <span className="text-white font-bold text-2xl font-general">IE</span>
        </motion.div>
      </motion.div>

      {/* Floating Particles */}
      {[...Array(8)].map((_, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            x: [0, Math.cos(index * 45 * Math.PI / 180) * 60],
            y: [0, Math.sin(index * 45 * Math.PI / 180) * 60],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: index * 0.5,
            ease: 'easeInOut',
          }}
          className="absolute top-1/2 left-1/2 w-2 h-2 bg-ie-cyan rounded-full"
          style={{
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
    </div>
  )
}

export default PerformanceOrb

