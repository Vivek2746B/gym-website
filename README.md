<div align="center">

<h1>Gym Website</h1>

<p>A multi-page fitness website built with React and Vite.</p>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/React%20Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" />
</p>

</div>

---

## About

- A front-end website for a gym, built as a learning project.
- Split into separate pages, with navigation handled by React Router.
- Built from reusable components, with styles kept in their own folder.

## Highlights

- **Page routing** set up in one place, in `routes.jsx`.
- **Reusable components** shared across pages.
- **Fast dev setup** with Vite and ESLint.

## Project Structure

```text
gym-website/
├── public/
├── src/
│   ├── components/   # Reusable UI parts
│   ├── pages/        # One file per page
│   ├── styles/       # Stylesheets
│   ├── App.jsx
│   ├── routes.jsx    # Page routes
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

---

<div align="center">

Built by <a href="https://github.com/Vivek2746B">Vivek S Nair</a>

</div>
