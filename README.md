# GigLabs Website

A modern, responsive, high-performance website for GigLabs - a technology company providing full-stack development, Boomi integration services, and UI/UX design.

## Features

- ⚡ Built with React + Vite + TypeScript
- 🎨 Styled with Tailwind CSS
- ✨ Smooth animations with Framer Motion
- 📱 Fully responsive design
- 🚀 Optimized for performance (Lighthouse 100 target)
- ♿ Accessible (WCAG compliant)
- 🎯 SEO optimized

## Tech Stack

- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Routing:** React Router DOM
- **Icons:** Heroicons (via SVG)
- **Fonts:** Inter & Plus Jakarta Sans

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn installed

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd giglabs_website_react
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Project Structure

```
giglabs_website_react/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── WhatsAppButton.tsx
│   │   └── AnimatedSection.tsx
│   ├── pages/           # Page components
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Pricing.tsx
│   │   └── Contact.tsx
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── tailwind.config.js   # Tailwind configuration
├── tsconfig.json        # TypeScript configuration
└── vite.config.ts       # Vite configuration
```

## Pages

1. **Home** - Hero section, services overview, projects showcase, testimonials
2. **About** - Company mission, values, team, and process
3. **Services** - Detailed service descriptions (Full-Stack, Boomi, UI/UX)
4. **Pricing** - Pricing plans and add-ons
5. **Contact** - Contact form and company information

## Customization

### Colors

Edit the gradient colors in `tailwind.config.js`:

```js
colors: {
  primary: {
    500: '#ff5c39',
    600: '#ff007a',
    700: '#ff9a76',
  },
}
```

### Content

Update content in respective page files under `src/pages/`

### WhatsApp Integration

Update the phone number in `src/components/WhatsAppButton.tsx`:

```tsx
const phoneNumber = '919xxxxxxxxx' // Replace with actual number
```

## Building for Production

1. Build the project:
```bash
npm run build
```

2. The production files will be in the `dist/` directory

3. Deploy the `dist/` folder to your hosting service (Vercel, Netlify, AWS, etc.)

## Performance Optimizations

- Lazy loading images with `loading="lazy"`
- Code splitting with React.lazy (if needed)
- Optimized animations with Framer Motion
- Minimal bundle size with tree-shaking
- Preloaded fonts
- Compressed images from Unsplash

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Copyright © 2025 GigLabs. All rights reserved.

## Contact

- Website: https://giglabs.com
- Email: contact@giglabs.com
- Phone: +91 98765 43210

## Credits

- Design inspired by Trillo AI
- Images from Unsplash
- Icons from Heroicons
