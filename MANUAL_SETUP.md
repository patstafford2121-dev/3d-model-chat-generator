# Manual Setup Commands

Run these commands one by one in Command Prompt or PowerShell:

## 1. Navigate to project
```
cd C:\dev\Claude
```

## 2. Install dependencies
```
npm install
```

## 3. Configure Git (if not already configured)
```
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## 4. Create initial commit
```
git add .
git commit -m "Initial commit: 3D Model Chat Generator"
```

## 5. Test the app locally
```
npm run dev
```
This will open the app at http://localhost:3000

## 6. Push to GitHub

First, create a new repository on GitHub (don't initialize with README), then:

```
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Replace YOUR_USERNAME and YOUR_REPO with your actual GitHub username and repository name.

## Quick Reference

- Start dev server: `npm run dev`
- Build for production: `npm run build`
- Preview production build: `npm run preview`
- Check git status: `git status`
- View files: `dir` (Windows) or `ls` (PowerShell/Linux)

## If you get PowerShell execution policy error

Run this first:
```
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Then run:
```
.\setup.ps1
```
