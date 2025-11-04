from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import Disease
from schemas import DiseaseResponse

router = APIRouter(prefix="/api", tags=["Diseases"])

@router.get("/diseases", response_model=list[DiseaseResponse])
def get_diseases(db: Session = Depends(get_db)):
    """Get list of all diseases with their inheritance patterns"""
    diseases = db.query(Disease).all()
    return diseases

@router.get("/diseases/{inheritance_type}", response_model=list[DiseaseResponse])
def get_diseases_by_type(inheritance_type: str, db: Session = Depends(get_db)):
    """Get diseases filtered by inheritance type"""
    diseases = db.query(Disease).filter(Disease.inheritance_type == inheritance_type).all()
    return diseases

