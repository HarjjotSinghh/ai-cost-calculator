# Quick Deployment Guide

Choose your preferred deployment method and follow the steps below.

## ⚡ Fastest: Vercel (1-Click Deploy)

**Time: ~2 minutes**

### Steps:

1. **Push to GitHub** (if not already done)
   ```bash
   git init
   git add .
   git commit -m "Ready to deploy"
   git remote add origin https://github.com/yourusername/ai-cost-calculator.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Visit https://vercel.com/new
   - Click "Import Git Repository"
   - Select your repository
   - Click "Deploy" (no configuration needed!)

3. **Done!** Your app is live at `https://your-app-name.vercel.app`

**Vercel will automatically:**
- ✅ Build your app
- ✅ Add SSL certificate
- ✅ Deploy to global CDN
- ✅ Setup CI/CD (auto-deploy on git push)

---

## 🌐 Netlify Deployment

**Time: ~3 minutes**

### Steps:

1. **Push to GitHub** (same as Vercel step 1)

2. **Deploy to Netlify**
   - Visit https://app.netlify.com/start
   - Click "Import from Git"
   - Select your repository
   - Build settings are auto-detected from `netlify.toml`
   - Click "Deploy site"

3. **Done!** Your app is live at `https://random-name.netlify.app`

You can customize your domain in Netlify settings.

---

## 🐳 Docker Deployment

**Time: ~5 minutes**

### For Docker Hub or Any Container Platform:

1. **Build the Docker image**
   ```bash
   docker build -t ai-cost-calculator .
   ```

2. **Test locally**
   ```bash
   docker run -p 3000:3000 ai-cost-calculator
   ```
   Visit http://localhost:3000 to verify

3. **Deploy to your platform:**

   **Docker Hub:**
   ```bash
   docker tag ai-cost-calculator yourusername/ai-cost-calculator
   docker push yourusername/ai-cost-calculator
   ```

   **DigitalOcean App Platform:**
   - Connect your GitHub repository
   - Select "Docker" as build type
   - Deploy

   **AWS ECS, Google Cloud Run, Azure:**
   - See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions

---

## 🖥️ VPS/Server Deployment

**Time: ~10 minutes**

### Prerequisites:
- Ubuntu 20.04+ server
- SSH access
- Domain name (optional)

### Quick Setup:

```bash
# 1. SSH into your server
ssh user@your-server-ip

# 2. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 3. Clone repository
git clone https://github.com/yourusername/ai-cost-calculator.git
cd ai-cost-calculator

# 4. Install dependencies and build
npm install
npm run build

# 5. Install PM2
sudo npm install -g pm2

# 6. Start the app
pm2 start npm --name "ai-cost-calculator" -- start
pm2 save
pm2 startup

# 7. Setup Nginx (optional but recommended)
# See DEPLOYMENT.md for Nginx configuration
```

---

## 📋 Pre-Deployment Checklist

Run this command to check if your project is ready:

```bash
./deploy-check.sh
```

### Manual Checklist:

- [ ] All dependencies installed (`npm install`)
- [ ] Build succeeds (`npm run build`)
- [ ] Code committed to Git
- [ ] Repository pushed to GitHub
- [ ] Footer information updated in `src/routes/index.tsx`
- [ ] Pricing data is current in `src/data/pricing.ts`

---

## 🔧 Environment Variables

This project doesn't require environment variables for basic deployment.

If you add features that need environment variables:

**Vercel/Netlify:**
- Add them in the project dashboard under "Environment Variables"

**Docker:**
```bash
docker run -p 3000:3000 \
  -e VARIABLE_NAME=value \
  ai-cost-calculator
```

**VPS:**
- Create `.env.production` file
- Add variables to PM2: `pm2 start app.js --env production`

---

## 🌍 Custom Domain Setup

### Vercel:
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

### Netlify:
1. Go to Domain Settings
2. Add custom domain
3. Update DNS records

### VPS with Nginx:
1. Update Nginx server_name to your domain
2. Add SSL with Let's Encrypt:
   ```bash
   sudo certbot --nginx -d yourdomain.com
   ```

---

## 📊 Deployment Comparison

| Platform | Difficulty | Time | Free Tier | SSL | CDN | Best For |
|----------|-----------|------|-----------|-----|-----|----------|
| Vercel | ⭐ Easy | 2 min | Yes | Auto | Yes | Most users |
| Netlify | ⭐ Easy | 3 min | Yes | Auto | Yes | Alternative |
| Docker | ⭐⭐ Medium | 5 min | Depends | Manual | No | Flexibility |
| VPS | ⭐⭐⭐ Hard | 10 min | No* | Manual | No | Full control |

*Note: VPS costs vary by provider

---

## 🆘 Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf node_modules .output
npm install
npm run build
```

### Port Already in Use

```bash
# Find and kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Git Push Rejected

```bash
# Pull latest changes first
git pull origin main --rebase
git push origin main
```

### Docker Build Fails

```bash
# Build without cache
docker build --no-cache -t ai-cost-calculator .
```

---

## 📚 Additional Resources

- **Detailed Instructions**: See [DEPLOYMENT.md](./DEPLOYMENT.md)
- **TanStack Start Docs**: https://tanstack.com/start/latest/docs/framework/react/hosting
- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **Docker Docs**: https://docs.docker.com

---

## 🎯 Recommended Path

For most users, we recommend:

1. **Start with Vercel** (easiest, free, fast)
2. If you need more control → **Try Docker**
3. If you want full control → **Use VPS**

**Happy Deploying! 🚀**
