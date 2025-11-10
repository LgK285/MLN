import { useState, useMemo, useRef, useEffect } from 'react'
import { questionCategories, theoryQuestions } from '../data/questions'

const HomePage = ({ onSelectCategory }) => {
  const categories = questionCategories
  const [selectedCategory, setSelectedCategory] = useState(categories[0]?.id || null)
  const sectionRefs = useRef({})

  useEffect(() => {
    // Chuẩn bị refs cho tất cả category
    categories.forEach((c) => {
      if (!sectionRefs.current[c.id]) {
        sectionRefs.current[c.id] = null
      }
    })
  }, [categories])

  const selectedData = useMemo(() => {
    if (!selectedCategory) return []
    return theoryQuestions[selectedCategory] || []
  }, [selectedCategory])

  const scrollToCategory = (categoryId) => {
    const el = sectionRefs.current[categoryId]
    if (el) {
      const headerOffset = 90
      const rect = el.getBoundingClientRect()
      const offsetTop = window.pageYOffset + rect.top - headerOffset
      window.scrollTo({ top: offsetTop, behavior: 'smooth' })
    }
  }

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId)
    // Scroll xuống đúng phần
    // Dùng rAF để đảm bảo layout đã cập nhật trước khi scroll
    requestAnimationFrame(() => scrollToCategory(categoryId))
  }

  const handleExploreClick = () => {
    if (selectedCategory && onSelectCategory) {
      onSelectCategory(selectedCategory)
    }
  }

  return (
    <div className="relative min-h-[calc(100vh-6rem)] overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-100 via-emerald-100 to-amber-100" aria-hidden="true"></div>
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-200/70 rounded-full blur-3xl animate-pulse-slow" aria-hidden="true"></div>
      <div className="absolute bottom-0 -left-24 w-[28rem] h-[28rem] bg-sky-200/70 rounded-full blur-3xl animate-pulse" aria-hidden="true"></div>
      <div className="absolute top-1/2 left-1/2 w-[42rem] h-[42rem] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-amber-200/40 via-white/10 to-emerald-200/40 opacity-60 rounded-full blur-[140px]" aria-hidden="true"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 pb-16">
        {/* Hero Section */}
        <section className="pt-16 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 text-emerald-700 font-semibold shadow-sm mb-6 animate-fade-in">
            <span className="text-lg">📚</span>
            <span>Học liệu Kinh tế & Chính trị Việt Nam</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 leading-tight mb-4 animate-slide-down">
            Bài Học & Tài Liệu Chuyên Sâu <span className="text-gradient">Kinh Tế Chính Trị Việt Nam</span>
          </h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl animate-slide-up">
            Khám phá kiến thức nền tảng và chuyên sâu về kinh tế thị trường định hướng xã hội chủ nghĩa, hệ thống chính trị, chính sách phát triển và lịch sử hội nhập của Việt Nam với giao diện hiện đại, sống động.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-8 animate-bounce-in">
            <button
              onClick={handleExploreClick}
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Bắt đầu học theo chủ đề →
            </button>
            <a
              href="#chu-de"
              className="px-6 py-4 bg-white/80 text-emerald-600 font-semibold rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              Xem toàn bộ nội dung
            </a>
          </div>
        </section>

        {/* Stats */}
        <section className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fade-in">
          <div className="bg-white/80 backdrop-blur rounded-3xl p-6 shadow-xl border border-white/60">
            <p className="text-sm uppercase tracking-wide text-emerald-500 font-semibold">Chủ Đề</p>
            <p className="text-4xl font-bold text-gray-800 mt-3">{categories.length}</p>
            <p className="text-gray-500 mt-2">Khung kiến thức kinh tế chính trị trọng tâm</p>
          </div>
          <div className="bg-white/80 backdrop-blur rounded-3xl p-6 shadow-xl border border-white/60">
            <p className="text-sm uppercase tracking-wide text-emerald-500 font-semibold">Đề Mục</p>
            <p className="text-4xl font-bold text-gray-800 mt-3">{Object.values(theoryQuestions).reduce((total, arr) => total + arr.length, 0)}</p>
            <p className="text-gray-500 mt-2">Tổng hợp lí thuyết theo từng mục </p>
          </div>
          <div className="bg-white/80 backdrop-blur rounded-3xl p-6 shadow- xl border border-white/60">
            <p className="text-sm uppercase tracking-wide text-emerald-500 font-semibold">Chuyên sâu</p>
            <p className="text-4xl font-bold text-gray-800 mt-3">100%</p>
            <p className="text-gray-500 mt-2">Nội dung bám sát chương trình kinh tế chính trị</p>
          </div>
        </section>

        {/* Category Tabs */}
        <section id="chu-de" className="mt-16">
          <div className="flex flex-wrap justify-center md:justify-start gap-3 animate-slide-up">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`px-5 py-3 rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-xl backdrop-blur flex items-center gap-2 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white scale-105'
                    : 'bg-white/80 text-emerald-600 hover:bg-emerald-100'
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </section>

        {/* Questions Sections */}
        <section className="mt-12 space-y-10 animate-fade-in">
          {categories.map((category) => (
            <div
              key={category.id}
              ref={(el) => (sectionRefs.current[category.id] = el)}
              className={`rounded-3xl shadow-2xl overflow-hidden border border-white/60 transition-all duration-500 ${
                selectedCategory === category.id ? 'ring-4 ring-emerald-300/60' : 'opacity-80 hover:opacity-100'
              }`}
            >
              <div className="p-8 bg-gradient-to-r from-white/90 via-white/70 to-white/80 backdrop-blur">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-600 font-semibold">
                      <span className="text-xl">{category.icon}</span>
                      {category.name}
                    </span>
                    <h2 className="text-3xl font-bold text-gray-800 mt-4">
                      Tổng quan & nội dung trọng tâm
                    </h2>
                    <p className="text-gray-600 mt-3 max-w-2xl">
                      Khám phá các khái niệm, nguyên tắc và chính sách quan trọng trong lĩnh vực {category.name.toLowerCase()}.
                    </p>
                  </div>
                  <button
                    onClick={() => onSelectCategory && onSelectCategory(category.id)}
                    className="self-start px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-sky-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Học chi tiết chủ đề này →
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 bg-white/90 backdrop-blur">
                {(theoryQuestions[category.id] || []).map((item, index) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-white via-emerald-50/60 to-white shadow-lg hover:shadow-2xl transition-all duration-300 p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 text-white flex items-center justify-center text-lg md:text-xl font-extrabold shadow-md">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">
                          {item.question}
                        </h3>
                        <p className="text-gray-600 mt-3 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}

export default HomePage
