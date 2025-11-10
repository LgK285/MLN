import { useState, useEffect } from 'react'
import QuestionCard from './QuestionCard'
import ProgressBar from './ProgressBar'
import ResultModal from './ResultModal'
import { practiceQuestions } from '../data/questions'

const PracticePage = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [answers, setAnswers] = useState([])
  const [isAnimating, setIsAnimating] = useState(false)

  const currentQuestion = practiceQuestions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / practiceQuestions.length) * 100

  const handleAnswerSelect = (optionId) => {
    if (selectedAnswer || isAnimating) return
    
    setSelectedAnswer(optionId)
    setIsAnimating(true)
    
    const selectedOption = currentQuestion.options.find(opt => opt.id === optionId)
    const isCorrect = selectedOption?.isCorrect || false
    
    setAnswers([...answers, {
      questionId: currentQuestion.id,
      selectedAnswer: optionId,
      isCorrect
    }])

    // Hiển thị kết quả sau 1.5 giây
    setTimeout(() => {
      setShowResult(true)
    }, 1500)
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < practiceQuestions.length - 1) {
      setIsAnimating(false)
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    }
  }

  const handleRestart = () => {
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setAnswers([])
    setIsAnimating(false)
  }

  const correctCount = answers.filter(a => a.isCorrect).length
  const isLastQuestion = currentQuestionIndex === practiceQuestions.length - 1

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-5xl font-bold text-gradient mb-2 animate-slide-down">
            ✏️ Ôn Tập
          </h1>
          <p className="text-gray-600 text-lg animate-slide-up">
            Kiểm tra kiến thức của bạn về Kinh tế Chính trị Việt Nam với các câu hỏi trắc nghiệm
          </p>
        </div>

        {/* Progress Bar */}
        <ProgressBar progress={progress} />

        {/* Question Counter */}
        <div className="text-center mb-6 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-white rounded-full shadow-md text-indigo-600 font-semibold">
            Câu hỏi {currentQuestionIndex + 1} / {practiceQuestions.length}
          </span>
        </div>

        {/* Question Card */}
        <QuestionCard
          question={currentQuestion}
          selectedAnswer={selectedAnswer}
          onAnswerSelect={handleAnswerSelect}
          showResult={showResult}
          isAnimating={isAnimating}
        />

        {/* Navigation Buttons */}
        {showResult && (
          <div className="mt-8 flex justify-center gap-4 animate-bounce-in">
            {!isLastQuestion ? (
              <button
                onClick={handleNextQuestion}
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 hover:from-indigo-700 hover:to-purple-700"
              >
                Câu hỏi tiếp theo →
              </button>
            ) : (
              <ResultModal
                correctCount={correctCount}
                totalQuestions={practiceQuestions.length}
                onRestart={handleRestart}
              />
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default PracticePage

