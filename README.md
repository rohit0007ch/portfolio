# Rohit - iOS Developer Portfolio

A modern, responsive portfolio website built with Next.js, Tailwind CSS, and Framer Motion showcasing my iOS development skills and projects.

## Features

- Modern, Apple-inspired design
- Fully responsive (desktop, tablet, mobile)
- Smooth animations with Framer Motion
- Dark mode support (system theme based)
- SEO optimized
- Fast loading with Next.js optimizations

## Tech Stack

- **Framework**: Next.js 13
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## Sections

1. **Home**: Hero section with call-to-action buttons
2. **About**: Introduction and profile information
3. **Skills**: Technical skills and technologies
4. **Education**: Academic background
5. **Experience**: iOS Development Internship details
6. **Projects**: Featured iOS projects with links
7. **Contact**: Contact form and social links

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/rohit0007ch/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and deploy

Or use Vercel CLI:
```bash
npm install -g vercel
vercel
```

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   └── sections/           # Page sections
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Skills.tsx
│       ├── Education.tsx
│       ├── Experience.tsx
│       ├── Projects.tsx
│       └── Contact.tsx
├── public/
│   ├── rohit.JPG           # Profile image
│   └── ROHIT_2025_RESUME.pdf
└── package.json
```

## Contact

- **Email**: rc11102003@gmail.com
- **Phone**: +91-6284885838
- **GitHub**: [@rohit0007ch](https://github.com/rohit0007ch)
- **LinkedIn**: [rohit5838](https://www.linkedin.com/in/rohit5838)

## License

This project is open source and available under the MIT License.
