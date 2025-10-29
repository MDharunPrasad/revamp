# 🚀 Getting Started with GigLabs Website

Welcome! This guide will help you get the GigLabs website up and running in minutes.

## 📌 Quick Start

```bash
# 1. Navigate to project directory
cd giglabs_website_react

# 2. Install dependencies (if Node.js is installed)
npm install

# 3. Start development server
npm run dev
# OR
./start.sh

# 4. Open browser to http://localhost:5173
```

## ⚠️ Prerequisites

Before you begin, ensure you have:

- **Node.js 16+** installed ([Download here](https://nodejs.org/))
- **npm** (comes with Node.js)
- A code editor (VS Code recommended)
- A web browser (Chrome, Firefox, Safari, or Edge)

### Check if Node.js is installed:
```bash
node --version
npm --version
```

If not installed, follow the installation guide below.

## 🔧 Node.js Installation

### macOS

**Option 1: Using Homebrew (Recommended)**
```bash
# Install Homebrew if not already installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node
```

**Option 2: Official Installer**
1. Download from [nodejs.org](https://nodejs.org/)
2. Run the installer
3. Follow installation prompts

### Windows

1. Download from [nodejs.org](https://nodejs.org/)
2. Run the .msi installer
3. Follow installation wizard
4. Restart your terminal/command prompt

### Linux (Ubuntu/Debian)

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

## 📦 Installation Steps

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages:
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- React Router DOM
- And more...

### Step 2: Start Development Server

```bash
npm run dev
```

The website will open at: **http://localhost:5173**

You should see:
```
  VITE v5.1.0  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### Step 3: View in Browser

Open your web browser and navigate to `http://localhost:5173`

You should see the GigLabs homepage with:
- ✅ Hero section with gradient background
- ✅ Services cards
- ✅ Projects showcase
- ✅ Testimonials
- ✅ Smooth animations

## 🎨 Project Structure Overview

```
giglabs_website_react/
├── public/              # Static files
│   └── favicon.svg      # Website icon
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Header.tsx           # Navigation bar
│   │   ├── Footer.tsx           # Footer section
│   │   ├── WhatsAppButton.tsx   # Floating chat button
│   │   └── AnimatedSection.tsx  # Animation wrapper
│   ├── pages/          # Main pages
│   │   ├── Home.tsx             # Landing page
│   │   ├── About.tsx            # About page
│   │   ├── Services.tsx         # Services page
│   │   ├── Pricing.tsx          # Pricing page
│   │   └── Contact.tsx          # Contact page
│   ├── App.tsx         # Main app with routing
│   ├── main.tsx        # Application entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── package.json        # Dependencies
└── vite.config.ts      # Build configuration
```

## 🎯 Essential Customizations

### 1. Update WhatsApp Number

**File:** `src/components/WhatsAppButton.tsx`

```tsx
const phoneNumber = '919xxxxxxxxx' // Replace with your number
```

### 2. Update Contact Information

**File:** `src/pages/Contact.tsx`

Look for and update:
- Email address
- Phone number
- Office location

### 3. Update Social Media Links

**File:** `src/components/Footer.tsx`

Update URLs for:
- LinkedIn
- GitHub
- Instagram

### 4. Update Company Content

Edit these files to customize content:
- `src/pages/Home.tsx` - Homepage content
- `src/pages/About.tsx` - About page content
- `src/pages/Services.tsx` - Services descriptions
- `src/pages/Pricing.tsx` - Pricing plans

## 🛠️ Development Workflow

### Making Changes

1. **Edit Files**: Make changes to any `.tsx` or `.css` file
2. **Auto Reload**: Browser automatically refreshes with changes
3. **Check Console**: Watch for errors in browser console
4. **Test**: Verify changes work as expected

### Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for code issues
npm run lint
```

## 📱 Testing Your Changes

### Desktop Testing
1. Open `http://localhost:5173` in browser
2. Test all navigation links
3. Check all pages load correctly
4. Verify animations work

### Mobile Testing
1. Open browser DevTools (F12 or Cmd+Option+I)
2. Click device toolbar icon (mobile view)
3. Test different screen sizes:
   - iPhone (375px)
   - iPad (768px)
   - Desktop (1920px)

### Quick Test Checklist
- [ ] Homepage loads
- [ ] Navigation works
- [ ] All pages accessible
- [ ] Contact form validates
- [ ] WhatsApp button appears
- [ ] Animations are smooth
- [ ] No console errors

## 🐛 Troubleshooting

### Issue: "npm: command not found"
**Solution:** Node.js is not installed. Install Node.js from [nodejs.org](https://nodejs.org/)

### Issue: Port 5173 already in use
**Solution:** Stop other Vite servers or use a different port:
```bash
npm run dev -- --port 3000
```

### Issue: Dependencies not installing
**Solution:** Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: TypeScript errors
**Solution:** Ensure all dependencies are installed:
```bash
npm install --save-dev @types/react @types/react-dom
```

### Issue: Styles not applying
**Solution:** Restart development server:
```bash
# Stop server (Ctrl+C)
npm run dev
```

### Issue: Images not loading
**Solution:** 
- Check image path is correct
- Ensure images are in `public/` folder
- Clear browser cache

## 📚 Next Steps

After you have the site running:

1. **Customize Content** 
   - Follow `CHECKLIST.md` for detailed customization steps

2. **Test Thoroughly**
   - Use the testing checklist in `CHECKLIST.md`

3. **Deploy**
   - See `DEPLOYMENT.md` for deployment instructions

4. **Learn More**
   - Read `PROJECT_SUMMARY.md` for architecture details
   - Check `README.md` for additional information

## 💡 Development Tips

### Hot Reload
- Save any file and see changes instantly
- No need to refresh browser manually

### Console Logs
- Open browser DevTools to see console logs
- Check for errors or warnings

### VS Code Extensions (Recommended)
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- ES7+ React/Redux/React-Native snippets

### Browser DevTools
- **Elements**: Inspect HTML/CSS
- **Console**: See JavaScript logs/errors
- **Network**: Monitor resource loading
- **Lighthouse**: Performance audit

## 🎓 Learning Resources

### React
- [React Documentation](https://react.dev/)
- [React Tutorial](https://react.dev/learn)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Tailwind CSS
- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Tailwind Components](https://tailwindui.com/)

### Framer Motion
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Animation Examples](https://www.framer.com/motion/examples/)

## 📞 Getting Help

If you're stuck:

1. **Check Documentation**
   - README.md
   - PROJECT_SUMMARY.md
   - DEPLOYMENT.md
   - CHECKLIST.md

2. **Common Issues**
   - See troubleshooting section above

3. **Contact Support**
   - Email: hello@giglabs.com
   - Include error messages and screenshots

## ✅ Success Checklist

You're ready to start developing when:
- [ ] Node.js is installed
- [ ] `npm install` completed successfully
- [ ] Development server starts (`npm run dev`)
- [ ] Website opens at http://localhost:5173
- [ ] All pages load without errors
- [ ] You can see changes when editing files

## 🎉 You're All Set!

Congratulations! You now have a fully functional development environment.

**Next steps:**
1. Explore the codebase
2. Make your first customization
3. Test your changes
4. Follow CHECKLIST.md for deployment

---

**Happy Coding! 🚀**

For detailed customization instructions, see `CHECKLIST.md`
For deployment instructions, see `DEPLOYMENT.md`
For architecture details, see `PROJECT_SUMMARY.md`
