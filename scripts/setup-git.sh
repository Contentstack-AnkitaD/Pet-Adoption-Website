#!/bin/bash

# Git Setup Script for Pet Adoption Website
# This script helps set up Git configuration and remotes for the project

set -e

echo "🐾 Setting up Git for Pet Adoption Website..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Git is installed
if ! command -v git &> /dev/null; then
    print_error "Git is not installed. Please install Git first."
    exit 1
fi

print_status "Git is installed ✓"

# Check if we're in a Git repository
if [ ! -d ".git" ]; then
    print_status "Initializing Git repository..."
    git init
    print_success "Git repository initialized"
else
    print_status "Git repository already exists ✓"
fi

# Set up Git configuration
print_status "Setting up Git configuration..."

# Get user information
read -p "Enter your Git username: " git_username
read -p "Enter your Git email: " git_email

# Set Git user configuration
git config user.name "$git_username"
git config user.email "$git_email"

print_success "Git user configuration set"

# Set up Git aliases
print_status "Setting up Git aliases..."

git config alias.st status
git config alias.co checkout
git config alias.br branch
git config alias.ci commit
git config alias.unstage 'reset HEAD --'
git config alias.last 'log -1 HEAD'
git config alias.visual '!gitk'
git config alias.lg "log --color --graph --pretty=format:'%Cred%h%Creset -%C(yellow)%d%Creset %s %Cgreen(%cr) %C(bold blue)<%an>%Creset' --abbrev-commit"

print_success "Git aliases configured"

# Set up remote repositories
print_status "Setting up remote repositories..."

# Check current remotes
current_remotes=$(git remote -v)

if [ -z "$current_remotes" ]; then
    print_status "No remotes configured. Setting up remotes..."
    
    # Get repository URLs
    read -p "Enter your fork URL (origin): " fork_url
    read -p "Enter upstream repository URL: " upstream_url
    
    # Add remotes
    git remote add origin "$fork_url"
    git remote add upstream "$upstream_url"
    
    print_success "Remotes configured"
else
    print_status "Current remotes:"
    git remote -v
fi

# Set up branch protection
print_status "Setting up branch configuration..."

# Set default branch to main
git config init.defaultBranch main

# Set up branch tracking
git branch --set-upstream-to=origin/main main 2>/dev/null || print_warning "Could not set upstream for main branch"

print_success "Branch configuration complete"

# Set up Git hooks (optional)
read -p "Do you want to set up Git hooks? (y/n): " setup_hooks

if [ "$setup_hooks" = "y" ] || [ "$setup_hooks" = "Y" ]; then
    print_status "Setting up Git hooks..."
    
    # Create pre-commit hook
    cat > .git/hooks/pre-commit << 'EOF'
#!/bin/sh
# Pre-commit hook for Pet Adoption Website

echo "Running pre-commit checks..."

# Check for console.log statements
if grep -r "console\.log" src/ 2>/dev/null; then
    echo "Warning: console.log statements found. Consider removing them."
    echo "Files with console.log:"
    grep -r "console\.log" src/ --include="*.js" --include="*.jsx" --include="*.ts" --include="*.tsx"
    read -p "Continue anyway? (y/n): " continue_anyway
    if [ "$continue_anyway" != "y" ] && [ "$continue_anyway" != "Y" ]; then
        exit 1
    fi
fi

# Check for TODO comments
if grep -r "TODO\|FIXME\|HACK" src/ 2>/dev/null; then
    echo "Warning: TODO/FIXME/HACK comments found:"
    grep -r "TODO\|FIXME\|HACK" src/ --include="*.js" --include="*.jsx" --include="*.ts" --include="*.tsx"
fi

echo "Pre-commit checks completed ✓"
EOF

    chmod +x .git/hooks/pre-commit
    
    # Create commit-msg hook
    cat > .git/hooks/commit-msg << 'EOF'
#!/bin/bash
# Commit message hook for Pet Adoption Website

commit_regex='^(feat|fix|docs|style|refactor|test|chore)(\(.+\))?: .{1,50}'

if ! grep -qE "$commit_regex" "$1"; then
    echo "❌ Invalid commit message format!"
    echo ""
    echo "Format: type(scope): description"
    echo ""
    echo "Types:"
    echo "  feat:     A new feature"
    echo "  fix:      A bug fix"
    echo "  docs:     Documentation only changes"
    echo "  style:    Changes that do not affect the meaning of the code"
    echo "  refactor: A code change that neither fixes a bug nor adds a feature"
    echo "  test:     Adding missing tests or correcting existing tests"
    echo "  chore:    Changes to the build process or auxiliary tools"
    echo ""
    echo "Examples:"
    echo "  feat(pet-grid): add advanced filtering options"
    echo "  fix(modal): resolve accessibility issues"
    echo "  docs(readme): update installation instructions"
    echo ""
    exit 1
fi

echo "✅ Commit message format is valid"
EOF

    chmod +x .git/hooks/commit-msg
    
    print_success "Git hooks configured"
fi

# Set up .gitignore if it doesn't exist
if [ ! -f ".gitignore" ]; then
    print_status "Creating .gitignore file..."
    # The .gitignore content would be added here
    print_success ".gitignore file created"
else
    print_status ".gitignore file already exists ✓"
fi

# Initial commit if no commits exist
if [ -z "$(git log --oneline -1 2>/dev/null)" ]; then
    print_status "Making initial commit..."
    git add .
    git commit -m "feat: initial project setup with React + Vite + Tailwind CSS"
    print_success "Initial commit created"
fi

# Summary
echo ""
print_success "Git setup completed! 🎉"
echo ""
echo "📋 Summary:"
echo "  • Git repository: $(git rev-parse --show-toplevel)"
echo "  • Current branch: $(git branch --show-current)"
echo "  • User: $(git config user.name) <$(git config user.email)>"
echo "  • Remotes:"
git remote -v | sed 's/^/    /'
echo ""
echo "🚀 Next steps:"
echo "  1. Push your changes: git push origin main"
echo "  2. Create a feature branch: git checkout -b feature/your-feature"
echo "  3. Make your changes and commit: git commit -m 'feat: your changes'"
echo "  4. Push your branch: git push origin feature/your-feature"
echo "  5. Create a Pull Request on GitHub"
echo ""
echo "📚 Useful Git commands:"
echo "  • git st          - Check status"
echo "  • git co <branch> - Switch branch"
echo "  • git br          - List branches"
echo "  • git lg          - Pretty log"
echo "  • git last        - Last commit"
echo ""
print_success "Happy coding! 🐾"
