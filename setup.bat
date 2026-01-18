@echo off
echo === 3D Model Chat Generator Setup ===
echo.

:: Check Node.js
echo Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found. Please install from https://nodejs.org/
    pause
    exit /b 1
)
echo [OK] Node.js found
echo.

:: Install dependencies
echo Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)
echo [OK] Dependencies installed
echo.

:: Configure Git
echo Configuring Git...
git config user.name >nul 2>&1
if %errorlevel% neq 0 (
    echo Git user not configured.
    set /p USERNAME="Enter your name: "
    set /p EMAIL="Enter your email: "
    git config --global user.name "%USERNAME%"
    git config --global user.email "%EMAIL%"
    echo [OK] Git configured
) else (
    echo [OK] Git already configured
)
echo.

:: Create initial commit
echo Creating initial Git commit...
git add .
git commit -m "Initial commit: 3D Model Chat Generator with Three.js"
echo [OK] Commit created (or already exists)
echo.

echo === Setup Complete! ===
echo.
echo Next steps:
echo 1. Run locally:           npm run dev
echo 2. Build for production:  npm run build
echo.
echo To push to GitHub:
echo 1. Create a repository on GitHub
echo 2. Run: git remote add origin https://github.com/USERNAME/REPO.git
echo 3. Run: git push -u origin main
echo.
echo See SETUP.md for detailed instructions!
echo.
pause
