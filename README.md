# Portfolio1

My front-end developer portfolio.

**Live site:** [portfolioliz.netlify.app](https://portfolioliz.netlify.app)

<img width="1644" height="902" alt="Screenshot of the portfolio front page" src="./img/ScreenShot.png" />

## Description

This is my portfolio as a front-end development student at Noroff. I am also a nurse who works with dementia patients, and I want to combine my healthcare background with front-end development to build user-friendly, accessible digital solutions.

The site shows who I am, the projects I have built during my studies, the skills I have learned, and a way to get in touch.

## Features

- **About section** with downloadable CV and cover letter
- **Project cards** that link to a separate article page for each project (`project.html?id=...`)
- **Project articles** generated from one data file (`projectData.js`), each with a screenshot, description and links to the live site, repository and README
- **Skills section** covering HTML, CSS, JavaScript, Figma, TypeScript, Tailwind CSS and React
- **Contact form** that sends messages with EmailJS
- Responsive layout and a mobile menu

## Projects

| Project            | Description                                                        | Live site                                               |
| ------------------ | ------------------------------------------------------------------ | ------------------------------------------------------- |
| RainyDays          | Website for a fictional company, built with HTML and CSS only      | [View](https://liz-nor.github.io/html-css-lise-ervik2/) |
| Semester Project   | Website for a fictional science museum                             | [View](https://liz-nor.github.io/semester-project/)     |
| JavaScript1        | Square Eyes, a movie store that fetches movies from an API         | [View](https://liz-nor.github.io/CA-JS/)                |
| CSS Frameworks     | Dishly, a recipe site built with Bootstrap 5 and Sass              | [View](https://liz-nor.github.io/css-frameworks-resit/) |
| JS Frameworks      | An online shop built with React, TypeScript and Tailwind           | [View](https://liz-nor.github.io/JSF/)                  |
| Semester Project 2 | NordBid, an auction site built with JavaScript, Bootstrap and Vite | [View](https://liz-nor.github.io/SemesterProject2/)     |

## Getting Started

The site is plain HTML, CSS and JavaScript, so there is nothing to install or build.

1. Clone the repo:

   ```bash
   git clone https://github.com/Liz-nor/Portfolio1.git
   ```

2. Open the folder in VS Code and start it with a local server, for example the **Live Server** extension.

   The scripts are loaded as ES modules, so opening `index.html` straight from the file system will not work. It has to be served over `http://`.

## Editing project articles

All the text, images and links on the article pages live in [`projectData.js`](projectData.js). Each project's `id` matches the `?id=` in the "Read more" links in `index.html`. To add a project, add an entry to `projectData.js` and a matching card in `index.html`.

## Technologies

- HTML
- CSS
- JavaScript (ES modules)
- EmailJS
- Font Awesome
- Google Fonts

## Author

Lise Ervik | [Liz-nor](https://github.com/Liz-nor)
