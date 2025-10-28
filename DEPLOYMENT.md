# Deployment Guide - AI Cost Calculator

This guide covers multiple deployment options for your TanStack Start application.

## Table of Contents

1. [Vercel (Recommended)](#vercel-recommended)
2. [Netlify](#netlify)
3. [Docker Deployment](#docker-deployment)
4. [Traditional VPS/Server](#traditional-vpsserver)
5. [Pre-Deployment Checklist](#pre-deployment-checklist)

---

## Vercel (Recommended)

Vercel provides the best experience for TanStack Start applications with zero configuration.

### Prerequisites
- GitHub, GitLab, or Bitbucket account
- Vercel account (free tier available)

### Method 1: Git Integration (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/ai-cost-calculator.git
   git push -u origin main
   ```

2. **Deploy via Vercel Dashboard**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect TanStack Start
   - Click "Deploy"

3. **Configuration** (usually auto-detected)
   - Build Command: `npm run build`
   - Output Directory: `.output/public`
   - Install Command: `npm install`

### Method 2: Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   # For preview deployment
   vercel

   # For production deployment
   vercel --prod
   ```

### Custom Domain (Optional)

1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Update your DNS records as instructed

---

## Netlify

Netlify also supports TanStack Start applications.

### Method 1: Git Integration

1. **Push code to Git repository** (same as Vercel step 1)

2. **Deploy via Netlify Dashboard**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect to your Git provider
   - Select your repository

3. **Build Settings**
   ```
   Build command: npm run build
   Publish directory: .output/public
   ```

4. **Add netlify.toml configuration**
   Create `netlify.toml` in your project root:
   ```toml
   [build]
     command = "npm run build"
     publish = ".output/public"

   [build.environment]
     NODE_VERSION = "18"

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

### Method 2: Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login**
   ```bash
   netlify login
   ```

3. **Initialize and Deploy**
   ```bash
   netlify init
   netlify deploy --prod
   ```

---

## Docker Deployment

For containerized deployments on any platform that supports Docker.

### Create Dockerfile

Create a `Dockerfile` in your project root:

```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app

# Copy built application
COPY --from=builder /app/.output ./.output
COPY --from=builder /app/package*.json ./

# Install production dependencies only
RUN npm ci --production

# Expose port
EXPOSE 3000

# Start the application
CMD ["node", ".output/server/index.mjs"]
```

### Create .dockerignore

Create `.dockerignore`:

```
node_modules
npm-debug.log
.git
.gitignore
README.md
.env
.DS_Store
.output
dist
```

### Build and Run

```bash
# Build the Docker image
docker build -t ai-cost-calculator .

# Run the container
docker run -p 3000:3000 ai-cost-calculator

# With environment variables
docker run -p 3000:3000 \
  -e NODE_ENV=production \
  ai-cost-calculator
```

### Deploy to Docker Hub

```bash
# Tag the image
docker tag ai-cost-calculator yourusername/ai-cost-calculator:latest

# Push to Docker Hub
docker push yourusername/ai-cost-calculator:latest
```

---

## Traditional VPS/Server

Deploy to any Linux server (DigitalOcean, AWS EC2, Linode, etc.)

### Prerequisites
- Ubuntu 20.04+ or similar Linux distribution
- SSH access to your server
- Domain name (optional)

### Setup Steps

1. **Connect to your server**
   ```bash
   ssh user@your-server-ip
   ```

2. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Install PM2 (Process Manager)**
   ```bash
   sudo npm install -g pm2
   ```

4. **Clone your repository**
   ```bash
   cd /var/www
   git clone https://github.com/yourusername/ai-cost-calculator.git
   cd ai-cost-calculator
   ```

5. **Install dependencies and build**
   ```bash
   npm install
   npm run build
   ```

6. **Start with PM2**
   ```bash
   pm2 start npm --name "ai-cost-calculator" -- start
   pm2 save
   pm2 startup
   ```

7. **Setup Nginx as reverse proxy**

   Install Nginx:
   ```bash
   sudo apt-get install nginx
   ```

   Create config file `/etc/nginx/sites-available/ai-cost-calculator`:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   Enable the site:
   ```bash
   sudo ln -s /etc/nginx/sites-available/ai-cost-calculator /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

8. **Setup SSL with Let's Encrypt (Optional)**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

### Update Deployment

```bash
cd /var/www/ai-cost-calculator
git pull
npm install
npm run build
pm2 restart ai-cost-calculator
```

---

## Pre-Deployment Checklist

Before deploying, ensure you've completed these steps:

### 1. Update Configuration

**Update Footer Information**

Edit `src/routes/index.tsx` and replace the footer details:
```tsx
<footer style={styles.footer}>
  Developed with <span style={styles.heart}>&lt;3</span> by
  <a href="https://github.com/yourusername" style={styles.footerLink}
     target="_blank" rel="noopener noreferrer">
    Your Name
  </a>
</footer>
```

### 2. Environment Variables

Create `.env.production` if needed:
```bash
NODE_ENV=production
PORT=3000
```

### 3. Build Test

Test the production build locally:
```bash
npm run build
npm start
```

Visit `http://localhost:3000` to verify everything works.

### 4. Pricing Data Accuracy

Review and update pricing data in `src/data/pricing.ts` to ensure all prices are current.

### 5. Git Repository Setup

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Ready for deployment"

# Create GitHub repository and push
git remote add origin https://github.com/yourusername/ai-cost-calculator.git
git branch -M main
git push -u origin main
```

### 6. Performance Optimization

The app is already optimized, but verify:
- ✅ Code splitting enabled
- ✅ Assets minified
- ✅ Static assets cached

---

## Recommended Deployment Flow

For most users, we recommend this approach:

1. **Development**: Work locally with `npm run dev`
2. **Version Control**: Push to GitHub
3. **Deployment**: Deploy via Vercel (zero config, automatic)
4. **Custom Domain**: Add your domain in Vercel dashboard
5. **SSL**: Automatically handled by Vercel

### Why Vercel?

- ✅ Zero configuration needed
- ✅ Automatic HTTPS/SSL
- ✅ Global CDN
- ✅ Automatic deployments on git push
- ✅ Preview deployments for PRs
- ✅ Built-in analytics
- ✅ Free tier generous for small projects

---

## Troubleshooting

### Build Fails

**Issue**: Build command fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Port Already in Use

```bash
# Find and kill process using port 3000
lsof -ti:3000 | xargs kill -9
```

### Environment Variables Not Working

Ensure environment variables are set in your deployment platform's dashboard, not just in local `.env` files.

---

## Support

If you encounter issues:

1. Check the [TanStack Start documentation](https://tanstack.com/start)
2. Review platform-specific guides:
   - [Vercel Docs](https://vercel.com/docs)
   - [Netlify Docs](https://docs.netlify.com)
3. Check the deployment logs in your platform's dashboard

---

## Quick Deploy Buttons

Once your repository is on GitHub, you can add these to your README:

**Vercel:**
```markdown
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/ai-cost-calculator)
```

**Netlify:**
```markdown
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/yourusername/ai-cost-calculator)
```

---

Good luck with your deployment! 🚀
