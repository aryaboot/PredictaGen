import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { generatePDF } from '../utils/pdfGenerator'
import RiskGauge from '../components/RiskGauge'

const Result = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [prediction, setPrediction] = useState(null)
  const [input, setInput] = useState(null)

  useEffect(() => {
    if (location.state?.prediction && location.state?.input) {
      setPrediction(location.state.prediction)
      setInput(location.state.input)
    } else {
      navigate('/predict')
    }
  }, [location, navigate])

  const handleDownloadPDF = () => {
    generatePDF(prediction, input)
  }

  if (!prediction || !input) {
    return <div>Loading...</div>
  }

  const chartData = [
    { name: 'Father', Risk: prediction.father_risk, fill: '#3b82f6' },
    { name: 'Mother', Risk: prediction.mother_risk, fill: '#ec4899' },
    { name: 'Child (Predicted)', Risk: prediction.child_risk, fill: '#10b981' }
  ]

  const getRiskColor = (level) => {
    switch(level) {
      case 'Low': return 'text-green-600 bg-green-100'
      case 'Moderate': return 'text-yellow-600 bg-yellow-100'
      case 'High': return 'text-orange-600 bg-orange-100'
      case 'Very High': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Prediction Results</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Main Results Card */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Risk Summary</h2>
            
            {/* Child Risk */}
            <div className="text-center mb-6">
              <div className="text-5xl font-bold text-primary-600 mb-2">
                {prediction.child_risk.toFixed(1)}%
              </div>
              <p className="text-gray-600">Child's Predicted Risk</p>
            </div>

            {/* Risk Category */}
            <div className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 ${getRiskColor(prediction.risk_level)}`}>
              {prediction.risk_level} Risk
            </div>

            {/* Risk Gauge */}
            <RiskGauge value={prediction.child_risk} />

            {/* Input Data */}
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between p-2 bg-blue-50 rounded">
                <span className="font-medium">Father Risk:</span>
                <span className="font-semibold">{prediction.father_risk}%</span>
              </div>
              <div className="flex justify-between p-2 bg-pink-50 rounded">
                <span className="font-medium">Mother Risk:</span>
                <span className="font-semibold">{prediction.mother_risk}%</span>
              </div>
              <div className="flex justify-between p-2 bg-gray-50 rounded">
                <span className="font-medium">Inheritance Type:</span>
                <span className="font-semibold capitalize">{prediction.inheritance_type}</span>
              </div>
            </div>
          </div>

          {/* Recommendation Card */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-4">Recommendation</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 leading-relaxed">
                {prediction.recommendation}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-3">
              <button
                onClick={handleDownloadPDF}
                className="w-full btn-primary"
              >
                📄 Download Report as PDF
              </button>
              <button
                onClick={() => navigate('/predict')}
                className="w-full btn-secondary"
              >
                🔄 Try Another Prediction
              </button>
              <button
                onClick={() => navigate('/')}
                className="w-full bg-white border border-gray-300 hover:bg-gray-50 font-semibold py-2 px-6 rounded-lg transition-colors duration-200"
              >
                🏠 Back to Home
              </button>
            </div>
          </div>
        </div>

        {/* Chart Section */}
        <div className="card mt-6">
          <h2 className="text-2xl font-bold mb-6">Risk Comparison</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} label={{ value: 'Risk Percentage (%)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="Risk" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
          <p className="text-sm text-gray-800">
            <strong className="text-yellow-800">⚠️ Important:</strong> These predictions are estimates based on simplified genetic models. 
            This tool is for educational purposes only and should not be used as a substitute for professional medical advice. 
            Always consult with healthcare professionals for medical decisions.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Result

