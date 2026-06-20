# Getting Started with Git

## Initial Setup

### 1. Initialize Git Repository

```bash
cd e:\o2h
git init
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

### 2. First Commit

```bash
git add .
git commit -m "Initial project setup"
```

## Recommended First Commits

```bash
# Initial setup
git commit -m "Initial project setup"

# Backend implementation
git commit -m "Implemented task CRUD APIs"
git commit -m "Added database schema and configuration"
git commit -m "Added input validation and error handling"
git commit -m "Added backend tests"

# Frontend implementation
git commit -m "Created React components and pages"
git commit -m "Integrated frontend with backend APIs"
git commit -m "Added dark mode toggle and responsive design"
git commit -m "Added loading states and error handling"

# Documentation
git commit -m "Updated README with API documentation"
git commit -m "Added QUICKSTART guide"
git commit -m "Added CONTRIBUTING guidelines"
```

## Push to GitHub

### Create Repository on GitHub

1. Go to https://github.com/new
2. Create new repository (don't initialize with README)
3. Copy the repository URL

### Add Remote and Push

```bash
git remote add origin https://github.com/yourusername/o2h-task-management.git
git branch -M main
git push -u origin main
```

## Branch Strategy

### Feature Branches

```bash
# Create feature branch
git checkout -b feature/task-filtering

# Make changes and commit
git commit -m "Add task filtering feature"

# Push to GitHub
git push origin feature/task-filtering

# Create Pull Request on GitHub
```

### Naming Convention

- `feature/feature-name` - New features
- `bugfix/bug-name` - Bug fixes
- `docs/document-name` - Documentation updates
- `refactor/component-name` - Refactoring code

## Useful Git Commands

```bash
# Check status
git status

# View commit history
git log --oneline

# View changes
git diff

# Undo changes
git checkout -- filename

# Revert commit
git revert <commit-hash>

# View remote
git remote -v

# Pull latest changes
git pull origin main

# Push local changes
git push origin main
```

## .gitignore Already Configured

The project includes a `.gitignore` file that excludes:
- `node_modules/`
- `.env` files
- `.DS_Store`
- Build artifacts
- IDE settings

---

Ready to push to GitHub! 🚀
