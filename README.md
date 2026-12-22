# P. Sai Pranav Reddy — Portfolio

Personal portfolio for a final-year Computer Science student focused on backend development, software engineering, and AI-powered applications.

Built with React, Vite, Tailwind CSS, Framer Motion, and Lucide. The site is a single page with anchor navigation, so it deploys cleanly to Vercel or Netlify without extra rewrite rules.

## Run locally

```bash
cd portfolio
npm install
npm run dev
```

Open the URL Vite prints, usually `http://localhost:5173`.

Production check:

```bash
npm run build
npm run preview
```

## Edit your information

| What | Where |
| --- | --- |
| Name, introduction, education, resume filename | `src/data/personal.js` |
| Email, GitHub, LinkedIn | `src/data/socialLinks.js` |
| Experience | `src/data/experience.js` |
| Certifications | `src/data/certifications.js` |
| Achievements | `src/data/achievements.js` |
| Skill groups | `src/data/skills.js` |
| Projects, repository links, live demos | `src/data/projects.js` |

Set a project's `github` to `null` until the repository exists. The card then says "Repository coming soon" and does not open a broken link. Set `demo` only when a real live URL exists.

## Resume

The current resume is `public/resume.pdf`. Download Resume saves it as `Pranav_Reddy_Resume.pdf`. Replace that PDF when you want a newer version, then refresh. If the file is missing, the button explains where to put it.

## Contact form

The form checks name, email, subject, and message in the browser. It shows a success state when the input is valid and an error state when it is not.

A valid submit is sent with [FormSubmit](https://formsubmit.co) to the address in `src/data/socialLinks.js`. The first time, FormSubmit emails that inbox with an activation link. Messages are delivered after that link is confirmed. The form still shows an error if delivery fails.

To receive messages later, connect a form service (for example Formspree or a small backend) and replace the submit handler in `src/components/Contact.jsx`. Do not commit API keys. Use environment variables on the host, and keep `.env` out of git.

## Push to GitHub

From the `portfolio` folder:

```bash
git init
git add .
git commit -m "Add personal portfolio site"
git branch -M main
git remote add origin https://github.com/SPranav24/your-portfolio.git
git push -u origin main
```

Create the empty repository on GitHub first. Do not commit `node_modules`, `dist`, or `.env`. Those are listed in `.gitignore`.

## Deploy later

This project is not deployed.

**Vercel:** import the GitHub repository, set the root to this folder if the repo contains more than the portfolio, and use the defaults (`npm run build`, output `dist`).

**Netlify:** same build command and publish directory `dist`.

No client-side router is used, so a single `index.html` is enough. Add a custom domain in the host’s dashboard when you want one.

## Project structure

```text
portfolio/
├── public/
│   ├── favicon.svg
│   └── ADD_YOUR_RESUME.txt
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── lib/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```
