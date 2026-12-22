<div align="center">

<h1>HUNGER &mdash; Gym Website</h1>

<p>A multi-page fitness website, hand-built with React and Vite.</p>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/React%20Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" />
</p>

</div>

---

> **Front-end demo.** This is a static website built to practise React, routing and
> layout. The gym, its plans, prices and all the numbers on the tracking pages are
> made-up sample content, written by hand to show how a real gym site would look.
> There is no backend and nothing is saved &mdash; the forms and the workout logger
> are laid out but not wired to any storage.

## About

- One of my early React projects, written from scratch without a template.
- Twelve pages covering the gym's front pages and a mock member journey.
- Navigation handled by React Router, with a shared Navbar and Footer.
- One stylesheet per page, plus a shared `global.css`.

## Pages

| Page | What's on it |
|---|---|
| **Home** | Hero section and entry points into the member journey |
| **About** | The gym's story and training philosophy |
| **Contact** | Location, membership plans and current offers |
| **Arena** | Hub linking the tracking and nutrition pages |
| **User Details** | Sign-up form &mdash; name, goal and experience level |
| **Workout Logger** | A 6-day split with set, rep and weight fields per exercise |
| **Track Workouts / Progress Tracker** | Entry points into the tracking flow |
| **Progress Analytics** | A sample six-month progress report |
| **Nutrition Plan / Meal Plans** | Sample meal plans and macro guidance |
| **Daily Motivation** | Rotating motivational content |

## Built With

- **React 19** with function components and hooks
- **React Router 7** for page navigation
- **Vite 6** as the build tool, with ESLint configured
- **Plain CSS**, one stylesheet per page

## Project Structure

```text
gym-website/
├── public/
├── src/
│   ├── components/   # Navbar, Footer
│   ├── pages/        # One file per page
│   ├── styles/       # One stylesheet per page, plus global.css
│   ├── App.jsx       # Page routes
│   └── index.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Run It Locally

```bash
git clone https://github.com/Vivek2746B/gym-website.git
cd gym-website
npm install
npm run dev
```

Then open the address Vite prints, usually `http://localhost:5173`.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the dev server |
| `npm run build` | Builds for production |
| `npm run preview` | Previews the production build |
| `npm run lint` | Checks the code with ESLint |

## Known Limitations

- The **Workout Logger** fields and the sign-up form are not connected to any storage, so entries are not kept.
- **Progress Analytics** shows fixed sample figures, not calculated results.
- `src/routes.jsx` is an older, unused copy of the route table; `App.jsx` is the live one.
- The Contact page loads its photo from an external site, so it may not always appear.

---

<div align="center">

Built by <a href="https://github.com/Vivek2746B">Vivek S Nair</a>

</div>
