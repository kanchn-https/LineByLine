# LineByLine frontend

This is the first frontend skeleton. The backend, repository processing, authentication, and AI features are not implemented yet.

## Run locally

From the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173). Stop the server with Ctrl+C.

To check that the project builds for production:

```bash
npm run build
npm run preview
```

## How the project is organized

```text
frontend/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Hero.jsx
    │   ├── Card.jsx
    │   └── Footer.jsx
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Dashboard.jsx
        └── Login.jsx
```

- `index.html` contains the root element where React renders the app.
- `main.jsx` mounts React and wraps the application in `BrowserRouter`.
- `App.jsx` declares the routes and the shared layout. `Outlet` is where the matched page renders between the Navbar and Footer.
- `components/` contains reusable UI pieces. A component is a function that returns JSX.
- `pages/` contains the content of each route. The three additional pages are deliberately placeholders.
- `index.css` contains the design tokens, shared styles, and breakpoints.
- `package.json` declares dependencies and scripts. `package-lock.json` records the resolved versions; keep it with the project.

## Routes

| URL | Page |
| --- | --- |
| / | Home |
| /about | About |
| /dashboard | Dashboard |
| /login | Login / Signup |

React Router changes the displayed page without doing a full page reload. Navbar links use `NavLink` so the current page is identifiable.

## Reusing a Card

Props are the values passed to a component. Home stores three feature objects and maps the array to Card components, instead of duplicating the JSX.

```jsx
<Card
  title="Explore your code"
  description="Read explanations of functions from your repository."
  image={{ src: '/example.png', alt: 'Example preview' }}
  action={{ label: 'Learn more', to: '/about' }}
/>
```

The example image path is illustrative; use a real local image when one exists. The image and action are optional. The example shows the shape of both props.

## Tailwind CSS

This project uses Tailwind CSS 3 with Vite and PostCSS. The official v3 Vite guide is:

https://v3.tailwindcss.com/docs/guides/vite

`tailwind.config.js` lists the JSX/HTML files Tailwind scans; `postcss.config.js` enables Tailwind and Autoprefixer. The three `@tailwind` directives in `src/index.css` generate the CSS layers.

In Home, this utility-based layout is a practical Tailwind test:

```jsx
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
  {/* Cards */}
</div>
```

- `grid`: use CSS grid.
- `grid-cols-1`: start with one column on narrow screens.
- `gap-4`: space cards apart.
- `sm:grid-cols-2`: two columns from 640px.
- `lg:grid-cols-3`: three columns from 1024px.

Other CSS uses flexible widths, text wrapping, and media queries so the navbar, hero and footer adapt to narrow screens.

## Manual browser verification

1. Start the dev server and open Home.
2. Open DevTools (Cmd+Option+I in Chrome), then toggle the device toolbar (Cmd+Shift+M).
3. Test at 320px and 390px widths. Check that the navbar wraps, the cards stack, and no horizontal scrollbar appears.
4. Visit About, Dashboard, and Login using the Navbar. Confirm that each page shows a heading, paragraph, Navbar, and Footer.
5. Test the links, the account icon, and the Home CTA.

To check horizontal overflow in the DevTools console:

```js
document.documentElement.scrollWidth === document.documentElement.clientWidth
```

A result of `true` means the page has no document-level horizontal overflow.

The LinkedIn footer icon is a placeholder link. The GitHub icon points to the actual project repository.
