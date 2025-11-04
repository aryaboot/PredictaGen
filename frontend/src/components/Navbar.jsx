import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

const Navbar = ({ isAuthenticated, user, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    onLogout()
    navigate('/')
  }

  return (
    <nav className="bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">PG</span>
            </div>
            <span className="text-xl font-bold text-gray-800">PredictaGen</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary-600 transition-colors">
              Home
            </Link>
            <Link to="/predict" className="text-gray-700 hover:text-primary-600 transition-colors">
              Predict
            </Link>
            {isAuthenticated && (
              <Link to="/history" className="text-gray-700 hover:text-primary-600 transition-colors">
                History
              </Link>
            )}
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-600">Welcome, {user?.name}</span>
                <button
                  onClick={handleLogout}
                  className="btn-secondary text-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-gray-700 hover:text-primary-600 transition-colors">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-sm">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link to="/" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">Home</Link>
            <Link to="/predict" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">Predict</Link>
            {isAuthenticated && (
              <Link to="/history" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">History</Link>
            )}
            {isAuthenticated ? (
              <div className="px-4 py-2 border-t border-gray-200 pt-2 mt-2">
                <span className="block text-gray-600 mb-2">Welcome, {user?.name}</span>
                <button onClick={handleLogout} className="w-full btn-secondary text-sm">
                  Logout
                </button>
              </div>
            ) : (
              <div className="px-4 py-2 space-y-2">
                <Link to="/login" className="block text-gray-700 hover:bg-gray-100 rounded px-4 py-2">Login</Link>
                <Link to="/register" className="block btn-primary text-sm text-center">Sign Up</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar

