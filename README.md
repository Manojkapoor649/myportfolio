# Manoj Kapoor Portfolio

This project is a responsive React portfolio website showcasing about, projects, skills, resume, and contact sections. It is built with Vite and optimized for production with lazy-loaded sections and minified assets.

## Development

1. Install dependencies:
   npm install
2. Start the local development server:
   npm run dev
3. Open the URL shown by Vite in your browser.

## Production build

Run:

npm run build

This generates a production build in the dist folder.

## Local preview

npm run preview

## Deployment

A straightforward option is to deploy to Vercel or Netlify:

- Connect the GitHub repository.
- Set the build command to npm run build.
- Set the publish directory to dist.
- Add a custom domain and SSL certificate through the hosting provider.

## Challenges and solutions

- Responsive layout: built a mobile-first layout and tested it across common screen sizes.
- Performance: used lazy loading for major sections and production minification through Vite.
- Deployment readiness: added a production build pipeline and clear hosting instructions.

