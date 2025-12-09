# Phan Công Minh - Frontend Developer Portfolio

A modern, responsive portfolio website built with Next.js 16, TypeScript, and TailwindCSS.

## 🚀 Features

- **Modern Design**: Clean and professional UI with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Dark Mode**: Automatic dark mode support based on system preferences
- **Performance**: Built with Next.js 16 for optimal performance
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Type Safe**: Written in TypeScript for better code quality

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (with App Router) - *optimized for Docker hot reload*
- **Language**: TypeScript
- **Styling**: TailwindCSS 4
- **Deployment**: Ready for Docker, Vercel, Netlify, or any hosting platform

## 📦 Installation

### Option 1: Docker (Recommended)

1. Make sure you have Docker and Docker Compose installed
2. Run the application:

```bash
# Production mode
docker-compose up -d

# Development mode with hot-reload
docker-compose -f docker-compose.dev.yml up
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

See [DOCKER.md](DOCKER.md) for detailed Docker instructions.

### Option 2: Local Development

1. Navigate to the portfolio directory
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Build for Production

### With Docker

```bash
docker-compose up -d --build
```

### Without Docker

```bash
npm run build
npm start
```

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── components/          # React components
│   │   ├── Navigation.tsx   # Navigation bar
│   │   ├── Hero.tsx        # Hero section
│   │   ├── Experience.tsx  # Work experience
│   │   ├── Projects.tsx    # Projects showcase
│   │   ├── Skills.tsx      # Technical skills
│   │   ├── Education.tsx   # Education & certifications
│   │   └── Footer.tsx      # Footer
│   ├── data/
│   │   └── portfolio.ts    # Portfolio data
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── public/                 # Static assets
└── package.json
```

## 🎨 Customization

To customize the portfolio with your own information, edit the `app/data/portfolio.ts` file. This file contains all your personal information, work experience, projects, skills, and more.

## 📝 Sections

- **Hero**: Introduction with name, role, and objective
- **Experience**: Work history and responsibilities
- **Projects**: Showcase of projects with technologies used
- **Skills**: Technical skills categorized by type
- **Education**: Academic background and certifications
- **Footer**: Contact information and quick links

## 🚀 Deployment

### Docker (Recommended for Self-Hosting)

The project includes complete Docker support. See [DOCKER.md](DOCKER.md) for details.

```bash
# Build and run with Docker
docker-compose up -d
```

Deploy to any platform that supports Docker:
- AWS ECS/EKS
- Google Cloud Run
- Azure Container Instances
- DigitalOcean App Platform
- Railway
- Render

### Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

This is a standard Next.js app and can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Cloudflare Pages

## 📄 License

Feel free to use this template for your own portfolio!

## 👤 Contact

- **Name**: Phan Công Minh
- **Email**: congminhphan98@gmail.com
- **Phone**: 0968932953
- **Role**: Frontend Developer & Sub-Leader @ Monstarlab

---

Built with ❤️ using Next.js, TypeScript, and TailwindCSS
