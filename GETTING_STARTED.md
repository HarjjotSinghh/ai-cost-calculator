# Getting Started with AI Cost Calculator

Welcome! This guide will help you get your AI Cost Calculator deployed in minutes.

## 🎯 What You've Got

A fully functional AI cost calculator with:
- ✅ 50+ AI models from 10+ providers
- ✅ 3 input modes (tokens, text length, paste)
- ✅ Real-time cost calculations
- ✅ Production-ready code
- ✅ Deployment configurations included

## 🚀 Quick Deploy (Choose One)

### Option 1: Vercel (Recommended - 2 minutes)

**Best for: Most users, fastest deployment**

1. Create a GitHub repository and push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   # Create repo on GitHub, then:
   git remote add origin https://github.com/yourusername/ai-cost-calculator.git
   git push -u origin main
   ```

2. Go to https://vercel.com/new
3. Import your GitHub repository
4. Click "Deploy"
5. **Done!** Your app is live 🎉

### Option 2: Netlify (Alternative - 3 minutes)

**Best for: Alternative to Vercel**

1. Push to GitHub (same as Vercel)
2. Go to https://app.netlify.com/start
3. Import repository
4. Click "Deploy site"
5. **Done!** 🎉

### Option 3: Docker (5 minutes)

**Best for: Developers familiar with containers**

```bash
docker build -t ai-cost-calculator .
docker run -p 3000:3000 ai-cost-calculator
```

Visit http://localhost:3000

### Option 4: Your Own Server (10 minutes)

**Best for: Full control**

See [DEPLOYMENT.md](./DEPLOYMENT.md) for VPS setup instructions.

## 📋 Pre-Deployment Checklist

Run this to verify everything is ready:

```bash
./deploy-check.sh
```

Or manually check:
- [ ] Dependencies installed: `npm install`
- [ ] Build works: `npm run build`
- [ ] Test locally: `npm run dev`

## ⚙️ Customization (Optional)

### Update Footer

Edit `src/routes/index.tsx` (around line 233):

```tsx
<footer style={styles.footer}>
  Developed with <span style={styles.heart}>&lt;3</span> by
  <a href="https://github.com/YOURUSERNAME" ...>
    YOUR NAME
  </a>
</footer>
```

### Update Pricing

Edit `src/data/pricing.ts` to add/update models:

```typescript
{
  id: 'new-model-id',
  name: 'New Model Name',
  provider: 'Provider Name',
  inputPricePer1M: 1.50,
  outputPricePer1M: 5.00,
}
```

### Change Port

Edit `vite.config.ts`:

```typescript
export default defineConfig({
  server: {
    port: 3000, // Change this
  },
  // ...
})
```

## 📁 Project Structure

```
ai-cost-calculator/
├── src/
│   ├── data/
│   │   └── pricing.ts          # 50+ AI model pricing data
│   ├── routes/
│   │   ├── __root.tsx          # App wrapper & HTML structure
│   │   └── index.tsx           # Main calculator page
│   ├── router.tsx              # Router configuration
│   └── routeTree.gen.ts        # Auto-generated (don't edit)
│
├── Dockerfile                   # Docker configuration
├── netlify.toml                # Netlify configuration
├── vercel.json                 # Vercel configuration
├── deploy-check.sh             # Deployment readiness script
│
├── DEPLOYMENT.md               # Detailed deployment guide
├── DEPLOYMENT_QUICKSTART.md    # Quick deployment guide
├── README.md                   # Project overview
└── package.json                # Dependencies & scripts
```

## 🛠️ Development Commands

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm start

# Check deployment readiness
./deploy-check.sh
```

## 🌐 After Deployment

### Add Custom Domain

**Vercel:**
1. Project Settings → Domains
2. Add domain
3. Update DNS records

**Netlify:**
1. Domain settings → Add custom domain
2. Update DNS records

### Enable Analytics (Optional)

Both Vercel and Netlify offer built-in analytics:
- **Vercel**: Enable in project settings
- **Netlify**: Enable in site settings

### Setup Monitoring (Optional)

Free monitoring options:
- [UptimeRobot](https://uptimerobot.com/) - Free uptime monitoring
- [Sentry](https://sentry.io/) - Error tracking
- [LogRocket](https://logrocket.com/) - Session replay

## 📊 Costs

### Deployment Costs

| Platform | Free Tier | Paid Plans Start At |
|----------|-----------|-------------------|
| Vercel | Generous (hobby projects) | $20/month |
| Netlify | 100GB bandwidth/month | $19/month |
| Docker (self-hosted) | VPS costs only | $5-10/month |

### Your App Usage

This calculator is:
- ✅ Static-first (minimal server costs)
- ✅ No database required
- ✅ No API calls to external services
- ✅ Client-side calculations only

**Expected costs: $0-5/month** for most hobby/small business use cases.

## 🎓 Understanding the Code

### How It Works

1. **User Input**: Three modes for entering data
   - Token count (direct)
   - Text length (estimates ~4 chars = 1 token)
   - Paste text (auto-calculates)

2. **Model Selection**: Filter by provider, select model

3. **Cost Calculation**:
   ```typescript
   inputCost = (inputTokens / 1,000,000) × inputPricePer1M
   outputCost = (outputTokens / 1,000,000) × outputPricePer1M
   totalCost = inputCost + outputCost
   ```

4. **Display**: Shows per-request, per-1K, per-1M costs

### Key Files

**Pricing Data** (`src/data/pricing.ts`):
- Contains all model pricing
- Easy to update/extend

**Calculator** (`src/routes/index.tsx`):
- Main application logic
- React component with state management
- Real-time calculations using useMemo

**Router** (`src/router.tsx`):
- TanStack Router configuration
- Handles routing and navigation

## 🐛 Troubleshooting

### Build Errors

```bash
# Clear everything and reinstall
rm -rf node_modules .output package-lock.json
npm install
npm run build
```

### Port in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Git Issues

```bash
# Verify git status
git status

# Commit all changes
git add .
git commit -m "Ready for deployment"
```

### Deploy Check Fails

Run with verbose output:
```bash
npm run build
```

Fix any errors shown, then retry.

## 📚 Documentation

- **Quick Deploy**: [DEPLOYMENT_QUICKSTART.md](./DEPLOYMENT_QUICKSTART.md)
- **Detailed Deploy**: [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Project Info**: [README.md](./README.md)

## 🎯 Next Steps

1. ✅ Verify build works: `npm run build`
2. ✅ Run deployment check: `./deploy-check.sh`
3. ✅ Customize footer and branding
4. ✅ Choose deployment platform
5. ✅ Deploy!
6. ✅ Share your calculator 🎉

## 💡 Tips

- Start with Vercel (easiest)
- Test locally before deploying
- Keep pricing data updated
- Add your branding/footer
- Consider adding analytics
- Share on social media!

## 🤝 Support

- **Issues**: Open an issue on GitHub
- **TanStack Start**: https://tanstack.com/start
- **Deployment Help**: See DEPLOYMENT.md

---

**Ready to deploy? Run `./deploy-check.sh` and follow the instructions!** 🚀

Good luck! 🎉
