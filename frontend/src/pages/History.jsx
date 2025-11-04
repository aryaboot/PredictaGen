import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getPredictionHistory } from '../api'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const History = () => {
  const [predictions, setPredictions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      const data = await getPredictionHistory()
      setPredictions(data)
    } catch (err) {
      setError('Failed to load prediction history')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">Loading your prediction history...</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="card">
            <p className="text-danger-600">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  const chartData = predictions.slice(0, 10).map(p => ({
    date: new Date(p.created_at).toLocaleDateString(),
    risk: p.child_risk
  }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Prediction History</h1>
          <Link to="/predict" className="btn-primary">
            + New Prediction
          </Link>
        </div>

        {predictions.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-6xl mb-4">📊</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Predictions Yet</h2>
            <p className="text-gray-600 mb-6">Start making predictions to see your history here</p>
            <Link to="/predict" className="btn-primary">
              Make Your First Prediction
            </Link>
          </div>
        ) : (
          <>
            {/* Statistics */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <div className="text-3xl font-bold">{predictions.length}</div>
                <div className="text-blue-100">Total Predictions</div>
              </div>
              <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
                <div className="text-3xl font-bold">
                  {predictions.length > 0 ? 
                    (predictions.reduce((acc, p) => acc + p.child_risk, 0) / predictions.length).toFixed(1) : 0}%
                </div>
                <div className="text-green-100">Average Risk</div>
              </div>
              <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <div className="text-3xl font-bold">
                  {predictions.filter(p => p.risk_level === 'High' || p.risk_level === 'Very High').length}
                </div>
                <div className="text-purple-100">High Risk Predictions</div>
              </div>
            </div>

            {/* Chart */}
            {chartData.length > 0 && (
              <div className="card mb-8">
                <h2 className="text-2xl font-bold mb-6">Risk Trend</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="risk" stroke="#0ea5e9" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Predictions List */}
            <div className="space-y-4">
              {predictions.map((prediction) => (
                <div key={prediction.id} className="card hover:shadow-xl transition-shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-3">
                        <span className="text-2xl font-bold text-primary-600">
                          {prediction.child_risk.toFixed(1)}%
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          prediction.risk_level === 'Low' ? 'bg-green-100 text-green-700' :
                          prediction.risk_level === 'Moderate' ? 'bg-yellow-100 text-yellow-700' :
                          prediction.risk_level === 'High' ? 'bg-orange-100 text-orange-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {prediction.risk_level}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p><strong>Father:</strong> {prediction.father_disease} ({prediction.father_risk}%)</p>
                        <p><strong>Mother:</strong> {prediction.mother_disease} ({prediction.mother_risk}%)</p>
                        <p><strong>Type:</strong> {prediction.inheritance_type}</p>
                        <p className="text-xs text-gray-400">
                          {new Date(prediction.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default History

