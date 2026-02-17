# 🚀 Deployment Instructions

## ⚠️ IMPORTANT: Before Pushing to GitHub

The `app` directory MUST be included in your Git repository. Follow these steps:

### Step 1: Verify Directory Structure

```bash
cd 11plus-generator
ls -la app/
```

You should see:
- `globals.css`
- `layout.tsx`
- `page.tsx`

### Step 2: Initialize Git Properly

```bash
# Initialize git
git init

# Add ALL files (important!)
git add .

# Verify app directory is staged
git status

# You should see:
#   new file: app/globals.css
#   new file: app/layout.tsx
#   new file: app/page.tsx

# Commit
git commit -m "Initial commit: 11+ Question Generator"
```

### Step 3: Push to GitHub

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 4: Verify on GitHub

Go to your GitHub repo and make sure you can see the `app` folder with all 3 files.

## 🔧 Troubleshooting

If `app` folder is missing on GitHub:

```bash
# Force add the app directory
git add -f app/
git commit -m "Add app directory"
git push
```

## 📦 Alternative: Direct Vercel Deployment

If still having issues, you can import directly from this folder:

1. Go to vercel.com
2. Click "Add New Project"
3. Click "Import Git Repository"
4. Select your repo
5. Click "Deploy"

The deployment will work if the `app` folder is present in your GitHub repo!
