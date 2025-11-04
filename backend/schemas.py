from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional
from datetime import datetime

# User Schemas
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    created_at: datetime
    
    class Config:
        from_attributes = True

# Token Schemas
class Token(BaseModel):
    access_token: str
    token_type: str

# Disease Schemas
class DiseaseCreate(BaseModel):
    name: str
    inheritance_type: str
    default_risk: float = 0.0
    recommendation: Optional[str] = None

class DiseaseResponse(BaseModel):
    id: int
    name: str
    inheritance_type: str
    default_risk: float
    recommendation: Optional[str] = None
    
    class Config:
        from_attributes = True

# Prediction Schemas
class PredictionRequest(BaseModel):
    father_disease: str
    father_risk: float
    mother_disease: str
    mother_risk: float
    inheritance_type: str
    
    @field_validator('father_risk', 'mother_risk')
    @classmethod
    def validate_risk(cls, v):
        if not 0 <= v <= 100:
            raise ValueError('Risk must be between 0 and 100')
        return v
    
    @field_validator('inheritance_type')
    @classmethod
    def validate_inheritance(cls, v):
        if v not in ['dominant', 'recessive', 'polygenic']:
            raise ValueError('Inheritance type must be dominant, recessive, or polygenic')
        return v

class PredictionResponse(BaseModel):
    id: int
    father_disease: str
    father_risk: float
    mother_disease: str
    mother_risk: float
    inheritance_type: str
    child_risk: float
    risk_level: str
    recommendation: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class PredictionSummary(BaseModel):
    father_risk: float
    mother_risk: float
    inheritance_type: str
    child_risk: float
    risk_level: str
    recommendation: str

