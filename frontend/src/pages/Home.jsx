import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-success-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-success-600">
              PredictaGen
            </span>
          </h1>
          
          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            An educational genetic disorder risk prediction tool based on Mendelian genetics
          </p>
          
          {/* CTA Button */}
          <Link
            to="/predict"
            className="inline-block btn-primary text-lg px-8 py-3 mb-12 transform transition-all hover:scale-105"
          >
            Start Prediction
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <FeatureCard
            icon="🧬"
            title="Genetic Modeling"
            description="Uses Mendelian inheritance patterns to calculate genetic disorder risks"
          />
          <FeatureCard
            icon="📊"
            title="Visual Analysis"
            description="Interactive charts and graphs to visualize risk predictions"
          />
          <FeatureCard
            icon="📄"
            title="PDF Reports"
            description="Download detailed prediction reports in PDF format"
          />
        </div>

        {/* How It Works */}
        <div className="mt-20 card max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Step number="1" title="Enter Parental Data" description="Input father and mother disease risks and inheritance type" />
            <Step number="2" title="Calculate Risk" description="Our algorithm calculates child's risk using genetic principles" />
            <Step number="3" title="Get Insights" description="Receive risk category, recommendations, and downloadable report" />
          </div>
        </div>

        {/* Important Note */}
        <div className="mt-12 max-w-3xl mx-auto bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
          <p className="text-gray-800">
            <strong className="text-yellow-800">⚠️ Educational Use Only:</strong> PredictaGen is designed for educational purposes 
            and is not a medical diagnostic tool. Always consult healthcare professionals for medical advice.
          </p>
        </div>

        {/* Inheritance Types */}
        <div className="mt-16 card max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Inheritance Types</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <InheritanceCard
              type="Dominant"
              description="Child's risk is the average of both parents' risks"
              examples="Huntington's disease, Marfan syndrome"
            />
            <InheritanceCard
              type="Recessive"
              description="Child's risk is the product of both parents' risks"
              examples="Cystic fibrosis, Sickle cell anemia"
            />
            <InheritanceCard
              type="Polygenic"
              description="Combined probability from both parents"
              examples="Type 2 diabetes, Hypertension"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

const FeatureCard = ({ icon, title, description }) => (
  <div className="card text-center transform transition-all hover:scale-105">
    <div className="text-5xl mb-4">{icon}</div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
)

const Step = ({ number, title, description }) => (
  <div className="text-center">
    <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
      {number}
    </div>
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-gray-600 text-sm">{description}</p>
  </div>
)

const InheritanceCard = ({ type, description, examples }) => (
  <div className="p-6 bg-gray-50 rounded-lg">
    <h3 className="text-lg font-semibold text-primary-600 mb-2">{type}</h3>
    <p className="text-sm text-gray-600 mb-3">{description}</p>
    <p className="text-xs text-gray-500 italic">{examples}</p>
  </div>
)

export default Home

