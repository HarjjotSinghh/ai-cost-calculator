#!/bin/bash

# AI Cost Calculator - Pre-Deployment Check Script
# This script helps verify your project is ready for deployment

echo "🚀 AI Cost Calculator - Deployment Readiness Check"
echo "=================================================="
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Track if all checks pass
ALL_PASSED=true

# Check 1: Node.js version
echo "📦 Checking Node.js version..."
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -ge 18 ]; then
    echo -e "${GREEN}✓${NC} Node.js version is $NODE_VERSION (required: 18+)"
else
    echo -e "${RED}✗${NC} Node.js version is $NODE_VERSION (required: 18+)"
    ALL_PASSED=false
fi
echo ""

# Check 2: Dependencies installed
echo "📚 Checking if dependencies are installed..."
if [ -d "node_modules" ]; then
    echo -e "${GREEN}✓${NC} Dependencies are installed"
else
    echo -e "${RED}✗${NC} Dependencies not found. Run: npm install"
    ALL_PASSED=false
fi
echo ""

# Check 3: Build test
echo "🔨 Testing production build..."
if npm run build > /dev/null 2>&1; then
    echo -e "${GREEN}✓${NC} Build completed successfully"
    # Cleanup build
    rm -rf .output
else
    echo -e "${RED}✗${NC} Build failed. Fix errors before deploying"
    ALL_PASSED=false
fi
echo ""

# Check 4: Git repository
echo "🌳 Checking Git repository..."
if [ -d ".git" ]; then
    echo -e "${GREEN}✓${NC} Git repository initialized"

    # Check for uncommitted changes
    if git diff-index --quiet HEAD -- 2>/dev/null; then
        echo -e "${GREEN}✓${NC} No uncommitted changes"
    else
        echo -e "${YELLOW}⚠${NC} You have uncommitted changes. Consider committing them."
    fi
else
    echo -e "${YELLOW}⚠${NC} Git not initialized. Run: git init"
fi
echo ""

# Check 5: Environment files
echo "🔐 Checking environment configuration..."
if [ -f ".env" ] || [ -f ".env.local" ]; then
    echo -e "${YELLOW}⚠${NC} .env files found. Make sure they're in .gitignore"
    if grep -q ".env" .gitignore 2>/dev/null; then
        echo -e "${GREEN}✓${NC} .env files are in .gitignore"
    else
        echo -e "${RED}✗${NC} Add .env files to .gitignore"
        ALL_PASSED=false
    fi
else
    echo -e "${GREEN}✓${NC} No local .env files found"
fi
echo ""

# Check 6: Deployment config files
echo "📋 Checking deployment configuration files..."
CONFIGS_FOUND=0

if [ -f "Dockerfile" ]; then
    echo -e "${GREEN}✓${NC} Dockerfile found"
    CONFIGS_FOUND=$((CONFIGS_FOUND + 1))
fi

if [ -f "netlify.toml" ]; then
    echo -e "${GREEN}✓${NC} netlify.toml found"
    CONFIGS_FOUND=$((CONFIGS_FOUND + 1))
fi

if [ -f "vercel.json" ]; then
    echo -e "${GREEN}✓${NC} vercel.json found"
    CONFIGS_FOUND=$((CONFIGS_FOUND + 1))
fi

if [ $CONFIGS_FOUND -eq 0 ]; then
    echo -e "${YELLOW}⚠${NC} No deployment config files found (optional)"
else
    echo -e "${GREEN}✓${NC} Found $CONFIGS_FOUND deployment configuration(s)"
fi
echo ""

# Check 7: Package.json scripts
echo "📝 Checking package.json scripts..."
if grep -q '"dev"' package.json && grep -q '"build"' package.json; then
    echo -e "${GREEN}✓${NC} Required npm scripts are configured"
else
    echo -e "${RED}✗${NC} Missing required npm scripts"
    ALL_PASSED=false
fi
echo ""

# Final summary
echo "=================================================="
if [ "$ALL_PASSED" = true ]; then
    echo -e "${GREEN}🎉 All checks passed! Your project is ready for deployment.${NC}"
    echo ""
    echo "Next steps:"
    echo "1. Push your code to GitHub"
    echo "2. Deploy using one of these methods:"
    echo "   - Vercel: https://vercel.com/new"
    echo "   - Netlify: https://app.netlify.com/start"
    echo "   - Docker: docker build -t ai-cost-calculator ."
    echo ""
    echo "For detailed instructions, see DEPLOYMENT.md"
else
    echo -e "${RED}❌ Some checks failed. Please fix the issues above before deploying.${NC}"
fi
echo "=================================================="
