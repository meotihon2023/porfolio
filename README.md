# Phan Công Minh - Front-end Developer Portfolio

Portfolio built with Next.js 16, three.js, TypeScript and TailwindCSS 4. Live at https://porfolio1998.vercel.app

## How it works

- **Opening stage** (`app/components/stage`, `app/lib/ribbon.ts`): a three.js ribbon of project plates driven by scroll. The plates peel off and land on a real DOM grid, so the projects stay clickable, focusable and readable by search engines.
- **Plates** (`app/lib/art.ts`): drawn in code on 2D canvases. There are no image files to manage.
- **Approval gate** (`app/components/Gate.tsx`): the visitor approves each AI draft before it moves on.
- **Colour** (`app/globals.css`): an OKLCH palette around one blue, with the reasoning noted beside the tokens. `app/lib/plates.ts` gives each project one colour, used by the 3D plates, the chips, the sheets and the social image.
- **Fallback**: with reduced motion, a short screen, no WebGL or no JavaScript, the page becomes a normal static layout.

three.js loads after the text has painted, and rendering stops whenever nothing is moving.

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
app/
├── components/
│   ├── stage/          # Scroll stage
│   ├── project/        # Project sheets, opened from anywhere
│   ├── Gate.tsx        # Approval gate
│   ├── Header.tsx
│   └── Sections.tsx    # AI workflow, Experience, Skills, Contact
├── data/portfolio.ts   # All content
├── lib/                # three.js ribbon, plate artwork, project colours
├── icon.svg
└── opengraph-image.tsx # Social share image
public/                 # CV (PDF)
```

## 🎨 Customization

Edit `app/data/portfolio.ts` to change any text. The grid is designed for six projects; a new project also needs a colour in `app/lib/plates.ts` and a drawing in `app/lib/art.ts`. To replace the CV, put the PDF in `public/` and update `person.cv`.

The ribbon idea was informed by the free "Vante" design on [MotionSites](https://motionsites.ai); the shader, artwork and layout here are original.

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
- **Role**: Front-end Developer @ AZoom

---

Built with ❤️ using Next.js, TypeScript, and TailwindCSS
