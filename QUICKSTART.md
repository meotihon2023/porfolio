# Quick Start Guide

## 🎯 Your Portfolio is Ready!

Your professional portfolio website has been created with all your information from your CV.

## 🌐 View Your Portfolio

The development server should already be running at:
**http://localhost:3000**

If not, run:
```bash
cd portfolio
npm run dev
```

## 📋 What's Included

Your portfolio includes:

### ✅ Sections
- **Hero Section**: Your name, role, and professional objective
- **Work Experience**: Your experience at Monstarlab Company (03/2022 - 04/2025)
- **Projects**: 4 major projects (Chatwork, Minagine, Travel Booking App, 45CM)
- **Technical Skills**: Categorized by Frontend, Backend, Database, Tools, and Technologies
- **Education**: Software Technology degree from University of Industry and Trade
- **Certifications**: Monstar Academia certification
- **Interests**: Team building, Soccer, Volleyball, Traveling

### ✨ Features
- Smooth scrolling navigation
- Scroll-to-top button
- Responsive design (mobile, tablet, desktop)
- Dark mode support
- Professional animations
- Contact links (email and phone)

## 🎨 Customization

### Update Your Information
Edit: `app/data/portfolio.ts`

This file contains all your data in a structured format. You can easily:
- Add new projects
- Update work experience
- Add skills
- Modify contact information

### Change Colors
Edit: `app/components/*.tsx` files

Look for classes like:
- `bg-blue-600` (change to `bg-purple-600`, `bg-green-600`, etc.)
- `text-blue-600` (for text colors)

### Add New Sections
1. Create a new component in `app/components/`
2. Import it in `app/page.tsx`
3. Add it between other sections

## 🚀 Deploy Your Portfolio

### Option 1: Vercel (Easiest)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy" - Done! 🎉

### Option 2: Build Locally
```bash
cd portfolio
npm run build
npm start
```

Your site will be available at http://localhost:3000

### Option 3: Static Export
Add to `next.config.ts`:
```typescript
const nextConfig = {
  output: 'export'
}
```

Then run:
```bash
npm run build
```

Upload the `out` folder to any static hosting (Netlify, GitHub Pages, etc.)

## 📱 Test Responsive Design

1. Open http://localhost:3000
2. Press F12 (Developer Tools)
3. Click the device icon to toggle device mode
4. Test different screen sizes

## 🎓 Next Steps

1. ✅ Review your portfolio at http://localhost:3000
2. ✅ Test all navigation links
3. ✅ Check contact email and phone links work
4. ✅ Test on mobile view
5. ✅ Customize colors if desired
6. ✅ Add your GitHub/LinkedIn links if you want
7. ✅ Deploy to Vercel or your preferred hosting

## 🆘 Troubleshooting

### Port 3000 already in use?
```bash
npm run dev -- -p 3001
```

### Build errors?
```bash
rm -rf .next node_modules
npm install
npm run dev
```

### Need to stop the server?
Press `Ctrl + C` in the terminal

## 📞 Your Contact Information

As configured in the portfolio:
- **Email**: congminhphan98@gmail.com
- **Phone**: 0968932953

---

Enjoy your new portfolio! 🎉
