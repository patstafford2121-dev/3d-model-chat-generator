# Setup and Deployment Instructions

## Initial Setup

1. **Install Dependencies**
   ```bash
   cd C:\dev\Claude
   npm install
   ```

2. **Test Locally**
   ```bash
   npm run dev
   ```
   The app will open at http://localhost:3000

## Git Setup and Push to Remote

1. **Stage All Files**
   ```bash
   git add .
   ```

2. **Create Initial Commit**
   ```bash
   git commit -m "Initial commit: 3D Model Chat Generator"
   ```

3. **Add Your Remote Repository**
   Replace `YOUR_USERNAME` and `YOUR_REPO` with your actual GitHub username and repository name:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   ```

4. **Push to GitHub**
   ```bash
   git push -u origin main
   ```

## Alternative: Using GitHub CLI

If you have GitHub CLI installed:

```bash
gh repo create 3d-model-chat-generator --public --source=. --remote=origin
git push -u origin main
```

## Deployment Options

### Option 1: Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Deploy: `vercel`
3. Follow the prompts

### Option 2: Netlify
1. Install Netlify CLI: `npm i -g netlify-cli`
2. Build: `npm run build`
3. Deploy: `netlify deploy --prod --dir=dist`

### Option 3: GitHub Pages
1. Install gh-pages: `npm i -D gh-pages`
2. Add to package.json scripts:
   ```json
   "deploy": "vite build && gh-pages -d dist"
   ```
3. Run: `npm run deploy`

## Updating Your Repository

After making changes:

```bash
git add .
git commit -m "Description of changes"
git push
```

## Common Git Commands

- Check status: `git status`
- View commit history: `git log --oneline`
- Create new branch: `git checkout -b feature-name`
- Switch branches: `git checkout main`
- Pull latest changes: `git pull origin main`
