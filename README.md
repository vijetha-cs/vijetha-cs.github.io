# Vijetha Kamath — Portfolio

A responsive React + Vite portfolio inspired by the reference video: a centered intro, animated role line, floating avatar, five icon navigation cards, multicolor fluid cursor simulation, and long scroll-based portfolio sections. The theme switch, project hover preview, small to-do list, mobile menu, and testimonial modal are all implemented in the frontend. The fluid effect uses the free, MIT-licensed `react-smokey-fluid-cursor` package; it runs in the browser with WebGL and requires no API key or paid service.

## Run locally

1. Open this folder in VS Code.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Run `npm run dev` and open the localhost URL Vite prints.

If PowerShell blocks `npm.ps1`, run `npm.cmd install` and `npm.cmd run dev` instead. After changing dependencies, rerun `npm.cmd install`.

## Personalize before publishing

- Replace the `👩🏽‍💻` emoji in `src/App.jsx` with your own image or Memoji if you have one.
- Replace `YOUR_EMAIL_HERE` and `YOUR_LINKEDIN_HERE` with your actual contact links.
- The testimonial cards are explicit placeholders; replace them with real quotes shared with permission.
- Review all project descriptions, links, and skills so they accurately reflect your work.
- Change the role titles and timeline entries in `src/App.jsx` to match your preferred wording.

## Project structure

```text
vijetha-portfolio/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## Deploy

Push the project to GitHub and import the repository into Vercel or Netlify. Use `npm run build` as the build command and `dist` as the output directory. It is a frontend-only static site: no backend, database, API key, or paid service is required. The optional Google Fonts import falls back to system fonts if unavailable.

## Credit

The interactive fluid cursor is provided by [react-smokey-fluid-cursor](https://github.com/faraasat/react-smokey-fluid-cursor), an MIT-licensed React component by Farasat Ali.
