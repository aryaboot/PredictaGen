# 🚀 Quick Start Guide - PredictaGen

## Complete Setup Instructions

### Prerequisites
- ✅ Python 3.9 or higher (check with: `python3 --version`)
- ✅ Modern web browser (Chrome, Firefox, Safari, Edge)

---

## Step-by-Step Setup

### Step 1: Backend Setup (Terminal 1)

Open a **new terminal window** and run:

```bash
# Navigate to backend directory
cd /Users/ashmitpalit/Desktop/sem7/backend

# Check if virtual environment exists, if not create it
if [ ! -d "venv" ]; then
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies (if not already installed)
pip install -r requirements.txt

# Start the backend server
python3 main_simple.py
```

**Expected Output:**
```
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
```

✅ Backend is now running on: **http://localhost:8000**

**Keep this terminal open!**

---

### Step 2: Frontend Setup (Terminal 2)

Open a **second terminal window** (keep Terminal 1 running) and run:

```bash
# Navigate to project root
cd /Users/ashmitpalit/Desktop/sem7

# Start the HTTP server
python3 -m http.server 5173
```

**Expected Output:**
```
Serving HTTP on 0.0.0.0 port 5173 (http://0.0.0.0:5173/) ...
```

✅ Frontend is now running on: **http://localhost:5173**

**Keep this terminal open too!**

---

## Step 3: Access the Application

Open your web browser and visit:

🌐 **http://localhost:5173/index.html**

Or simply:

🌐 **http://localhost:5173**

---

## 🎯 Testing the Application

1. **Click "🧬 Assessment"** in the navigation bar
2. **Select "Father"** or "Mother" to start assessment
3. **Answer the questions** (you can skip after 5 questions)
4. **View results** with detailed risk percentages
5. **Download PDF report** for detailed prescription

---

## 🛑 Stopping the Servers

To stop the servers:

1. Go to **Terminal 1** (backend) → Press `Ctrl + C`
2. Go to **Terminal 2** (frontend) → Press `Ctrl + C`

---

## ✅ Quick Verification

### Check Backend:
```bash
curl http://localhost:8000/health
```
Should return: `{"status":"healthy"}`

### Check Frontend:
Open browser: `http://localhost:5173/index.html`

---

## 🔧 Troubleshooting

### Port Already in Use?

**Backend (8000):**
```bash
# Find and kill the process
lsof -ti:8000 | xargs kill -9

# Then restart backend
cd backend
source venv/bin/activate
python3 main_simple.py
```

**Frontend (5173):**
```bash
# Find and kill the process
lsof -ti:5173 | xargs kill -9

# Then restart frontend
cd /Users/ashmitpalit/Desktop/sem7
python3 -m http.server 5173
```

### Module Not Found Error?

```bash
cd backend
source venv/bin/activate
pip install -r requirements.txt
```

### Backend Not Starting?

Make sure you're in the backend directory and virtual environment is activated:
```bash
cd backend
source venv/bin/activate
python3 main_simple.py
```

---

## 📋 One-Command Setup (Alternative)

If you want to run both servers quickly, you can use these commands:

### Terminal 1 (Backend):
```bash
cd /Users/ashmitpalit/Desktop/sem7/backend && source venv/bin/activate && python3 main_simple.py
```

### Terminal 2 (Frontend):
```bash
cd /Users/ashmitpalit/Desktop/sem7 && python3 -m http.server 5173
```

---

## 🎉 You're All Set!

Your PredictaGen application is now running:
- **Backend API**: http://localhost:8000
- **Frontend**: http://localhost:5173
- **API Docs**: http://localhost:8000/docs

Enjoy using PredictaGen! 🧬

---

## 📝 Notes

- The application uses **Simple Mode** (no database required)
- All calculations are done **client-side** in the browser
- Backend API is available for future enhancements
- Assessment progress is saved in browser's local storage
