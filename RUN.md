# 🚀 How to Run PredictaGen Website

## Quick Start (Recommended)

I've created helper scripts for easy setup. Just follow these steps:

### Option 1: Automated Setup (Easiest)

1. **Run the setup script:**
   ```bash
   setup_and_run.bat
   ```
   This will install all dependencies.

2. **Start Backend** (Terminal 1):
   ```bash
   start_backend.bat
   ```
   Backend will run at: http://localhost:8000

3. **Start Frontend** (Terminal 2 - NEW WINDOW):
   ```bash
   start_frontend.bat
   ```
   Frontend will run at: http://localhost:5173

4. **Visit:** http://localhost:5173

---

## Option 2: Manual Setup (If you have PostgreSQL)

### Backend Setup:

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
venv\Scripts\activate    # Windows
# OR: source venv/bin/activate  # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Create .env file
copy env.example .env
# Edit .env with your database URL

# Initialize database
python init_db.py

# Start server
uvicorn main:app --reload
```

Backend: http://localhost:8000

### Frontend Setup:

```bash
# Navigate to frontend (in new terminal)
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend: http://localhost:5173

---

## Option 3: Simple Mode (No Database Required)

If you don't want to set up PostgreSQL, use the simple mode:

### Backend Setup:

```bash
cd backend

# Activate virtual environment
venv\Scripts\activate    # If you already created it

# Install dependencies
pip install -r requirements.txt

# Run simple mode (no database required)
python main_simple.py
```

Backend: http://localhost:8000

### Frontend Setup:

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

**Note:** Simple mode doesn't require database, but you won't have authentication or prediction history.

---

## ⚡ Fastest Way to See It Working

1. Open **2 separate terminal windows**

2. **Terminal 1 - Backend:**
   ```bash
   cd backend
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   python main_simple.py
   ```

3. **Terminal 2 - Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Open browser:** http://localhost:5173

---

## 🎯 Test the Website

1. Click **"Start Prediction"**
2. Enter sample data:
   - Father Disease: Type 2 Diabetes
   - Father Risk: 30%
   - Mother Disease: Hypertension  
   - Mother Risk: 25%
   - Inheritance Type: Polygenic
3. Click **"Calculate Risk"**
4. View results and download PDF!

---

## 🔧 Troubleshooting

### "Cannot find module"
- Run `npm install` again in frontend folder
- Or run `pip install -r requirements.txt` again in backend folder

### "Port 8000 already in use"
- Change port in `uvicorn`: `uvicorn main:app --reload --port 8001`
- Update frontend api.js to use port 8001

### "Port 5173 already in use"
- Vite will automatically try another port
- Check terminal for actual URL

### "Database connection failed"
- Use `main_simple.py` instead for testing without database
- Or set up PostgreSQL first

### Frontend can't connect to backend
- Make sure backend is running
- Check if CORS is configured
- Verify backend is at http://localhost:8000

---

## 📝 What You Need Installed

- ✅ Python 3.9+ (for backend)
- ✅ Node.js 16+ (for frontend)
- ✅ npm or yarn (for frontend)
- ⚪ PostgreSQL (optional - only for full features)

---

## 🎉 You're All Set!

The website is now running at: **http://localhost:5173**

Enjoy predicting! 🧬

