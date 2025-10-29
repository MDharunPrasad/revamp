# Git Remote Repository Setup Guide

Your local Git repository is ready with 2 commits. Now you can connect it to a remote repository.

## Current Status

✅ Git repository initialized
✅ 2 commits made:
- `fb8934c` - Initial commit with all files
- `1311a42` - Updated contact information

## Option 1: GitHub (Recommended)

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `giglabs-website` (or your preferred name)
3. Description: "Modern, responsive website for GigLabs"
4. Choose **Public** or **Private**
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### Step 2: Connect Local to GitHub

After creating the repository, run these commands:

```bash
# Add GitHub as remote origin
git remote add origin https://github.com/YOUR_USERNAME/giglabs-website.git

# Verify remote was added
git remote -v

# Push to GitHub (first time)
git push -u origin main

# For subsequent pushes
git push
```

**Or with SSH** (if you have SSH keys set up):
```bash
git remote add origin git@github.com:YOUR_USERNAME/giglabs-website.git
git push -u origin main
```

## Option 2: GitLab

### Step 1: Create GitLab Project

1. Go to https://gitlab.com/projects/new
2. Project name: `giglabs-website`
3. Visibility: Public or Private
4. **Uncheck** "Initialize repository with a README"
5. Click "Create project"

### Step 2: Connect Local to GitLab

```bash
# Add GitLab as remote origin
git remote add origin https://gitlab.com/YOUR_USERNAME/giglabs-website.git

# Push to GitLab
git push -u origin main
```

## Option 3: Bitbucket

### Step 1: Create Bitbucket Repository

1. Go to https://bitbucket.org/repo/create
2. Repository name: `giglabs-website`
3. Access level: Public or Private
4. **Uncheck** "Include a README"
5. Click "Create repository"

### Step 2: Connect Local to Bitbucket

```bash
# Add Bitbucket as remote origin
git remote add origin https://bitbucket.org/YOUR_USERNAME/giglabs-website.git

# Push to Bitbucket
git push -u origin main
```

## Verify Remote Connection

After adding the remote, verify it's set up correctly:

```bash
# List remotes
git remote -v

# Should show:
# origin  https://github.com/YOUR_USERNAME/giglabs-website.git (fetch)
# origin  https://github.com/YOUR_USERNAME/giglabs-website.git (push)
```

## Common Commands After Setup

```bash
# Check status
git status

# Stage changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to remote
git push

# Pull from remote
git pull

# View branches
git branch -a

# Create new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# View remote info
git remote show origin
```

## Authentication

### HTTPS Authentication
- You'll be prompted for username/password
- Use Personal Access Token instead of password
- GitHub: Settings → Developer Settings → Personal Access Tokens
- GitLab: User Settings → Access Tokens
- Bitbucket: Personal Settings → App Passwords

### SSH Authentication (Recommended)
- More secure and convenient
- No password prompts
- Setup guide: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

## Next Steps After Pushing

Once your code is on GitHub/GitLab/Bitbucket:

1. **Enable GitHub Pages** (for free hosting)
   - Repository Settings → Pages
   - Source: Deploy from branch
   - Select `main` branch

2. **Deploy to Vercel/Netlify**
   - Both platforms can auto-deploy from Git
   - Simply connect your repository
   - Automatic deployments on every push

3. **Add Collaborators**
   - Repository Settings → Collaborators
   - Invite team members

4. **Set up Branch Protection**
   - Protect `main` branch
   - Require pull request reviews
   - Enable status checks

## Troubleshooting

### Error: "remote origin already exists"
```bash
# Remove existing remote
git remote remove origin

# Add new remote
git remote add origin YOUR_REPO_URL
```

### Error: "failed to push some refs"
```bash
# Pull first, then push
git pull origin main --rebase
git push
```

### Error: Authentication failed
- Use Personal Access Token instead of password
- Or set up SSH keys

## GitHub Example (Complete)

```bash
# 1. Create repository on GitHub (via web interface)

# 2. Connect and push
git remote add origin https://github.com/YOUR_USERNAME/giglabs-website.git
git branch -M main  # Ensure branch is named 'main'
git push -u origin main

# 3. Verify
git remote -v

# 4. Future pushes
git add .
git commit -m "Update feature X"
git push
```

## Repository URL Format

**HTTPS:**
- GitHub: `https://github.com/USERNAME/REPO.git`
- GitLab: `https://gitlab.com/USERNAME/REPO.git`
- Bitbucket: `https://bitbucket.org/USERNAME/REPO.git`

**SSH:**
- GitHub: `git@github.com:USERNAME/REPO.git`
- GitLab: `git@gitlab.com:USERNAME/REPO.git`
- Bitbucket: `git@bitbucket.org:USERNAME/REPO.git`

---

## Quick Reference

```bash
# Add remote
git remote add origin <URL>

# Push (first time)
git push -u origin main

# Push (subsequent)
git push

# Pull
git pull

# Clone (others)
git clone <URL>
```

---

**Ready to push your code! Choose GitHub, GitLab, or Bitbucket and follow the steps above.**
