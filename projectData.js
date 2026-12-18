// Project data (text, images and links) for the article page, used by projectPage.js.
// Edit this file to change what an article page says.
// Each project's `id` matches the ?id= in the "Read more" links on index.html.
// `article` is the main content: one string per paragraph.
export const projects = [
  {
    id: 'rainydays',
    title: 'RainyDays',
    image: 'img/thumbs/rainydays.webp',
    alt: 'Screenshot of the RainyDays website',
    caption: 'The RainyDays website, built with HTML and CSS.',
    article: [
      'RainyDays is a website for a fictional company called RainyDays.',
      'The site is built from scratch using only HTML and CSS. Working without any frameworks taught me the basics of semantic HTML, page structure, and how to style and lay out a site with plain CSS.',
    ],
    live: 'https://liz-nor.github.io/html-css-lise-ervik2/',
    repo: 'https://github.com/Liz-nor/html-css-lise-ervik2',
    readme:
      'https://github.com/Liz-nor/html-css-lise-ervik2/blob/main/README.md',
  },
  {
    id: 'semester-project',
    title: 'Semester Project',
    image: 'img/thumbs/semester-project.webp',
    alt: 'Screenshot of the science museum website',
    caption: 'The front page of the science museum website.',
    article: [
      'In my first semester project I made a website for a fictional science museum.',
      'The site is built with HTML and CSS, and I used ESLint and Prettier to keep the code clean and consistently formatted. I am especially proud of the night-time page of the website.',
    ],
    live: 'https://liz-nor.github.io/semester-project/',
    repo: 'https://github.com/Liz-nor/semester-project',
    readme: 'https://github.com/Liz-nor/semester-project/blob/master/README.md',
  },
  {
    id: 'javascript1',
    title: 'JavaScript1',
    image: 'img/thumbs/javascript1.webp',
    alt: 'Screenshot of the Square Eyes video store website',
    caption: 'Square Eyes, an online store for buying movies.',
    article: [
      'In this course assignment I made Square Eyes, a movie store where you can buy movies online.',
      'The site uses JavaScript to fetch the movies from an API and display them on the page. I learned a lot about JavaScript and how to work with data, and I used ESLint and Prettier to keep the code tidy.',
    ],
    live: 'https://liz-nor.github.io/CA-JS/',
    repo: 'https://github.com/Liz-nor/CA-JS',
    readme: 'https://github.com/Liz-nor/CA-JS/blob/main/README.md',
  },
  {
    id: 'css-frameworks',
    title: 'CSS Frameworks',
    image: 'img/Dishly.png',
    alt: 'Screenshot of the Dishly recipe website',
    caption: 'Dishly, a recipe website built with Bootstrap 5 and Sass.',
    article: [
      'Dishly is a recipe website I built with Bootstrap 5 and Sass for the CSS Frameworks course. Users can browse recipes, read a full recipe, and manage their own recipes from a profile page.',
      'The site has three pages: a home page with a search bar, sorting and a grid of recipe cards; a recipe page with ingredients and instructions; and a profile page with a form for creating new recipes.',
      'I customised Bootstrap through Sass variables, replacing the default theme colours with olive green, terracotta, dark brown and cream to give the site its own warm look.',
    ],
    live: 'https://liz-nor.github.io/css-frameworks-resit/',
    repo: 'https://github.com/Liz-nor/css-frameworks-resit',
    readme:
      'https://github.com/Liz-nor/css-frameworks-resit/blob/main/README.md',
  },
  {
    id: 'js-frameworks',
    title: 'JS Frameworks',
    image: 'img/Nori.png',
    alt: 'Screenshot of the online shop built with React',
    caption: 'An online shop built with React, TypeScript and Tailwind.',
    article: [
      'In this project I used TypeScript, React and Tailwind to make an online shop.',
      'Users can browse all the products, see which ones are on sale and how big the discount is, and add products to the cart straight from the main page. Each product has its own page with more details and reviews.',
      'The shop also lets you filter products by tag, search for products, check out from the cart and send a message through a contact form.',
    ],
    live: 'https://liz-nor.github.io/JSF/',
    repo: 'https://github.com/Liz-nor/JSF',
    readme: 'https://github.com/Liz-nor/JSF/blob/main/README.md',
  },
  {
    id: 'semester-project-2',
    title: 'Semester Project 2',
    image: 'img/NordBid.png',
    alt: 'Screenshot of the NordBid auction website',
    caption:
      'NordBid, an auction site built with JavaScript, Bootstrap and Vite.',
    article: [
      "NordBid is an auction site where you can register, log in and create your own listings. New users automatically receive 1000 credits to start bidding on other users' listings.",
      "Users can create, edit and delete their own listings, search listing titles, descriptions and tags, and view their own and other users' profiles, including their previous bids and wins.",
      'The site is built with HTML, CSS and JavaScript, with Bootstrap for the layout and components and Vite as the build tool. JavaScript handles all the logic: rendering pages, forms, search, bidding and talking to the API.',
    ],
    live: 'https://liz-nor.github.io/SemesterProject2/',
    repo: 'https://github.com/Liz-nor/SemesterProject2',
    readme: 'https://github.com/Liz-nor/SemesterProject2/blob/main/README.md',
  },
];
