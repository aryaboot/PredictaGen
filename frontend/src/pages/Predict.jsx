import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { predict } from '../api'

const Predict = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    father_disease: '',
    father_risk: 50,
    mother_disease: '',
    mother_risk: 50,
    inheritance_type: 'dominant'
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('risk') ? parseFloat(value) : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const response = await predict({
        father_disease: formData.father_disease,
        father_risk: formData.father_risk,
        mother_disease: formData.mother_disease,
        mother_risk: formData.mother_risk,
        inheritance_type: formData.inheritance_type
      })

      // Navigate to results page with data
      navigate('/result', { state: { 
        prediction: response,
        input: formData
      }})
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Genetic Risk Prediction</h1>
          <p className="text-gray-600">Enter parental health data to calculate child's genetic disorder risk</p>
        </div>

        {/* Form Card */}
        <div className="card shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-danger-50 border border-danger-200 text-danger-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            {/* Father's Information */}
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">👨 Father's Information</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Disease Name
                  </label>
                  <input
                    type="text"
                    name="father_disease"
                    value={formData.father_disease}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g., Type 2 Diabetes"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Risk Percentage: {formData.father_risk}%
                  </label>
                  <input
                    type="range"
                    name="father_risk"
                    min="0"
                    max="100"
                    value={formData.father_risk}
                    onChange={handleChange}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mother's Information */}
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">👩 Mother's Information</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Disease Name
                  </label>
                  <input
                    type="text"
                    name="mother_disease"
                    value={formData.mother_disease}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g., Hypertension"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Risk Percentage: {formData.mother_risk}%
                  </label>
                  <input
                    type="range"
                    name="mother_risk"
                    min="0"
                    max="100"
                    value={formData.mother_risk}
                    onChange={handleChange}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Inheritance Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Inheritance Type
              </label>
              <select
                name="inheritance_type"
                value={formData.inheritance_type}
                onChange={handleChange}
                className="input-field"
              >
                <option value="dominant">Dominant</option>
                <option value="recessive">Recessive</option>
                <option value="polygenic">Polygenic</option>
              </select>
              <p className="text-sm text-gray-500 mt-2">
                {formData.inheritance_type === 'dominant' && 
                  "Dominant: Average of both parents' risks"}
                {formData.inheritance_type === 'recessive' && 
                  "Recessive: Product of both parents' risks"}
                {formData.inheritance_type === 'polygenic' && 
                  "Polygenic: Combined probability from both parents"}
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 btn-primary text-lg py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Calculating...' : 'Calculate Risk'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Predict

