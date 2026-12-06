# Book Bunny website

A lightweight, multi-page static website for Book Bunny. It uses plain HTML, CSS and JavaScript. No build step, framework, environment variables or backend are required.

## Deploy to GitHub and Vercel

1. Extract this ZIP file.
2. Create a new **public or private** GitHub repository named `bookbunny-website`.
3. Upload the **contents** of this folder to the repository root. The root must contain `index.html`, `styles.css`, `site.js`, `vercel.json`, and the other page files. Do not upload only the ZIP file or nest the site inside another folder.
4. Open Vercel and choose **Add New → Project**.
5. Import the GitHub repository and authorize access if requested.
6. Keep Framework Preset as **Other**. Leave Build Command and Install Command empty. Set Output Directory to `.` (or leave it blank if Vercel automatically detects the static site).
7. Click **Deploy**. Every later push to the connected GitHub branch will trigger a new deployment.

## Pages

- `/` or `/index.html` - Home
- `/services.html` - Services
- `/portfolio.html` - Portfolio
- `/about.html` - About
- `/process.html` - Process
- `/contact.html` - Contact

## Contact setup

- Email: bookbunnycoloring@gmail.com
- WhatsApp: +880 1550-720-552
- Fiverr: https://www.fiverr.com/thebookbunny

The contact form uses `mailto:`. It opens the visitor's email app and does not store or send submissions on a server. WhatsApp buttons open a pre-filled chat.

## Before going live

- Replace portfolio preview images with artwork you own or have permission to publish. Current examples are loaded from Fiverr-hosted image URLs and need an internet connection.
- Test all contact links and the inquiry form on desktop and mobile.
- Connect `bookbunny.com` in Vercel under **Project → Settings → Domains**, then follow Vercel's DNS instructions at your domain registrar. Do not change DNS records until Vercel shows the exact records for your project.
- Once the domain is connected, confirm the sitemap at `https://bookbunny.com/sitemap.xml`.

## Technical notes

- Static HTML/CSS/JS. No npm install or build command required.
- `vercel.json` adds basic security headers and asset caching.
- `robots.txt` and `sitemap.xml` are included.
