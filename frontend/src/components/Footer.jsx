const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-4">PredictaGen</h3>
            <p className="text-gray-400 text-sm">
              An educational tool for predicting genetic disorder risks based on parental health data.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="/predict" className="hover:text-white transition-colors">Start Prediction</a></li>
              <li><a href="/login" className="hover:text-white transition-colors">Login</a></li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Important Notice</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              <span className="font-semibold text-yellow-400">⚠️ Disclaimer:</span><br />
              PredictaGen is an educational tool and is not a medical diagnostic system. 
              All predictions are estimates and should not be used as a substitute for professional medical advice.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>&copy; 2024 PredictaGen. Built for educational purposes.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

