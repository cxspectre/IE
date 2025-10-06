'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { MapPin, Phone, Mail, Send, Calendar } from 'lucide-react'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  projectType: z.string().optional(),
})

type ContactFormData = z.infer<typeof contactSchema>

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // TODO: Implement actual form submission
      console.log('Form data:', data)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setSubmitStatus('success')
      reset()
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const projectTypes = [
    'Website Development',
    'Mobile App',
    'Microsoft 365 Setup',
    'Performance Optimization',
    'Consulting',
    'Other',
  ]

  return (
    <section id="contact" className="py-24 lg:py-32 bg-white">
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
            Start your next{' '}
            <span className="bg-grad-text">
              project.
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Ready to transform your digital presence? Let&apos;s discuss your project and create something amazing together.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="bg-ie-base rounded-2xl p-8 max-w-[560px]">
              <h3 className="text-2xl font-bold font-general text-ie-gray-800 mb-6">
                Get in touch
              </h3>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-ie-gray-700 mb-2">
                    Name *
                  </label>
                  <input
                    {...register('name')}
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-xl border-slate-300 bg-white focus:ring-2 focus:ring-sky-500 transition-colors duration-200"
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-ie-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-xl border-slate-300 bg-white focus:ring-2 focus:ring-sky-500 transition-colors duration-200"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                  )}
                </div>

                {/* Project Type */}
                <div>
                  <label htmlFor="projectType" className="block text-sm font-medium text-ie-gray-700 mb-2">
                    Project Type
                  </label>
                  <select
                    {...register('projectType')}
                    id="projectType"
                    className="w-full px-4 py-3 rounded-xl border-slate-300 bg-white focus:ring-2 focus:ring-sky-500 transition-colors duration-200"
                  >
                    <option value="">Select a project type</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-ie-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    {...register('message')}
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border-slate-300 bg-white focus:ring-2 focus:ring-sky-500 transition-colors duration-200 resize-none"
                    placeholder="Tell us about your project..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-4 inline-flex items-center rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-3 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </motion.button>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800"
                  >
                    Thank you! Your message has been sent successfully. We&apos;ll get back to you within 24 hours.
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800"
                  >
                    Sorry, there was an error sending your message. Please try again or contact us directly.
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Details */}
            <div className="bg-gradient-to-r from-sky-500/90 to-cyan-400/90 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold font-general mb-6">
                Let&apos;s talk
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Location</h4>
                    <p className="text-white/90">Brussels, Belgium</p>
                    <p className="text-white/80 text-sm">Remote-first across EU</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Phone</h4>
                    <p className="text-white/90">+32 XXX XXX XXX</p>
                    <p className="text-white/80 text-sm">Mon-Fri, 9AM-6PM CET</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <p className="text-white/90">hello@ie-global.com</p>
                    <p className="text-white/80 text-sm">We respond within 24h</p>
                  </div>
                </div>
              </div>
            </div>

            {/* About Snapshot */}
            <div className="bg-ie-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold font-general text-ie-gray-800 mb-6">
                Who we are
              </h3>
              
              <div className="space-y-4">
                <p className="text-slate-600 leading-relaxed">
                  Founded in 2020, IE Global is a remote-first digital agency specializing in 
                  high-performance web applications, mobile apps, and Microsoft 365 solutions.
                </p>
                
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold font-general text-ie-gray-800">2020</div>
                    <div className="text-sm text-slate-600">Founded</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold font-general text-ie-gray-800">EU</div>
                    <div className="text-sm text-slate-600">Remote-first</div>
                  </div>
                </div>

                <div className="pt-4">
                  <p className="text-sm text-slate-600 mb-4">
                    Security-cleared for regulated clients
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full px-6 py-3 border-2 border-ie-cyan text-ie-cyan font-semibold rounded-lg hover:bg-ie-cyan hover:text-white transition-all duration-200 cursor-pointer select-none"
                  >
                    <span className="select-none">Meet the team</span>
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-6 bg-white border border-ie-gray-200 rounded-xl hover:border-ie-blue/30 hover:shadow-ie-card transition-all duration-200 text-center cursor-pointer select-none"
              >
                <Calendar className="w-8 h-8 text-ie-blue mx-auto mb-3" />
                <div className="font-semibold text-ie-gray-800 select-none">Book a Call</div>
                <div className="text-sm text-slate-600 select-none">30 min consultation</div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-6 bg-white border border-ie-gray-200 rounded-xl hover:border-ie-cyan/30 hover:shadow-ie-card transition-all duration-200 text-center cursor-pointer select-none"
              >
                <Send className="w-8 h-8 text-ie-cyan mx-auto mb-3" />
                <div className="font-semibold text-ie-gray-800 select-none">Quick Quote</div>
                <div className="text-sm text-slate-600 select-none">Get pricing fast</div>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
