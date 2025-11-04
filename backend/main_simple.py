from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, field_validator
from typing import Literal

# Initialize FastAPI app
app = FastAPI(
    title="PredictaGen API",
    description="Genetic Disorder Risk Predictor - Educational Tool",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response Models
class PredictionRequest(BaseModel):
    father_disease: str
    father_risk: float
    mother_disease: str
    mother_risk: float
    inheritance_type: Literal["dominant", "recessive", "polygenic"]
    
    @field_validator('father_risk', 'mother_risk')
    @classmethod
    def validate_risk(cls, v):
        if not 0 <= v <= 100:
            raise ValueError('Risk must be between 0 and 100')
        return v

class PredictionResponse(BaseModel):
    father_risk: float
    mother_risk: float
    inheritance_type: str
    child_risk: float
    risk_level: str
    recommendation: str

def calculate_child_risk(father_risk: float, mother_risk: float, inheritance_type: str) -> float:
    """Calculate child's genetic disorder risk"""
    father_risk_dec = father_risk / 100
    mother_risk_dec = mother_risk / 100
    
    if inheritance_type == "dominant":
        child_risk = (father_risk_dec + mother_risk_dec) / 2
    elif inheritance_type == "recessive":
        child_risk = father_risk_dec * mother_risk_dec
    else:  # polygenic
        child_risk = 1 - (1 - father_risk_dec) * (1 - mother_risk_dec)
    
    return round(child_risk * 100, 2)

def get_risk_category(child_risk: float) -> str:
    """Determine risk category"""
    if child_risk <= 20:
        return "Low"
    elif child_risk <= 50:
        return "Moderate"
    elif child_risk <= 80:
        return "High"
    else:
        return "Very High"

def get_recommendation(risk_level: str) -> str:
    """Get recommendation based on risk level"""
    recommendations = {
        "Low": "Maintain a healthy lifestyle with regular exercise and balanced diet.",
        "Moderate": "Regular screening and monitoring is advised. Consult your physician.",
        "High": "Consult a genetic specialist. Follow preventive measures and screening schedule.",
        "Very High": "Immediate genetic counseling recommended. Work with specialists on a comprehensive plan."
    }
    return recommendations.get(risk_level, "Consult with healthcare professionals.")

@app.get("/")
def root():
    return {
        "message": "Welcome to PredictaGen API",
        "version": "1.0.0",
        "docs": "/docs",
        "note": "Using simple mode (no database)"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/api/predict", response_model=PredictionResponse)
def predict_risk(prediction: PredictionRequest):
    """Predict child's genetic disorder risk"""
    child_risk = calculate_child_risk(
        prediction.father_risk,
        prediction.mother_risk,
        prediction.inheritance_type
    )
    risk_level = get_risk_category(child_risk)
    recommendation = get_recommendation(risk_level)
    
    return PredictionResponse(
        father_risk=prediction.father_risk,
        mother_risk=prediction.mother_risk,
        inheritance_type=prediction.inheritance_type,
        child_risk=child_risk,
        risk_level=risk_level,
        recommendation=recommendation
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

