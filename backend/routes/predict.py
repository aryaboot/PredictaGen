from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import Prediction
from schemas import PredictionRequest, PredictionResponse, PredictionSummary

# Get current user dependency (import from auth router)
from routes.auth import get_current_user

router = APIRouter(prefix="/api", tags=["Prediction"])

def calculate_child_risk(father_risk: float, mother_risk: float, inheritance_type: str) -> float:
    """
    Calculate child's genetic disorder risk based on inheritance pattern
    
    Args:
        father_risk: Father's risk percentage (0-100)
        mother_risk: Mother's risk percentage (0-100)
        inheritance_type: Type of inheritance (dominant, recessive, polygenic)
    
    Returns:
        Child's risk percentage (0-100)
    """
    # Convert percentages to decimals for calculation
    father_risk_dec = father_risk / 100
    mother_risk_dec = mother_risk / 100
    
    if inheritance_type == "dominant":
        # Dominant: average of both parents
        child_risk = (father_risk_dec + mother_risk_dec) / 2
    elif inheritance_type == "recessive":
        # Recessive: product of both parents' risks
        child_risk = father_risk_dec * mother_risk_dec
    else:  # polygenic
        # Polygenic: combined probability (independent events)
        child_risk = 1 - (1 - father_risk_dec) * (1 - mother_risk_dec)
    
    return round(child_risk * 100, 2)

def get_risk_category(child_risk: float) -> str:
    """Determine risk category based on percentage"""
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

@router.post("/predict", response_model=PredictionSummary)
def predict_risk(prediction: PredictionRequest, db: Session = Depends(get_db)):
    """
    Predict child's genetic disorder risk based on parental data
    
    Note: This is for educational purposes only and is not a medical diagnostic tool.
    """
    try:
        # Calculate child risk
        child_risk = calculate_child_risk(
            prediction.father_risk,
            prediction.mother_risk,
            prediction.inheritance_type
        )
        
        # Determine risk category
        risk_level = get_risk_category(child_risk)
        recommendation = get_recommendation(risk_level)
        
        return PredictionSummary(
            father_risk=prediction.father_risk,
            mother_risk=prediction.mother_risk,
            inheritance_type=prediction.inheritance_type,
            child_risk=child_risk,
            risk_level=risk_level,
            recommendation=recommendation
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing prediction: {str(e)}")

@router.get("/predictions/history", response_model=list[PredictionResponse])
def get_prediction_history(db: Session = Depends(get_db), user = Depends(get_current_user)):
    """Get user's prediction history"""
    from models import User
    predictions = db.query(Prediction).filter(Prediction.user_id == user.id).order_by(Prediction.created_at.desc()).all()
    return predictions

