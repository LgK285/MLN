import { useState, useEffect } from 'react'
import { theoryQuestions, questionCategories } from '../data/questions'

const TheoryPage = ({ categoryId }) => {
  const [questions, setQuestions] = useState([])
  const [expandedId, setExpandedId] = useState(null)
  const [expandAll, setExpandAll] = useState(false)

  useEffect(() => {
    if (categoryId && theoryQuestions[categoryId]) {
      setQuestions(theoryQuestions[categoryId])
      setExpandedId(null) // Reset expanded khi đổi category
      setExpandAll(false)
    }
  }, [categoryId])

  const category = questionCategories.find(cat => cat.id === categoryId)

  if (!categoryId || !questions.length) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <div className="text-6xl mb-4">🇻🇳</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">
          Chọn một chủ đề để bắt đầu học
        </h2>
        <p className="text-gray-500">
          Nhấp vào các mục trên header để xem câu hỏi và câu trả lời về Kinh tế Chính trị Việt Nam
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      {/* Category Header */}
      <div className="text-center mb-8 animate-fade-in">
        <div className="text-6xl mb-4 animate-bounce-in">{category.icon}</div>
        <h2 className="text-4xl font-bold text-gradient mb-2 animate-slide-down">
          {category.name}
        </h2>
        <p className="text-gray-600 text-lg animate-slide-up">
          {questions.length} câu hỏi lý thuyết
        </p>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {questions.map((item, index) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Question */}
            <button
              onClick={() => {
                if (expandAll) {
                  setExpandAll(false)
                  setExpandedId(null)
                } else {
                  setExpandedId(expandedId === item.id ? null : item.id)
                  setExpandAll(false)
                }
              }}
              className="w-full text-left p-6 flex items-center justify-between hover:bg-indigo-50 transition-colors duration-300"
            >
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <span className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 text-white flex items-center justify-center text-lg md:text-xl font-extrabold mr-3 shadow-md">
                    {index + 1}
                  </span>
                  <h3 className="text-xl font-semibold text-gray-800">
                    {item.question}
                  </h3>
                </div>
              </div>
              <div className={`ml-4 transform transition-transform duration-300 ${
                expandedId === item.id || expandAll ? 'rotate-180' : ''
              }`}>
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            {/* Answer */}
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                expandedId === item.id || expandAll ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="px-6 pb-6 pt-2 bg-gradient-to-br from-indigo-50 to-purple-50 border-t-2 border-indigo-100">
                <div className="flex items-start">
                  <span className="text-2xl mr-3">💡</span>
                  <p className="text-gray-700 text-lg leading-relaxed flex-1">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Expand All / Collapse All */}
      <div className="mt-8 text-center">
        <button
          onClick={() => {
            if (expandAll) {
              setExpandAll(false)
              setExpandedId(null)
            } else {
              setExpandAll(true)
              setExpandedId(null)
            }
          }}
          className="px-6 py-3 bg-white rounded-xl shadow-md hover:shadow-lg text-indigo-600 font-semibold transition-all duration-300 transform hover:scale-105"
        >
          {expandAll ? '📖 Thu gọn tất cả' : '📖 Mở rộng tất cả'}
        </button>
      </div>
    </div>
  )
}

export default TheoryPage

