import { useState, useEffect } from 'react'

const ResultModal = ({ correctCount, totalQuestions, onRestart }) => {
  const [showModal, setShowModal] = useState(false)
  const percentage = Math.round((correctCount / totalQuestions) * 100)

  useEffect(() => {
    setShowModal(true)
  }, [])

  const getMessage = () => {
    if (percentage === 100) return { emoji: '🏆', text: 'Xuất sắc! Bạn đã trả lời đúng tất cả!', color: 'from-yellow-400 to-orange-500' }
    if (percentage >= 80) return { emoji: '🎉', text: 'Tuyệt vời! Bạn làm rất tốt!', color: 'from-green-400 to-emerald-500' }
    if (percentage >= 60) return { emoji: '👍', text: 'Tốt lắm! Hãy tiếp tục cố gắng!', color: 'from-blue-400 to-cyan-500' }
    return { emoji: '💪', text: 'Đừng nản lòng! Hãy thử lại!', color: 'from-purple-400 to-pink-500' }
  }

  const message = getMessage()

  if (!showModal) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 animate-bounce-in">
        <div className="text-center">
          {/* Emoji */}
          <div className="text-7xl mb-4 animate-bounce-in" style={{ animationDelay: '0.2s' }}>
            {message.emoji}
          </div>

          {/* Title */}
          <h2 className="text-3xl font-bold text-gray-800 mb-4 animate-slide-down">
            Hoàn thành!
          </h2>

          {/* Score Circle */}
          <div className={`relative w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br ${message.color} flex items-center justify-center animate-bounce-in`} style={{ animationDelay: '0.4s' }}>
            <div className="absolute inset-0 rounded-full bg-white opacity-20 animate-pulse-slow"></div>
            <div className="text-center z-10">
              <div className="text-4xl font-bold text-white">{percentage}%</div>
              <div className="text-sm text-white opacity-90">{correctCount}/{totalQuestions}</div>
            </div>
          </div>

          {/* Message */}
          <p className={`text-xl font-semibold mb-6 bg-gradient-to-r ${message.color} bg-clip-text text-transparent animate-slide-up`}>
            {message.text}
          </p>

          {/* Restart Button */}
          <button
            onClick={onRestart}
            className="w-full px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 hover:from-indigo-700 hover:to-purple-700 animate-slide-up"
            style={{ animationDelay: '0.6s' }}
          >
            🔄 Làm lại từ đầu
          </button>
        </div>
      </div>
    </div>
  )
}

export default ResultModal

