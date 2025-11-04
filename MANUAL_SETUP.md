# 📋 Manual Setup Guide - PredictaGen

Complete step-by-step instructions for running PredictaGen on a fresh system.

---

## ✅ Prerequisites Check

Before starting, verify you have:

```bash
# Check Python version (should be 3.9 or higher)
python3 --version

# Check pip is installed
pip3 --version
```

If Python is not installed:
- **macOS**: Install via Homebrew: `brew install python3`
- **Linux**: `sudo apt-get install python3 python3-pip` (Ubuntu/Debian)
- **Windows**: Download from python.org

---

## 🔧 Step 1: Backend Setup

### 1.1 Navigate to Backend Directory

```bash
cd backend
```

### 1.2 Create Virtual Environment

```bash
# Create virtual environment
python3 -m venv venv
```

**Expected output:** A new `venv` folder will be created.

### 1.3 Activate Virtual Environment

**macOS/Linux:**
```bash
source venv/bin/activate
```

**Windows:**
```bash
venv\Scripts\activate
```

**You'll know it's activated when you see `(venv)` in your terminal prompt.**

### 1.4 Install Dependencies

```bash
pip install -r requirements.txt
```

**This will install:**
- fastapi
- uvicorn
- sqlalchemy
- psycopg2-binary
- python-jose
- passlib
- pydantic
- python-multipart
- email-validator
- python-dotenv

**Expected output:** Packages will be installed. May take 1-2 minutes.

### 1.5 Start Backend Server

```bash
python3 main_simple.py
```

**Or if on Windows:**
```bash
python main_simple.py
```

**Expected output:**
```
INFO:     Started server process [xxxxx]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
```

✅ **Backend is now running on:** http://localhost:8000

**Keep this terminal window open!**

---

## 🌐 Step 2: Frontend Setup

### 2.1 Open a NEW Terminal Window

**Important:** Keep the backend terminal running, open a **completely new terminal window**.

### 2.2 Navigate to Project Root

```bash
cd /path/to/your/project/sem7
```

Replace `/path/to/your/project/sem7` with your actual project path.

### 2.3 Start Frontend Server

```bash
python3 -m http.server 5173
```

**Or if on Windows:**
```bash
python -m http.server 5173
```

**Expected output:**
```
Serving HTTP on 0.0.0.0 port 5173 (http://0.0.0.0:5173/) ...
```

✅ **Frontend is now running on:** http://localhost:5173

**Keep this terminal window open too!**

---

## 🎯 Step 3: Access the Application

Open your web browser and visit:

**http://localhost:5173/index.html**

Or simply:

**http://localhost:5173**

---

## ✅ Verification Steps

### Check Backend is Running:

In a new terminal, run:
```bash
curl http://localhost:8000/health
```

**Expected response:** `{"status":"healthy"}`

### Check Frontend is Running:

Open browser and go to: `http://localhost:5173/index.html`

You should see the PredictaGen homepage.

### Check API Documentation:

Visit: **http://localhost:8000/docs**

You should see the interactive FastAPI documentation.

---

## 🛑 Stopping the Servers

To stop the application:

1. **Go to Backend Terminal** → Press `Ctrl + C` (or `Cmd + C` on Mac)
2. **Go to Frontend Terminal** → Press `Ctrl + C` (or `Cmd + C` on Mac)

---

## 🔧 Troubleshooting

### Problem: "python3: command not found"

**Solution:**
- Use `python` instead of `python3` (Windows)
- Or install Python 3: https://www.python.org/downloads/

### Problem: "pip: command not found"

**Solution:**
```bash
# macOS/Linux
python3 -m ensurepip --upgrade

# Windows
python -m ensurepip --upgrade
```

### Problem: "Port 8000 already in use"

**Solution:**
```bash
# Find what's using the port
lsof -i :8000    # macOS/Linux
netstat -ano | findstr :8000    # Windows

# Kill the process
# macOS/Linux:
lsof -ti:8000 | xargs kill -9

# Windows:
taskkill /PID <process_id> /F
```

### Problem: "Port 5173 already in use"

**Solution:**
```bash
# Find and kill the process
lsof -ti:5173 | xargs kill -9    # macOS/Linux
netstat -ano | findstr :5173    # Windows, then kill the process
```

### Problem: "ModuleNotFoundError: No module named 'fastapi'"

**Solution:**
```bash
cd backend
source venv/bin/activate    # Activate venv
pip install -r requirements.txt    # Install again
```

### Problem: "Virtual environment not activating"

**Solution:**
```bash
# Remove old venv and recreate
rm -rf venv    # macOS/Linux
rmdir /s venv    # Windows

python3 -m venv venv
source venv/bin/activate    # macOS/Linux
venv\Scripts\activate    # Windows
```

### Problem: "Permission denied" errors

**Solution:**
```bash
# macOS/Linux - Add execute permission
chmod +x venv/bin/activate

# Or use sudo (if needed)
sudo pip install -r requirements.txt
```

### Problem: Frontend shows blank page

**Solution:**
- Make sure you're accessing `http://localhost:5173/index.html` (with `/index.html`)
- Check browser console for errors (F12)
- Verify `index.html` exists in the project root

### Problem: Backend and Frontend can't communicate

**Solution:**
- Verify backend is running on port 8000
- Check CORS settings in `backend/main_simple.py`
- Try accessing backend directly: `http://localhost:8000/health`

---

## 📝 Complete Command Summary

### For macOS/Linux:

**Terminal 1 - Backend:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python3 main_simple.py
```

**Terminal 2 - Frontend:**
```bash
cd /path/to/sem7
python3 -m http.server 5173
```

### For Windows:

**Terminal 1 - Backend:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python main_simple.py
```

**Terminal 2 - Frontend:**
```bash
cd C:\path\to\sem7
python -m http.server 5173
```

---

## 🎉 You're All Set!

Once both servers are running:

- ✅ **Backend API**: http://localhost:8000
- ✅ **Frontend App**: http://localhost:5173/index.html
- ✅ **API Docs**: http://localhost:8000/docs

---

## 💡 Quick Tips

1. **Always activate venv** before running backend: `source venv/bin/activate`
2. **Keep both terminals open** while using the app
3. **Check ports** if you get connection errors
4. **Use `Ctrl + C`** to stop servers gracefully
5. **Restart servers** after making code changes

---

## 📞 Need Help?

If you encounter issues:
1. Check the error message carefully
2. Verify all prerequisites are installed
3. Make sure ports 8000 and 5173 are available
4. Try restarting both servers
5. Check that you're in the correct directories

Happy coding! 🧬

