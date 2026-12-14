# Swetha's Birthday Surprise 🎀

A funny, interactive birthday website built with React + Vite + Framer Motion.

## Project structure

```
swetha/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── components/
        ├── FloatingBackground.jsx   (ambient hearts/stars/balloons)
        ├── WelcomeScreen.jsx        (intro + "Open your surprise")
        ├── BirthdayCelebration.jsx  (animated cake, dynamic age, confetti)
        ├── BestieProposal.jsx       (YES stable / NO runs away)
        ├── YesCelebration.jsx       (confetti + fireworks)
        └── FinalSurprise.jsx        (closing message)
```

## Run it locally

1. Install [Node.js](https://nodejs.org/) (v18 or newer).
2. Open a terminal in this folder and install dependencies:

```powershell
npm install
```

3. Start the dev server:

```powershell
npm run dev
```

4. Open the URL it prints (usually `http://localhost:5173`) in your browser.

## Build for production

```powershell
npm run build
```

This creates a `dist/` folder with the static site, ready to deploy anywhere.

## Deploy it and share the link with Swetha

### Option A — Vercel (easiest, free)

1. Create a free account at https://vercel.com (you can sign in with GitHub).
2. Install the Vercel CLI once: `npm install -g vercel`
3. From this project folder, run:

```powershell
vercel
```

4. Follow the prompts (accept the defaults). Vercel detects the Vite project automatically.
5. When it finishes, it prints a live URL like `https://swetha-birthday.vercel.app` — send that link to Swetha!
6. To push updates later, just run `vercel --prod` again.

### Option B — Netlify (also free, drag-and-drop)

1. Run `npm run build` to generate the `dist/` folder.
2. Go to https://app.netlify.com/drop
3. Drag the `dist` folder into the browser window.
4. Netlify gives you an instant live URL to share.

### Option C — GitHub Pages

1. Push this project to a GitHub repository.
2. Install the gh-pages helper: `npm install -D gh-pages`
3. Add to `package.json` scripts: `"deploy": "vite build && gh-pages -d dist"`
4. Add `base: '/your-repo-name/'` to `vite.config.js`.
5. Run `npm run deploy`. Your site goes live at `https://<username>.github.io/<repo-name>/`.

Vercel is the simplest option if you don't want to deal with Git at all.

## Notes

- Swetha's exact date of birth is never displayed anywhere — only her computed age, calculated live from today's date.
- The "NO" button in the bestie proposal section is designed to be genuinely hard to click (it detects mouse proximity on desktop and jumps away on tap on mobile), while the "YES" button stays fixed, large, and always easy to tap.
- No backend, database, login, or external API keys are required — it's a fully static site.
