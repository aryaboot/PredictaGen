"""
Database initialization script for PredictaGen

This script creates the database tables and optionally seeds initial data.
Run this script after setting up your database connection.
"""

from database import init_db, SessionLocal
from models import Disease, User
from utils.auth import get_password_hash

def seed_initial_data():
    """Seed the database with initial disease data"""
    db = SessionLocal()
    
    try:
        # Check if diseases already exist
        existing = db.query(Disease).first()
        if existing:
            print("Database already seeded. Skipping...")
            return
        
        # Sample diseases
        diseases = [
            Disease(
                name="Type 2 Diabetes",
                inheritance_type="polygenic",
                default_risk=25.0,
                recommendation="Maintain a healthy diet, exercise regularly, monitor blood sugar levels."
            ),
            Disease(
                name="Hypertension",
                inheritance_type="polygenic",
                default_risk=30.0,
                recommendation="Reduce sodium intake, maintain healthy weight, regular blood pressure monitoring."
            ),
            Disease(
                name="Huntington's Disease",
                inheritance_type="dominant",
                default_risk=50.0,
                recommendation="Genetic counseling strongly recommended. Consult with neurologist for monitoring."
            ),
            Disease(
                name="Cystic Fibrosis",
                inheritance_type="recessive",
                default_risk=2.0,
                recommendation="Carrier testing available. Genetic counseling recommended for family planning."
            ),
            Disease(
                name="Marfan Syndrome",
                inheritance_type="dominant",
                default_risk=50.0,
                recommendation="Cardiac and ophthalmological monitoring required. Consult with geneticist."
            ),
            Disease(
                name="Sickle Cell Anemia",
                inheritance_type="recessive",
                default_risk=2.5,
                recommendation="Hemoglobin electrophoresis testing. Genetic counseling for carriers."
            ),
            Disease(
                name="Hereditary Breast and Ovarian Cancer",
                inheritance_type="dominant",
                default_risk=45.0,
                recommendation="BRCA1/2 genetic testing advised. Regular screening and preventive measures."
            ),
            Disease(
                name="Hemophilia A",
                inheritance_type="recessive",
                default_risk=1.0,
                recommendation="Factor VIII testing. Genetic counseling for carriers."
            ),
            Disease(
                name="Familial Hypercholesterolemia",
                inheritance_type="dominant",
                default_risk=50.0,
                recommendation="LDL cholesterol monitoring. Cardiovascular risk assessment and lifestyle modifications."
            ),
            Disease(
                name="Alzheimer's Disease (Early Onset)",
                inheritance_type="dominant",
                default_risk=50.0,
                recommendation="Genetic testing available. Neurological monitoring and cognitive assessments."
            ),
        ]
        
        for disease in diseases:
            db.add(disease)
        
        db.commit()
        print(f"✓ Seeded {len(diseases)} diseases into the database")
        
        # Create a test admin user (password: admin123)
        admin_user = User(
            name="Admin User",
            email="admin@predictagen.com",
            password_hash=get_password_hash("admin123")
        )
        db.add(admin_user)
        db.commit()
        print("✓ Created test admin user (email: admin@predictagen.com, password: admin123)")
        
    except Exception as e:
        print(f"Error seeding data: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    print("Initializing PredictaGen database...")
    print("=" * 50)
    
    # Initialize database tables
    print("Creating database tables...")
    init_db()
    print("✓ Database tables created successfully")
    
    # Seed initial data
    print("\nSeeding initial data...")
    seed_initial_data()
    
    print("=" * 50)
    print("Database initialization complete!")
    print("\nTo start the backend server:")
    print("  uvicorn main:app --reload")
    print("\nTo start the frontend:")
    print("  cd ../frontend && npm run dev")

