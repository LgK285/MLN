import { useState, useEffect } from 'react'

const QuestionCard = ({ question, selectedAnswer, onAnswerSelect, showResult, isAnimating }) => {
  const [cardAnimation, setCardAnimation] = useState('animate-fade-in')

  useEffect(() => {
    setCardAnimation('animate-bounce-in')
    const timer = setTimeout(() => {
      setCardAnimation('animate-fade-in')
    }, 600)
    return () => clearTimeout(timer)
  }, [question.id])

  const getOptionStyle = (option) => {
    const isSelected = selectedAnswer === option.id
    const baseStyle = "relative p-6 rounded-2xl font-medium text-lg transition-all duration-500 transform cursor-pointer border-2 "
    
    if (!selectedAnswer) {
      return baseStyle + "bg-white border-gray-200 hover:border-indigo-400 hover:shadow-lg hover:scale-105 hover:bg-indigo-50"
    }
    
    if (isSelected) {
      if (option.isCorrect) {
        return baseStyle + "bg-green-100 border-green-500 shadow-lg scale-105 animate-pulse-slow"
      } else {
        return baseStyle + "bg-red-100 border-red-500 shadow-lg scale-105"
      }
    }
    
    if (option.isCorrect && showResult) {
      return baseStyle + "bg-green-50 border-green-300 shadow-md"
    }
    
    return baseStyle + "bg-gray-50 border-gray-200 opacity-60"
  }

  const getIcon = (option) => {
    if (!selectedAnswer) return null
    
    const isSelected = selectedAnswer === option.id
    
    if (isSelected && option.isCorrect) {
      return (
        <span className="absolute top-4 right-4 text-3xl animate-bounce-in">
          ✓
        </span>
      )
    }
    
    if (isSelected && !option.isCorrect) {
      return (
        <span className="absolute top-4 right-4 text-3xl animate-bounce-in">
          ✗
        </span>
      )
    }
    
    if (option.isCorrect && showResult) {
      return (
        <span className="absolute top-4 right-4 text-3xl animate-bounce-in">
          ✓
        </span>
      )
    }
    
    return null
  }

  return (
    <div className={`${cardAnimation} mb-6`}>
      <div className="bg-white rounded-3xl shadow-2xl p-8 card-shadow hover:card-shadow-hover transition-all duration-300">
        {/* Question */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 leading-relaxed animate-slide-down">
            {question.question}
          </h2>
        </div>

        {/* Answer Options */}
        <div className="space-y-4">
          {question.options.map((option, index) => (
            <div
              key={option.id}
              onClick={() => onAnswerSelect(option.id)}
              className={getOptionStyle(option)}
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl mr-4 transition-all duration-300 ${
                  selectedAnswer === option.id
                    ? option.isCorrect
                      ? 'bg-green-500 text-white'
                      : 'bg-red-500 text-white'
                    : 'bg-indigo-100 text-indigo-600'
                }`}>
                  {option.id.toUpperCase()}
                </div>
                <span className={`flex-1 ${
                  selectedAnswer === option.id
                    ? option.isCorrect
                      ? 'text-green-800 font-semibold'
                      : 'text-red-800 font-semibold'
                    : 'text-gray-700'
                }`}>
                  {option.text}
                </span>
              </div>
              {getIcon(option)}
            </div>
          ))}
        </div>

        {/* Result Message */}
        {showResult && selectedAnswer && (
          <div className={`mt-6 p-4 rounded-xl animate-slide-up ${
            question.options.find(opt => opt.id === selectedAnswer)?.isCorrect
              ? 'bg-green-50 border-2 border-green-200'
              : 'bg-red-50 border-2 border-red-200'
          }`}>
            <p className={`text-center font-semibold text-lg ${
              question.options.find(opt => opt.id === selectedAnswer)?.isCorrect
                ? 'text-green-700'
                : 'text-red-700'
            }`}>
              {question.options.find(opt => opt.id === selectedAnswer)?.isCorrect
                ? '🎉 Chúc mừng! Bạn đã trả lời đúng!'
                : '❌ Rất tiếc! Câu trả lời đúng là: ' + question.options.find(opt => opt.isCorrect)?.text
              }
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default QuestionCard

