import { useState } from 'react'
import Header from './components/Header'
import TheoryPage from './components/TheoryPage'
import HomePage from './components/HomePage'
import { questionCategories } from './data/questions'

function App() {
  const defaultCategory = questionCategories[0]?.id || null
  const [activePage, setActivePage] = useState('home') // 'home' | 'theory'
  const [activeCategory, setActiveCategory] = useState(defaultCategory)

  const navigateToPage = (page) => {
    setActivePage(page)
    if (page === 'theory' && !activeCategory && defaultCategory) {
      setActiveCategory(defaultCategory)
    }
    if (page !== 'theory') {
      setActiveCategory(null)
    }
  }

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId)
    setActivePage('theory')
  }

  return (
    <div className="min-h-screen">
      <Header
        activePage={activePage}
        activeCategory={activeCategory}
        onPageChange={navigateToPage}
        onCategoryChange={handleCategoryChange}
      />
      <main className="py-8">
        {activePage === 'home' && (
          <HomePage onSelectCategory={handleCategoryChange} />
        )}
        {activePage === 'theory' && (
          <TheoryPage categoryId={activeCategory} />
        )}
      </main>
    </div>
  )
}

export default App

