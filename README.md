# Mega Man: Chronicles of the Blue Bomber

An interactive, retro-styled timeline of the Mega Man series. Explore nine major eras, view their key milestones, track your archive progress, and test your knowledge with a trivia quiz.

## Features

- Stage-select grid covering the Classic, X, Legends, Battle Network, Zero, Star Force, ZX, ZX Advent, and Game Boy World series
- Era detail modals with summaries, release periods, protagonists, and key milestones
- Individual game summaries, boss rosters, and villain archives for represented games
- A separate non-canon fan-game archive for community projects such as Mega Man Unlimited and Mega Man Rock Force
- Archive progress counter that marks each explored era as cleared
- Mega Man trivia quiz with scoring and results
- Optional CRT scanline effect and synthesized 8-bit-style sound effects
- Responsive layout and keyboard support for closing era dialogs

## Run Locally

The app is built with Vite and React.

Install dependencies and start the development server from the `MegamanHistory` directory:

```sh
npm ci
npm run dev
```

To create and preview a production build:

```sh
npm run build
npm run preview
```

## Deploy to GitHub Pages

The workflow in `.github/workflows/pages.yml` builds and deploys the site whenever changes are pushed to `main`, or when manually triggered from the Actions tab. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. Do not select **Deploy from a branch**: GitHub Pages must serve the generated Vite build, not the unbuilt source files. Vite uses relative asset URLs so the build works at a GitHub project-site URL.

## Usage

- Select a stage card to open its archive entry.
- Close a dialog with its close button, by clicking outside the panel, or by pressing `Escape`.
- Use the **CRT** button to toggle the scanline overlay.
- Use the **SFX** button to enable or disable generated sound effects.
- Complete every quiz question to see your final score.

## Project Structure

```text
MegamanHistory/
├── .github/
│   └── workflows/
│       └── pages.yml
├── index.html
├── package.json
├── vite.config.js
├── css/
│   ├── base.css
│   ├── components.css
│   └── animations.css
├── js/
│   ├── data.js
│   └── audio.js
├── src/
│   ├── App.jsx
│   └── main.jsx
└── tests/
    └── data.test.js
```

- `index.html` provides the React mount point and Vite entry point.
- `src/main.jsx` mounts the app and imports its styles.
- `src/App.jsx` renders the archive, game rosters, settings, and quiz.
- `.github/workflows/pages.yml` builds and deploys the site to GitHub Pages.
- `css/base.css` defines global styles and variables.
- `css/components.css` styles the HUD, era grid, game archive, and quiz.
- `css/animations.css` contains reusable visual animations.
- `js/data.js` stores era, game, boss roster, and quiz content.
- `js/audio.js` provides optional Web Audio sound effects.

## Customization

Era entries, game summaries, per-game Robot Master/Maverick rosters, and trivia questions are defined in `js/data.js`. Every Classic and Mega Man X game in the archive includes its stage-select boss roster.

To add an era, append an object to `ERAS` with the following fields:

```js
{
  id: "unique-id",
  code: "SHORTCODE",
  title: "Series Name",
  years: "YYYY – YYYY",
  shortDesc: "Brief card description.",
  summary: "Expanded era summary.",
  highlights: ["First milestone", "Second milestone"],
  games: [
    {
      title: "Game title",
      year: "Release year",
      summary: "Detailed summary of the game's story, mechanics, and historical significance."
    }
  ],
  protagonist: "HERO: Character name",
  system: "ORIGIN: Platform"
}
```

The page theme colors, fonts, and shared visual variables are configured near the top of `css/base.css`.

## Browser Notes

- A modern browser with JavaScript modules and the Web Audio API is recommended.
- Google Fonts are loaded remotely, so an internet connection is needed for those fonts.
- Google Fonts are loaded remotely. The layout remains usable if those fonts are unavailable.
- Sound starts only after a browser-supported user interaction.

## Technologies

- HTML5
- CSS3
- React
- Babel Standalone
- JavaScript ES modules
- Web Audio API