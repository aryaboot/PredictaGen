# 🪟 Windows Quick Start - PredictaGen

## 🚀 Easiest Way to Run (Double-Click Method)

### Option 1: Use Batch Files (Recommended)

1. **Double-click `start_backend.bat`**
   - This will set up and start the backend server
   - Keep this window open

2. **Double-click `start_frontend.bat`**
   - This will start the frontend server
   - Keep this window open too

3. **Open your browser** and visit:
   ```
   http://localhost:5173/index.html
   ```

✅ **That's it!** Your app is running.

---

## 🔧 Manual Method (Command Prompt)

### Step 1: Backend (Command Prompt 1)

Open Command Prompt and run:

```cmd
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python main_simple.py
```

### Step 2: Frontend (Command Prompt 2)

Open a **NEW** Command Prompt and run:

```cmd
cd C:\path\to\sem7
python -m http.server 5173
```

**Replace `C:\path\to\sem7` with your actual project path.**

### Step 3: Open Browser

Visit: **http://localhost:5173/index.html**

---

## ✅ Verify It's Working

1. **Backend Health Check:**
   - Open a new Command Prompt
   - Run: `curl http://localhost:8000/health`
   - Should show: `{"status":"healthy"}`

2. **Frontend:**
   - Open browser: http://localhost:5173/index.html
   - Should see PredictaGen homepage

3. **API Docs:**
   - Visit: http://localhost:8000/docs
   - Should see FastAPI documentation

---

## 🛑 Stopping the Servers

In each Command Prompt window, press:
- `Ctrl + C` (may need to press twice)

---

## ❗ Troubleshooting

### "python is not recognized"

**Solution:**
- Install Python from https://www.python.org/downloads/
- During installation, **check "Add Python to PATH"**
- Or use `py` instead of `python`

### "Port already in use"

**Solution:**
```cmd
# Find process using port 8000
netstat -ano | findstr :8000

# Kill it (replace XXXX with PID from above)
taskkill /PID XXXX /F
```

### "ModuleNotFoundError"

**Solution:**
1. Make sure virtual environment is activated (see `(venv)` in prompt)
2. Run: `pip install -r requirements.txt`

---

## 📚 Full Documentation

For detailed instructions, see: **WINDOWS_SETUP.md**

---

## 🎉 You're Ready!

- Backend: http://localhost:8000
- Frontend: http://localhost:5173/index.html
- API Docs: http://localhost:8000/docs

Enjoy using PredictaGen! 🧬

