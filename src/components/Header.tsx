'use client'

import { useState, useEffect } from 'react'
import { Search, Menu, X, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'SCALE', href: '#scale' },
    { name: 'About', href: '#about' },
    { name: 'Insights', href: '#insights' },
    { name: 'Contact', href: '#contact' },
  ]

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement AI search functionality
    console.log('Search query:', searchQuery)
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-ie-gray-200'
          : 'bg-white/50 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[auto,1fr,auto] items-center gap-4 h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <motion.a
              href="#home"
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 cursor-pointer select-none"
            >
              <div className="w-8 h-8 bg-ie-gradient rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-lg font-general select-none">IE</span>
              </div>
              <span className="text-xl font-bold text-ie-gray-800 font-general hidden sm:block select-none">
                IE Global
              </span>
            </motion.a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center justify-center space-x-8">
            {navigation.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                whileHover={{ y: -2 }}
                className="text-ie-gray-600 hover:text-ie-blue font-medium transition-colors duration-200 relative group cursor-pointer select-none"
              >
                <span className="select-none">{item.name}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-ie-gradient transition-all duration-200 group-hover:w-full"></span>
              </motion.a>
            ))}
          </nav>

          {/* AI Search Bar */}
          <div className="hidden md:flex items-center">
            <form onSubmit={handleSearch} className="relative">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ask IE Global..."
                  className="w-72 md:w-96 flex-shrink-0 pl-4 pr-12 py-2 bg-white/90 backdrop-blur-sm border border-ie-gray-200 rounded-full text-ie-gray-700 placeholder-ie-gray-400 focus:outline-none focus:ring-2 focus:ring-ie-blue/20 focus:border-ie-blue transition-all duration-200 shadow-sm"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 bg-ie-gradient rounded-full hover:shadow-ie-glow transition-all duration-200 cursor-pointer select-none"
                  aria-label="Search"
                >
                  <Sparkles className="w-4 h-4 text-white" />
                </button>
              </div>
            </form>
          </div>

          {/* Mobile Search Icon */}
          <div className="md:hidden flex items-center space-x-4">
            <button 
              className="p-2 text-ie-gray-600 hover:text-ie-blue transition-colors cursor-pointer select-none"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-ie-gray-600 hover:text-ie-blue transition-colors cursor-pointer select-none"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white/95 backdrop-blur-md border-t border-ie-gray-200 shadow-lg"
            >
              <div className="px-4 py-6 space-y-4">
                {/* Mobile Search */}
                <form onSubmit={handleSearch} className="relative">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Ask IE Global..."
                      className="w-full pl-4 pr-12 py-3 bg-ie-gray-50 border border-ie-gray-200 rounded-lg text-ie-gray-700 placeholder-ie-gray-400 focus:outline-none focus:ring-2 focus:ring-ie-blue/20 focus:border-ie-blue"
                    />
                    <button
                      type="submit"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-ie-gradient rounded-lg cursor-pointer select-none"
                      aria-label="Search"
                    >
                      <Sparkles className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </form>

                {/* Mobile Navigation Links */}
                <nav className="space-y-2">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-4 py-3 text-ie-gray-600 hover:text-ie-blue hover:bg-ie-gray-50 rounded-lg transition-colors duration-200 cursor-pointer select-none"
                    >
                      <span className="select-none">{item.name}</span>
                    </a>
                  ))}
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}

export default Header
