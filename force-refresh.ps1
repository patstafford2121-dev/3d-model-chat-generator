# Force Refresh Script for Vite Project
# Clears caches and restarts the development server

Write-Host "Force refreshing project..." -ForegroundColor Cyan

# Stop any running Vite processes
Write-Host "Stopping any running dev servers..." -ForegroundColor Yellow
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

# Clear Vite cache
if (Test-Path "node_modules\.vite") {
    Write-Host "Clearing Vite cache..." -ForegroundColor Yellow
    Remove-Item -Recurse -Force "node_modules\.vite"
}

# Clear dist folder if it exists
if (Test-Path "dist") {
    Write-Host "Clearing dist folder..." -ForegroundColor Yellow
    Remove-Item -Recurse -Force "dist"
}

# Clear browser cache hint
Write-Host ""
Write-Host "Cache cleared! Remember to also hard refresh your browser (Ctrl+Shift+R)" -ForegroundColor Green
Write-Host ""

# Restart dev server
Write-Host "Starting development server..." -ForegroundColor Cyan
npm run dev
