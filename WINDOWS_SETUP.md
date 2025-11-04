# 🪟 Windows Setup Guide - PredictaGen

Complete step-by-step instructions for running PredictaGen on Windows.

---

## ✅ Prerequisites Check

Before starting, verify you have Python installed:

1. **Open Command Prompt** (Press `Win + R`, type `cmd`, press Enter)
2. **Check Python version:**
   ```cmd
   python --version
   ```
   Should show Python 3.9 or higher.

**If Python is not installed:**
- Download from: https://www.python.org/downloads/
- During installation, **check "Add Python to PATH"**
- Restart Command Prompt after installation

---

## 🔧 Step 1: Backend Setup (Command Prompt 1)

### 1.1 Open Command Prompt

Press `Win + R`, type `cmd`, press Enter.

### 1.2 Navigate to Backend Directory

```cmd
cd backend
```

**If your project is in a different location, use full path:**
```cmd
cd C:\Users\YourName\Desktop\sem7\backend
```

### 1.3 Create Virtual Environment

```cmd
python -m venv venv
```

**Expected output:** A new `venv` folder will be created in the backend directory.

### 1.4 Activate Virtual Environment

```cmd
venv\Scripts\activate
```

**You'll know it's activated when you see `(venv)` at the start of your command prompt.**

**Example:**
```
(venv) C:\Users\YourName\Desktop\sem7\backend>
```

### 1.5 Install Dependencies

```cmd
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

### 1.6 Start Backend Server

```cmd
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

**Keep this Command Prompt window open!**

---

## 🌐 Step 2: Frontend Setup (Command Prompt 2)

### 2.1 Open a NEW Command Prompt Window

**Important:** Keep the backend Command Prompt running, open a **completely new Command Prompt window**.

**How to open:**
- Press `Win + R`, type `cmd`, press Enter
- OR Press `Win + X` and select "Command Prompt"
- OR Right-click Start button → "Windows PowerShell" or "Command Prompt"

### 2.2 Navigate to Project Root

```cmd
cd C:\Users\YourName\Desktop\sem7
```

**Replace with your actual project path.**

**To find your path:**
1. Open File Explorer
2. Navigate to your project folder
3. Click in the address bar to see the full path
4. Copy that path

### 2.3 Verify index.html Exists

```cmd
dir index.html
```

Should show `index.html` in the file list.

### 2.4 Start Frontend Server

```cmd
python -m http.server 5173
```

**Expected output:**
```
Serving HTTP on 0.0.0.0 port 5173 (http://0.0.0.0:5173/) ...
```

✅ **Frontend is now running on:** http://localhost:5173

**Keep this Command Prompt window open too!**

---

## 🎯 Step 3: Access the Application

1. **Open your web browser** (Chrome, Firefox, Edge)
2. **Type in address bar:**
   ```
   http://localhost:5173/index.html
   ```
3. **Press Enter**

You should see the PredictaGen homepage!

---

## ✅ Verification Steps

### Check Backend is Running:

Open a **third Command Prompt** and run:
```cmd
curl http://localhost:8000/health
```

**Expected response:** `{"status":"healthy"}`

**If curl is not available, use PowerShell:**
```powershell
Invoke-WebRequest -Uri http://localhost:8000/health
```

### Check Frontend is Running:

Open browser and go to: **http://localhost:5173/index.html**

You should see the PredictaGen homepage.

### Check API Documentation:

Visit: **http://localhost:8000/docs**

You should see the interactive FastAPI documentation.

---

## 🛑 Stopping the Servers

To stop the application:

1. **Go to Backend Command Prompt** → Press `Ctrl + C`
2. **Go to Frontend Command Prompt** → Press `Ctrl + C`

**Note:** You may need to press `Ctrl + C` twice to stop the server.

---

## 🔧 Troubleshooting (Windows-Specific)

### Problem: "python is not recognized as an internal or external command"

**Solution:**
1. Python is not installed or not in PATH
2. Reinstall Python from https://www.python.org/downloads/
3. **During installation, check "Add Python to PATH"**
4. Restart Command Prompt after installation
5. Or use `py` instead of `python`:
   ```cmd
   py -m venv venv
   py main_simple.py
   ```

### Problem: "pip is not recognized"

**Solution:**
```cmd
python -m ensurepip --upgrade
```
Or use:
```cmd
py -m pip install -r requirements.txt
```

### Problem: "Port 8000 already in use"

**Solution:**
```cmd
# Find what's using the port
netstat -ano | findstr :8000

# Note the PID (last number)
# Kill the process (replace XXXX with the PID)
taskkill /PID XXXX /F
```

### Problem: "Port 5173 already in use"

**Solution:**
```cmd
# Find what's using the port
netstat -ano | findstr :5173

# Note the PID (last number)
# Kill the process (replace XXXX with the PID)
taskkill /PID XXXX /F
```

### Problem: "ModuleNotFoundError: No module named 'fastapi'"

**Solution:**
1. Make sure virtual environment is activated (you should see `(venv)` in prompt)
2. If not activated:
   ```cmd
   cd backend
   venv\Scripts\activate
   ```
3. Install dependencies again:
   ```cmd
   pip install -r requirements.txt
   ```

### Problem: "venv\Scripts\activate is not recognized"

**Solution:**
1. Make sure you're in the backend directory
2. Check if venv folder exists:
   ```cmd
   dir venv
   ```
3. If venv doesn't exist, create it:
   ```cmd
   python -m venv venv
   ```
4. Try activating again:
   ```cmd
   venv\Scripts\activate
   ```

### Problem: "Execution of scripts is disabled on this system"

**Solution:**
Run PowerShell as Administrator and execute:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
Then try activating venv again.

### Problem: Frontend shows blank page or "Cannot GET /"

**Solution:**
1. Make sure you're accessing `http://localhost:5173/index.html` (with `/index.html`)
2. Verify `index.html` exists in project root:
   ```cmd
   dir index.html
   ```
3. Check if you're in the correct directory (should contain `index.html`)

### Problem: "Access Denied" when starting server

**Solution:**
1. Run Command Prompt as Administrator:
   - Right-click Command Prompt → "Run as administrator"
2. Or use a different port:
   ```cmd
   python -m http.server 8080
   ```
   Then access: `http://localhost:8080/index.html`

### Problem: Backend and Frontend can't communicate

**Solution:**
1. Check Windows Firewall:
   - Open Windows Defender Firewall
   - Allow Python through firewall if prompted
2. Verify backend is running: `curl http://localhost:8000/health`
3. Check CORS settings in `backend/main_simple.py`

---

## 📝 Complete Command Sequence (Copy-Paste Ready)

### Command Prompt 1 - Backend:

```cmd
cd C:\Users\YourName\Desktop\sem7\backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python main_simple.py
```

**Replace `C:\Users\YourName\Desktop\sem7` with your actual project path.**

### Command Prompt 2 - Frontend:

```cmd
cd C:\Users\YourName\Desktop\sem7
python -m http.server 5173
```

**Replace `C:\Users\YourName\Desktop\sem7` with your actual project path.**

---

## 🎯 Quick Start (All-in-One)

### Option 1: Using Batch Files (If Available)

If you have `start_backend.bat` and `start_frontend.bat`:
1. Double-click `start_backend.bat` (opens backend)
2. Double-click `start_frontend.bat` (opens frontend)

### Option 2: Manual Commands

**Backend (Command Prompt 1):**
```cmd
cd backend && python -m venv venv && venv\Scripts\activate && pip install -r requirements.txt && python main_simple.py
```

**Frontend (Command Prompt 2):**
```cmd
cd /d C:\Users\YourName\Desktop\sem7 && python -m http.server 5173
```

---

## 💡 Windows-Specific Tips

1. **Use `py` command** if `python` doesn't work:
   ```cmd
   py -m venv venv
   py main_simple.py
   ```

2. **Always activate venv** before running backend:
   ```cmd
   venv\Scripts\activate
   ```

3. **Keep both Command Prompt windows open** while using the app

4. **Use `Ctrl + C` twice** to stop servers if needed

5. **Check Windows Firewall** if connection issues occur

6. **Use full paths** if you get directory errors:
   ```cmd
   cd /d C:\full\path\to\sem7
   ```

7. **Run as Administrator** if you get permission errors

---

## 🎉 You're All Set!

Once both servers are running:

- ✅ **Backend API**: http://localhost:8000
- ✅ **Frontend App**: http://localhost:5173/index.html
- ✅ **API Docs**: http://localhost:8000/docs

---

## 📞 Quick Reference

**Start Backend:**
```cmd
cd backend
venv\Scripts\activate
python main_simple.py
```

**Start Frontend:**
```cmd
cd C:\path\to\sem7
python -m http.server 5173
```

**Stop Servers:**
- Press `Ctrl + C` in each Command Prompt window

**Check if Running:**
- Backend: http://localhost:8000/health
- Frontend: http://localhost:5173/index.html

Happy coding on Windows! 🧬🪟

