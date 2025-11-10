import { useState } from 'react'
import { questionCategories } from '../data/questions'

const Header = ({ activePage, activeCategory, onPageChange, onCategoryChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const categories = questionCategories
  const mainNav = [
    { id: 'home', label: 'Trang chủ', icon: '🏠' },
    { id: 'theory', label: 'Bài học', icon: '📖' },
  ]

  const handleMainNavClick = (navId) => {
    onPageChange?.(navId)
    if (navId !== 'theory') {
      setIsMenuOpen(false)
    }
  }

  const handleCategorySelect = (categoryId) => {
    onCategoryChange?.(categoryId)
    setIsMenuOpen(false)
  }

  return (
    <header className="bg-white/90 backdrop-blur shadow-lg sticky top-0 z-40 animate-slide-down">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => handleMainNavClick('home')}
              className="text-2xl font-bold text-gradient hover:opacity-90 transition-opacity"
              aria-label="Quay về Trang chủ"
            >
              Mirai magic
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {mainNav.map((item) => (
              <button
                key={item.id}
                onClick={() => handleMainNavClick(item.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 flex items-center gap-2 ${
                  activePage === item.id
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg'
                    : 'text-gray-700 hover:bg-emerald-50 hover:text-emerald-600'
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-emerald-50 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Category Bar (Desktop) */}
        {activePage === 'theory' && (
          <div className="hidden md:flex items-center gap-2 pb-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategorySelect(category.id)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md'
                    : 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100'
                }`}
              >
                <span>{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        )}

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 space-y-2 animate-slide-down">
            {mainNav.map((item) => (
              <button
                key={item.id}
                onClick={() => handleMainNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                  activePage === item.id
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg'
                    : 'text-gray-700 hover:bg-emerald-50 hover:text-emerald-600'
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </button>
            ))}

            {activePage === 'theory' && (
              <div className="pt-3 border-t border-emerald-100">
                <p className="px-4 py-2 text-xs uppercase tracking-wide text-emerald-500 font-semibold">
                  Chủ đề bài học
                </p>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleCategorySelect(category.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                        activeCategory === category.id
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md'
                          : 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100'
                      }`}
                    >
                      <span>{category.icon}</span>
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header

