# Deployment Guide - GigLabs Website

This guide provides step-by-step instructions for deploying the GigLabs website to various hosting platforms.

## 📋 Pre-Deployment Checklist

Before deploying, ensure you've completed these steps:

- [ ] Update company information (WhatsApp number, email, phone)
- [ ] Update social media links
- [ ] Replace placeholder images with actual images (if needed)
- [ ] Test the website locally (`npm run dev`)
- [ ] Build the project successfully (`npm run build`)
- [ ] Test the production build (`npm run preview`)
- [ ] Update meta tags and SEO content in `index.html`
- [ ] Verify all links are working
- [ ] Check mobile responsiveness
- [ ] Run Lighthouse audit (target: 90+ on all metrics)

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

**Why Vercel?**
- Zero configuration for Vite projects
- Automatic HTTPS
- Global CDN
- Instant deployments
- Free tier available

**Steps:**

1. **Install Vercel CLI (Optional)**
   ```bash
   npm install -g vercel
   ```

2. **Deploy via Vercel Dashboard (Recommended)**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "New Project"
   - Import your Git repository
   - Vercel will auto-detect Vite
   - Click "Deploy"

3. **Deploy via CLI**
   ```bash
   # From project root
   vercel
   
   # For production
   vercel --prod
   ```

4. **Environment Setup**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

**Custom Domain:**
- Go to Project Settings → Domains
- Add your custom domain
- Update DNS records as instructed

---

### Option 2: Netlify (Easy)

**Why Netlify?**
- Simple drag-and-drop deployment
- Automatic HTTPS
- Form handling built-in
- Free tier available

**Steps:**

1. **Build the Project**
   ```bash
   npm run build
   ```

2. **Deploy via Netlify Dashboard**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login
   - Drag and drop the `dist` folder onto the dashboard

3. **Deploy via Git (Recommended)**
   - Connect your Git repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
     - Node version: 16 or higher

4. **Deploy via Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify init
   netlify deploy --prod
   ```

**Custom Domain:**
- Go to Domain Settings → Add custom domain
- Update DNS records

---

### Option 3: GitHub Pages (Free)

**Steps:**

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/giglabs-website",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.ts**
   ```typescript
   export default defineConfig({
     base: '/giglabs-website/', // Your repo name
     // ... rest of config
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Configure GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Deploy from branch
   - Branch: `gh-pages` → `/ (root)`

---

### Option 4: AWS S3 + CloudFront (Professional)

**Why AWS?**
- Full control over infrastructure
- Highly scalable
- Can be cost-effective at scale
- Professional setup

**Steps:**

1. **Build the Project**
   ```bash
   npm run build
   ```

2. **Create S3 Bucket**
   - Go to AWS S3 Console
   - Create new bucket (e.g., `giglabs-website`)
   - Enable static website hosting
   - Set index document: `index.html`
   - Set error document: `index.html` (for SPA routing)

3. **Configure Bucket Policy**
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Sid": "PublicReadGetObject",
         "Effect": "Allow",
         "Principal": "*",
         "Action": "s3:GetObject",
         "Resource": "arn:aws:s3:::giglabs-website/*"
       }
     ]
   }
   ```

4. **Upload Files**
   ```bash
   # Using AWS CLI
   aws s3 sync dist/ s3://giglabs-website --delete
   ```

5. **Create CloudFront Distribution**
   - Origin: Your S3 bucket website endpoint
   - Viewer Protocol Policy: Redirect HTTP to HTTPS
   - Alternate Domain Names: your-domain.com
   - SSL Certificate: Request or import certificate via ACM

6. **Configure Route 53 (DNS)**
   - Create hosted zone for your domain
   - Create A record pointing to CloudFront distribution

**Deploy Script** (`deploy-aws.sh`):
```bash
#!/bin/bash
npm run build
aws s3 sync dist/ s3://giglabs-website --delete
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

---

### Option 5: Firebase Hosting

**Steps:**

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase**
   ```bash
   firebase init hosting
   ```
   
   Configuration:
   - Public directory: `dist`
   - Configure as single-page app: `Yes`
   - Set up automatic builds: `No`

4. **Build and Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

---

### Option 6: DigitalOcean App Platform

**Steps:**

1. **Connect Repository**
   - Go to DigitalOcean App Platform
   - Create new app
   - Connect your Git repository

2. **Configure Build Settings**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Node Version: 16+

3. **Deploy**
   - Review and deploy
   - DigitalOcean will handle the rest

---

## 🔧 Advanced Configuration

### Custom 404 Page

Create `public/404.html` for better error handling:
```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Page Not Found - GigLabs</title>
    <script>
      // Redirect to home page
      window.location.href = '/';
    </script>
  </head>
  <body>
    <p>Redirecting...</p>
  </body>
</html>
```

### Environment Variables

For different environments, create:

`.env.production`:
```env
VITE_API_URL=https://api.giglabs.com
VITE_GA_ID=UA-XXXXXXXXX-X
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

### CI/CD Pipeline (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 📊 Post-Deployment

### 1. Verify Deployment
- [ ] Website loads correctly
- [ ] All pages accessible
- [ ] Images loading properly
- [ ] Animations working
- [ ] Forms submitting (if backend connected)
- [ ] WhatsApp button working
- [ ] Mobile responsiveness
- [ ] All links functional

### 2. SEO Setup

**Google Search Console:**
- Add and verify your site
- Submit sitemap (if generated)
- Monitor indexing status

**Google Analytics:**
- Create property
- Add tracking code to `index.html`
- Verify data collection

### 3. Performance Monitoring

**Lighthouse Audit:**
```bash
# Install Lighthouse CLI
npm install -g lighthouse

# Run audit
lighthouse https://your-domain.com --view
```

**WebPageTest:**
- Go to [webpagetest.org](https://webpagetest.org)
- Enter your URL
- Analyze results

### 4. Set Up Monitoring

**Uptime Monitoring:**
- UptimeRobot (free)
- Pingdom
- StatusCake

**Error Tracking:**
- Sentry
- LogRocket
- Bugsnag

## 🔐 Security Headers

Add these headers on your hosting platform:

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' fonts.googleapis.com; font-src 'self' fonts.gstatic.com; img-src 'self' data: https:;
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

**For Netlify** - Create `netlify.toml`:
```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

**For Vercel** - Create `vercel.json`:
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        }
      ]
    }
  ]
}
```

## 💰 Cost Estimates

### Free Tier Options
- **Vercel**: Free (Hobby plan)
- **Netlify**: Free (Starter plan)
- **GitHub Pages**: Free
- **Firebase**: Free (Spark plan)

### Paid Options
- **AWS S3 + CloudFront**: ~$5-20/month (depending on traffic)
- **DigitalOcean**: Starting at $5/month
- **Vercel Pro**: $20/month per member

## 🆘 Troubleshooting

### Issue: Routing doesn't work on refresh
**Solution**: Configure hosting platform for SPA

**Vercel** - Create `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

**Netlify** - Create `_redirects` in `public/`:
```
/*    /index.html   200
```

### Issue: Images not loading
**Solution**: Check image paths, ensure they're in `public/` folder or properly imported

### Issue: Build fails
**Solution**: 
- Check Node version (use 16+)
- Clear cache: `rm -rf node_modules package-lock.json && npm install`
- Check for TypeScript errors

### Issue: Slow load times
**Solution**:
- Enable compression on hosting platform
- Optimize images
- Use CDN for assets
- Check bundle size

## 📚 Additional Resources

- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [React Deployment Guide](https://create-react-app.dev/docs/deployment/)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com/)
- [AWS S3 Static Hosting](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html)

---

**Need Help?**
Contact: hello@giglabs.com
