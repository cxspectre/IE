'use client'

import { motion } from 'framer-motion'
import { 
  Code, 
  Database, 
  Cloud, 
  Settings, 
  Shield, 
  Zap,
  FileText,
  Type,
  Globe,
  Server,
  Github,
  BarChart3
} from 'lucide-react'

const Capabilities = () => {
  const categories = [
    {
      title: 'Development',
      icon: Code,
      color: 'ie-blue',
      technologies: [
        { name: 'Next.js', icon: Globe, description: 'React framework for production' },
        { name: 'React', icon: Code, description: 'UI library for modern apps' },
        { name: 'TypeScript', icon: Type, description: 'Type-safe JavaScript' },
      ]
    },
    {
      title: 'Content',
      icon: Database,
      color: 'ie-cyan',
      technologies: [
        { name: 'Sanity', icon: FileText, description: 'Headless CMS platform' },
        { name: 'MDX', icon: Database, description: 'Markdown with JSX components' },
      ]
    },
    {
      title: 'Cloud',
      icon: Cloud,
      color: 'ie-coral',
      technologies: [
        { name: 'Vercel', icon: Cloud, description: 'Frontend cloud platform' },
        { name: 'Azure', icon: Server, description: 'Microsoft cloud services' },
        { name: 'Cloudflare', icon: Shield, description: 'CDN and security' },
      ]
    },
    {
      title: 'Ops',
      icon: Settings,
      color: 'ie-violet',
      technologies: [
        { name: 'GitHub Actions', icon: Github, description: 'CI/CD automation' },
        { name: 'Posthog', icon: BarChart3, description: 'Product analytics' },
      ]
    },
    {
      title: 'Security',
      icon: Shield,
      color: 'green-500',
      technologies: [
        { name: 'SSO', icon: Shield, description: 'Single sign-on' },
        { name: 'CSP', icon: Shield, description: 'Content security policy' },
        { name: '2FA', icon: Shield, description: 'Two-factor authentication' },
      ]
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
            Tools that keep you{' '}
            <span className="bg-grad-text">
              ahead.
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We use cutting-edge technologies and proven tools to build solutions that scale with your business.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 min-h-[220px] hover:border-ie-blue/30 transition-all duration-300 hover:shadow-ie-card">
                {/* Category Header */}
                <div className="flex items-center gap-2 text-slate-800 font-semibold mb-6">
                  <div className={`w-12 h-12 bg-${category.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold font-general text-ie-gray-800">
                    {category.title}
                  </h3>
                </div>

                {/* Technologies */}
                <div className="space-y-4">
                  {category.technologies.map((tech, techIndex) => (
                    <motion.div
                      key={techIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: categoryIndex * 0.1 + techIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-3 p-3 bg-white/60 rounded-lg hover:bg-white/80 transition-colors duration-200"
                    >
                      <div className="w-8 h-8 bg-ie-gray-100 rounded-lg flex items-center justify-center">
                        <tech.icon className="w-4 h-4 text-ie-gray-600" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-ie-gray-800 text-sm">
                          {tech.name}
                        </div>
                        <div className="text-xs text-slate-600">
                          {tech.description}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Performance Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 relative z-10"
        >
          <div className="rounded-3xl bg-gradient-to-r from-sky-500 to-cyan-400 text-white p-8 md:p-10 shadow-lg">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-general">
                      Performance First
                    </h3>
                    <p className="text-white/90">
                      Every tool chosen for speed and reliability
                    </p>
                  </div>
                </div>
                
                <p className="text-white/90 text-lg leading-relaxed mb-6">
                  Our technology stack is optimized for performance, security, and scalability. 
                  We choose tools that deliver measurable results and grow with your business.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold font-general">99.9%</div>
                    <div className="text-white/80 text-sm">Uptime SLA</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold font-general">&lt; 1s</div>
                    <div className="text-white/80 text-sm">Load Time</div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="w-48 h-48 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm"
                >
                  <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center">
                    <Zap className="w-16 h-16 text-white" />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Capabilities
