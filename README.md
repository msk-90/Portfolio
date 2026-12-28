# Suleman Khan Portfolio

A responsive, multi-page Full-Stack MERN Developer portfolio for development internship applications. Built with Vite, React Router, Tailwind CSS, Lucide, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with `npm run preview`.

## Pages

- `/` Home
- `/about` About Me
- `/skills` Skills
- `/experience` Experience
- `/projects` Projects
- `/projects/:slug` Project details
- `/education` Education and achievements
- `/contact` Contact

The GitHub Actions workflow builds the site and publishes it to GitHub Pages when changes are pushed to `main`. It copies the app entry point to `404.html` so React Router routes continue to work on direct visits and refreshes. The GitHub Pages build uses the repository path `/Portfolio/`; local builds use `/`.

The shared navbar includes a light/dark theme toggle. The selected theme is saved in browser storage and restored on the next visit.

## Updating content

- Edit personal details and social links in `src/data/profile.js`.
- Edit project summaries, technologies, screenshots, and verified URLs in `src/data/projects.js`.
- Update internship details in `src/data/experience.js`.
- Edit skill groups and education/hackathon details in `src/data/skills.js` and `src/data/education.js`.
- Replace `src/assets/suleman-khan.jpg` to update the portrait.
- Replace `public/Suleman_Khan_CV.pdf` to update the downloadable CV.

Project detail pages show the information and links available for each project. Optional sections without content are hidden.

## Deploying

The production site is intended for `https://msk-90.github.io/Portfolio/`. In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source. After that one-time setting, pushes to `main` trigger the workflow in `.github/workflows/deploy.yml` and publish updates automatically.

## Contact form

The form validates all fields in the browser. Without an endpoint, it opens the visitor's email application with a prefilled message and explicitly says no email service is connected.

To connect a backend, create a local `.env` file using `.env.example` and set `VITE_CONTACT_API_URL` to an endpoint that accepts a JSON `POST` body with `name`, `email`, `subject`, and `message`. Return a 2xx response on success. Restart the Vite server after changing environment variables. Do not put private API keys in `VITE_*` variables; they are public in the browser bundle.
