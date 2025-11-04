# PredictaGen - Professional Genetic Risk Assessment

PredictaGen is a professional-grade genetic disorder risk assessment platform that calculates the likelihood of a child inheriting certain genetic disorders based on parental health data using Mendelian genetics and probabilistic modeling.

## ⚠️ Important Medical Disclaimer

**PredictaGen is an educational and research tool designed for academic and professional development purposes.** This platform is **NOT intended for clinical diagnosis** or medical decision-making. All predictions are estimates based on simplified genetic models and should not replace professional medical consultation.

**Always consult qualified healthcare professionals for medical advice and genetic counseling.**

## 🚀 Features

- **Mendelian Inheritance Analysis**: Supports dominant, recessive, and polygenic inheritance patterns
- **Professional Risk Visualization**: Interactive charts and clinical-grade risk gauges
- **Clinical Report Generation**: Comprehensive PDF reports suitable for medical consultation
- **Assessment History**: Track and review previous genetic risk assessments
- **Professional Medical UI**: Clean, minimalist design suitable for healthcare environments

## 🛠️ Tech Stack

### Backend
- **FastAPI** (Python) - Modern, fast web framework
- **Uvicorn** - ASGI server
- **Simple Mode** - No database required for immediate testing

### Frontend
- **Pure HTML/CSS/JavaScript** - Lightweight, fast-loading interface
- **Tailwind CSS** - Professional styling framework
- **Axios** - HTTP client for API communication

## 📋 Prerequisites

- Python 3.9 or higher
- Modern web browser

## 🚀 Quick Start

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the server
python main_simple.py
```

Backend will run on: `http://localhost:8000`

### 2. Frontend Setup

```bash
# Navigate to project root
cd ..

# Start HTTP server
python -m http.server 5173
```

Frontend will run on: `http://localhost:5173/index.html`

## 📁 Simplified Project Structure

```
PredictaGen/
├── backend/
│   ├── main_simple.py          # FastAPI application (simple mode)
│   ├── requirements.txt        # Python dependencies
│   ├── env.example            # Environment variables template
│   └── venv/                  # Python virtual environment
├── frontend/                  # Empty directory (frontend served from root)
├── index.html                 # Main application interface
└── README.md                  # This file
```

## 🧬 How It Works

### Inheritance Types

1. **Autosomal Dominant**: Child's risk is the average of both parents' risks
   - Formula: `child_risk = (father_risk + mother_risk) / 2`

2. **Autosomal Recessive**: Child's risk is the product of both parents' risks
   - Formula: `child_risk = father_risk × mother_risk`

3. **Polygenic/Multifactorial**: Child's risk is calculated as combined probability
   - Formula: `child_risk = 1 - (1 - father_risk) × (1 - mother_risk)`

### Risk Categories

- **Low (0-20%)**: Maintain a healthy lifestyle
- **Moderate (21-50%)**: Regular screening advised
- **High (51-80%)**: Consult specialist and follow preventive plan
- **Very High (81-100%)**: Genetic counseling advised

## 🧪 Testing the Application

1. Start the backend: `cd backend && python main_simple.py`
2. Start the frontend: `python -m http.server 5173`
3. Visit `http://localhost:5173/index.html`
4. Click "Begin Assessment" and enter sample data
5. View results and download clinical report

## 📝 API Endpoints

- `GET /` - Welcome message
- `GET /health` - Health check
- `POST /api/predict` - Make genetic risk assessment
- `GET /docs` - Interactive API documentation

## 🎯 Sample Test Data

### Example Assessment
- **Father**: Type 2 Diabetes (30% risk)
- **Mother**: Hypertension (25% risk)
- **Inheritance**: Polygenic/Multifactorial
- **Result**: Child risk = 47.5% (Moderate risk)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Developer

Built with ❤️ for educational and research purposes.

---

**Remember**: PredictaGen is for educational purposes only. Always consult healthcare professionals for medical advice.

