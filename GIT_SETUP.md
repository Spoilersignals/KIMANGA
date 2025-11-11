# Git Setup & Push to GitHub

Step-by-step guide to push your Digital Garment Branding System to GitHub.

## Repository URL
```
https://github.com/Spoilersignals/KIMANGA.git
```

## Initial Setup (One-Time)

### 1. Configure Git (If not already done)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 2. Navigate to Project Directory
```bash
cd c:/Users/pesak/Desktop/pkimanga
```

### 3. Initialize Git Repository
```bash
git init
```

### 4. Create .gitignore (If not exists)
The project should already have a `.gitignore` file, but verify it includes:

**Root .gitignore:**
```gitignore
# Dependencies
node_modules/
package-lock.json

# Environment variables
.env
.env.local
.env.*.local

# Build outputs
dist/
build/
*.log

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Prisma
prisma/migrations/
```

### 5. Add Remote Repository
```bash
git remote add origin https://github.com/Spoilersignals/KIMANGA.git
```

Verify remote:
```bash
git remote -v
```

## Pushing to GitHub

### Option A: First Time Push (Fresh Repository)

```bash
# Add all files
git add .

# Commit with message
git commit -m "Initial commit: Digital Garment Branding System

- Full-stack application with React + Node.js
- Backend API with Express + TypeScript + Prisma
- Frontend with React + Vite + Tailwind
- PostgreSQL database integration
- Authentication with JWT
- Design editor with Fabric.js
- Order management system
- Payment integration (Stripe)
- Artist marketplace
- Admin dashboard"

# Push to GitHub (main branch)
git branch -M main
git push -u origin main
```

### Option B: Push to Existing Repository

If the repository already exists on GitHub:

```bash
# Fetch existing data
git pull origin main --allow-unrelated-histories

# Add files
git add .

# Commit
git commit -m "Update: Complete application setup with installation guides"

# Push
git push origin main
```

## Common Git Commands

### Check Status
```bash
git status
```

### Add Specific Files
```bash
git add README.md
git add backend/src/
git add frontend/src/
```

### Commit Changes
```bash
git commit -m "Your commit message here"
```

### Push Changes
```bash
git push origin main
```

### Pull Latest Changes
```bash
git pull origin main
```

### View Commit History
```bash
git log --oneline
```

### Create New Branch
```bash
git checkout -b feature/new-feature
```

### Switch Branch
```bash
git checkout main
```

### Merge Branch
```bash
git checkout main
git merge feature/new-feature
```

## Verify Files Before Push

Check what will be pushed:
```bash
git status
git diff --staged
```

### Files That Should NOT Be Committed:
- ❌ `backend/.env` (contains secrets)
- ❌ `frontend/.env` (contains API URLs)
- ❌ `node_modules/` folders
- ❌ `dist/` or `build/` folders
- ❌ Database files
- ❌ API keys or secrets

### Files That SHOULD Be Committed:
- ✅ `.env.example` files
- ✅ All source code (`src/` directories)
- ✅ `package.json` files
- ✅ Configuration files
- ✅ Documentation files
- ✅ README, INSTALLATION, etc.

## Troubleshooting

### Issue: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/Spoilersignals/KIMANGA.git
```

### Issue: Authentication failed
You need a Personal Access Token (PAT):

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Select scopes: `repo` (full control)
4. Copy the token
5. When pushing, use token as password:
   ```bash
   Username: your-github-username
   Password: ghp_your_personal_access_token
   ```

Or use GitHub CLI:
```bash
# Install GitHub CLI: https://cli.github.com/
gh auth login
```

### Issue: "src refspec main does not match any"
```bash
# Create initial commit first
git add .
git commit -m "Initial commit"
git branch -M main
git push -u origin main
```

### Issue: Large files rejected
```bash
# Remove file from staging
git rm --cached path/to/large/file

# Add to .gitignore
echo "path/to/large/file" >> .gitignore

# Commit
git commit -m "Remove large file"
```

### Issue: Merge conflicts
```bash
# Pull with rebase
git pull --rebase origin main

# Resolve conflicts in files
# Then:
git add .
git rebase --continue
git push origin main
```

## Complete Push Workflow

```bash
# 1. Navigate to project
cd c:/Users/pesak/Desktop/pkimanga

# 2. Check current status
git status

# 3. Add new/modified files
git add .

# 4. Commit with descriptive message
git commit -m "Add installation guides and documentation"

# 5. Pull latest changes (if working with others)
git pull origin main

# 6. Push to GitHub
git push origin main

# 7. Verify on GitHub
# Visit: https://github.com/Spoilersignals/KIMANGA
```

## GitHub Repository Setup

After pushing, configure your repository on GitHub:

### 1. Repository Settings
- Add description: "Digital Garment Branding System - Custom design and order management"
- Add topics: `react`, `nodejs`, `typescript`, `prisma`, `postgresql`, `express`, `vite`

### 2. Create README Badges (Optional)
Add to top of README.md:
```markdown
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-blue)
```

### 3. Set Up GitHub Pages (Optional)
For documentation hosting:
- Go to Settings → Pages
- Source: Deploy from branch
- Branch: main, folder: /docs

### 4. Enable Issues
- Settings → Features → Issues (check)

### 5. Add LICENSE
If not already present, add MIT License or your preferred license.

## Branching Strategy

For team collaboration:

```bash
# Main branch (production)
main

# Development branch
git checkout -b develop

# Feature branches
git checkout -b feature/design-editor
git checkout -b feature/payment-integration

# Bug fixes
git checkout -b bugfix/order-calculation

# Hotfixes
git checkout -b hotfix/security-patch
```

## Keeping Repository Clean

### Regular maintenance:
```bash
# Remove merged branches
git branch -d feature/old-feature

# Prune remote branches
git remote prune origin

# Clean untracked files (careful!)
git clean -fd
```

## Next Steps After Push

1. ✅ Verify all files on GitHub: https://github.com/Spoilersignals/KIMANGA
2. ✅ Clone on another machine to test installation
3. ✅ Set up CI/CD (GitHub Actions)
4. ✅ Add collaborators if needed
5. ✅ Star the repository 🌟

---

**Your code is now on GitHub!** 🎉

Repository: https://github.com/Spoilersignals/KIMANGA
