# 3D Model Chat Generator - Quick Setup Script
# Run this in PowerShell from C:\dev\Claude

Write-Host "=== 3D Model Chat Generator Setup ===" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($nodeVersion) {
    Write-Host "✓ Node.js $nodeVersion found" -ForegroundColor Green
} else {
    Write-Host "✗ Node.js not found. Please install from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Install dependencies
Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Dependencies installed successfully" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

# Configure Git (if needed)
Write-Host ""
Write-Host "Configuring Git..." -ForegroundColor Yellow
$gitUserName = git config user.name 2>$null
$gitUserEmail = git config user.email 2>$null

if (-not $gitUserName -or -not $gitUserEmail) {
    Write-Host "Git user not configured. Please enter your details:" -ForegroundColor Yellow
    $userName = Read-Host "Enter your name"
    $userEmail = Read-Host "Enter your email"
    
    git config --global user.name "$userName"
    git config --global user.email "$userEmail"
    Write-Host "✓ Git configured" -ForegroundColor Green
} else {
    Write-Host "✓ Git already configured as $gitUserName <$gitUserEmail>" -ForegroundColor Green
}

# Create initial commit
Write-Host ""
Write-Host "Creating initial Git commit..." -ForegroundColor Yellow
git add .
git commit -m "Initial commit: 3D Model Chat Generator with Three.js"

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Initial commit created" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to create commit (may already exist)" -ForegroundColor Yellow
}

# Instructions
Write-Host ""
Write-Host "=== Setup Complete! ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. To run locally:" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "2. To push to GitHub, first create a repository on GitHub, then run:" -ForegroundColor White
Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git" -ForegroundColor Gray
Write-Host "   git push -u origin main" -ForegroundColor Gray
Write-Host ""
Write-Host "See SETUP.md for more detailed instructions!" -ForegroundColor Green
