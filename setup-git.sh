#!/bin/bash

# Git Setup Script for 3-Step Signup Form
# Run this script to initialize git and prepare for GitHub upload

echo "🚀 Setting up Git repository..."

# Initialize git if not already done
if [ ! -d ".git" ]; then
    git init
    echo "✅ Git repository initialized"
else
    echo "ℹ️  Git repository already exists"
fi

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: 3-step signup form with React and Tailwind CSS

Features:
- 3-step signup process (Personal Info → Account Details → Review)
- Form validation with error handling
- Password show/hide toggle
- Progress indicator
- Responsive design
- Success screen
- Smooth animations and transitions"

echo ""
echo "✅ Files staged and committed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Create a new repository on GitHub (don't initialize with README)"
echo "2. Run these commands (replace YOUR_USERNAME with your GitHub username):"
echo ""
echo "   git remote add origin https://github.com/YOUR_USERNAME/3-step-signup-form.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "Or use SSH:"
echo "   git remote add origin git@github.com:YOUR_USERNAME/3-step-signup-form.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
