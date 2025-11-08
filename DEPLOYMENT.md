# Deployment Guide

This guide will help you deploy your portfolio website to Vercel for free.

## Prerequisites

- A GitHub account
- Your code pushed to a GitHub repository
- A Vercel account (sign up at https://vercel.com - it's free!)

## Steps to Deploy

### Method 1: Using Vercel Dashboard (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Portfolio website"
   git branch -M main
   git remote add origin https://github.com/rohit0007ch/portfolio.git
   git push -u origin main
   ```

2. **Go to Vercel**
   - Visit https://vercel.com
   - Click "Sign Up" or "Login" (you can sign up with GitHub)

3. **Import Your Repository**
   - Click "Add New..." → "Project"
   - Select "Import Git Repository"
   - Choose your portfolio repository from the list
   - Click "Import"

4. **Configure Your Project**
   - Vercel will automatically detect Next.js
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: ./
   - Build Command: `npm run build` (auto-filled)
   - Output Directory: out (auto-filled)
   - Click "Deploy"

5. **Wait for Deployment**
   - Vercel will build and deploy your site (usually takes 1-2 minutes)
   - Once complete, you'll get a live URL like: `your-portfolio.vercel.app`

6. **Custom Domain (Optional)**
   - Go to your project settings
   - Click "Domains"
   - Add your custom domain and follow the instructions

### Method 2: Using Vercel CLI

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
   vercel
   ```

4. **Deploy to Production**
   ```bash
   vercel --prod
   ```

## Automatic Deployments

Once connected to GitHub, Vercel will automatically:
- Deploy every push to the main branch
- Create preview deployments for pull requests
- Update your live site instantly

## Environment Variables

If you need environment variables (not required for this portfolio):
1. Go to your Vercel project
2. Click "Settings" → "Environment Variables"
3. Add your variables
4. Redeploy

## Troubleshooting

### Build Fails
- Check the build logs in Vercel dashboard
- Ensure `npm run build` works locally
- Verify all dependencies are in package.json

### Images Not Loading
- Ensure images are in the `public` folder
- Check image paths start with `/` (e.g., `/rohit.JPG`)

### PDF Not Downloading
- Ensure PDF is in the `public` folder
- Check the file path in the download link

## Post-Deployment

After deployment, test:
- All navigation links work
- Contact form opens email client
- Resume downloads correctly
- All external links (GitHub, LinkedIn) work
- Site is responsive on different devices
- All animations work smoothly

## Getting Your Live URL

After deployment, you'll receive a URL like:
- `rohit-portfolio.vercel.app`
- Or your custom domain if configured

Share this URL on your:
- Resume
- LinkedIn profile
- GitHub README
- Email signature

## Need Help?

- Vercel Documentation: https://vercel.com/docs
- Next.js Documentation: https://nextjs.org/docs
- Contact: rc11102003@gmail.com

---

**Congratulations! Your portfolio is now live! 🎉**
