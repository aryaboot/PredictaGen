import { useState } from 'react'
import { getAllQuestions } from '../data/questions'

const AssessmentFlow = ({ onComplete, parentType = null }) => {
  const [selectedParent, setSelectedParent] = useState(parentType) // 'father' or 'mother'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [currentInheritanceType, setCurrentInheritanceType] = useState(null)
  
  const allQuestions = getAllQuestions()
  
  // Group questions by inheritance type
  const questionsByType = {
    dominant: allQuestions.filter(q => q.inheritanceType === 'dominant'),
    recessive: allQuestions.filter(q => q.inheritanceType === 'recessive'),
    polygenic: allQuestions.filter(q => q.inheritanceType === 'polygenic')
  }
  
  // Determine which inheritance type to show questions for
  const getCurrentQuestions = () => {
    if (!currentInheritanceType) {
      // Start with dominant, then recessive, then polygenic
      if (questionsByType.dominant.length > 0) {
        setCurrentInheritanceType('dominant')
        return questionsByType.dominant
      } else if (questionsByType.recessive.length > 0) {
        setCurrentInheritanceType('recessive')
        return questionsByType.recessive
      } else {
        setCurrentInheritanceType('polygenic')
        return questionsByType.polygenic
      }
    }
    
    return questionsByType[currentInheritanceType] || []
  }
  
  const currentQuestions = getCurrentQuestions()
  const currentQuestion = currentQuestions[currentQuestionIndex]
  
  // If parent not selected, show selection screen
  if (!selectedParent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-pink-50 p-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center space-y-6">
            <div className="text-6xl mb-4">🧬</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Start Assessment</h2>
            <p className="text-gray-600 mb-8">Select which parent to assess first</p>
            
            <div className="space-y-4">
              <button
                onClick={() => setSelectedParent('father')}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 px-6 rounded-2xl font-semibold text-lg hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg"
              >
                👨 Father
              </button>
              <button
                onClick={() => setSelectedParent('mother')}
                className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white py-4 px-6 rounded-2xl font-semibold text-lg hover:from-pink-600 hover:to-pink-700 transition-all transform hover:scale-105 shadow-lg"
              >
                👩 Mother
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  const handleAnswer = (answer) => {
    const newAnswers = {
      ...answers,
      [currentQuestion.id]: answer
    }
    setAnswers(newAnswers)
    
    // Move to next question
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      // Move to next inheritance type
      if (currentInheritanceType === 'dominant' && questionsByType.recessive.length > 0) {
        setCurrentInheritanceType('recessive')
        setCurrentQuestionIndex(0)
      } else if (currentInheritanceType === 'recessive' && questionsByType.polygenic.length > 0) {
        setCurrentInheritanceType('polygenic')
        setCurrentQuestionIndex(0)
      } else {
        // All questions answered
        handleComplete(newAnswers)
      }
    }
  }
  
  const handleComplete = (finalAnswers) => {
    onComplete({
      parentType: selectedParent,
      answers: finalAnswers,
      inheritanceType: currentInheritanceType
    })
  }
  
  const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100
  const totalProgress = calculateTotalProgress()
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">
              {selectedParent === 'father' ? '👨' : '👩'} {selectedParent.charAt(0).toUpperCase() + selectedParent.slice(1)}'s Assessment
            </span>
            <span className="text-sm font-medium text-gray-700">
              {Math.round(totalProgress)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${totalProgress}%` }}
            />
          </div>
        </div>
        
        {/* Question Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-6">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                {currentQuestion.inheritanceType?.toUpperCase()}
              </span>
              <span className="text-sm text-gray-500">
                {currentQuestionIndex + 1} / {currentQuestions.length}
              </span>
            </div>
            <div className="text-xs text-gray-500 mb-2">{currentQuestion.disease}</div>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-8 leading-relaxed">
            {currentQuestion.text}
          </h2>
          
          <div className="space-y-3">
            <button
              onClick={() => handleAnswer(true)}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-4 px-6 rounded-2xl font-semibold text-lg hover:from-green-600 hover:to-emerald-600 transition-all transform hover:scale-105 shadow-lg"
            >
              ✓ Yes
            </button>
            <button
              onClick={() => handleAnswer(false)}
              className="w-full bg-gradient-to-r from-gray-400 to-gray-500 text-white py-4 px-6 rounded-2xl font-semibold text-lg hover:from-gray-500 hover:to-gray-600 transition-all transform hover:scale-105 shadow-lg"
            >
              ✗ No
            </button>
          </div>
        </div>
        
        {/* Skip button */}
        <button
          onClick={() => handleAnswer(null)}
          className="text-sm text-gray-500 hover:text-gray-700 mx-auto block"
        >
          Skip this question
        </button>
      </div>
    </div>
  )
  
  function calculateTotalProgress() {
    const totalQuestions = allQuestions.length
    const answeredQuestions = Object.keys(answers).length
    const currentSectionProgress = (currentQuestionIndex + 1) / currentQuestions.length
    
    // Calculate progress across all inheritance types
    let baseProgress = 0
    if (currentInheritanceType === 'dominant') {
      baseProgress = 0
    } else if (currentInheritanceType === 'recessive') {
      baseProgress = questionsByType.dominant.length / totalQuestions * 100
    } else if (currentInheritanceType === 'polygenic') {
      baseProgress = (questionsByType.dominant.length + questionsByType.recessive.length) / totalQuestions * 100
    }
    
    const sectionProgress = (currentSectionProgress * currentQuestions.length) / totalQuestions * 100
    
    return Math.min(baseProgress + sectionProgress, 100)
  }
}

export default AssessmentFlow

