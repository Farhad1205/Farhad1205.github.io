# Farhad Orujov — Personal Portfolio

A responsive, static portfolio for the SITE 1101 course. Built with HTML, CSS, and vanilla JavaScript. No build step, npm, backend, or external library is required.

## Pages and features
- Home: introduction, personal tagline, and highlights.
- About: biography, education, skills, awards, languages, and quest timeline.
- Projects: Logic Gates, Hour of Code at MAX College, and Robotics Route Challenge, with the supplied photos and video links.
- Dark/light theme, small XP explorer system, achievements, skill reveal cards, command palette (`Ctrl/Cmd + K`), hidden command (`sudo hire farhad`), and a small logic-gate puzzle.
- Responsive layout, keyboard focus styles, skip link, and reduced-motion support.

## Structure
```text
.
├── index.html
├── about.html
├── projects.html
├── 404.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── theme.js
│   ├── gamification.js
│   ├── skill-tree.js
│   ├── minigame.js
│   ├── command-palette.js
│   └── easter-egg.js
└── assets/images/
    ├── profile-placeholder.svg
    ├── project1-1.jpg
    ├── project1-2.jpg
    ├── project2-1.jpg
    ├── project2-2.jpg
    ├── project3-1.jpg
    ├── project3-2.jpg
    └── project3-3.jpg
```

## Run locally
Open `index.html` in a modern browser. No installation is needed.

## Deploy to GitHub Pages
1. Open the repository `Farhad1205/Farhad1205.github.io`.
2. Upload the **contents** of this folder to the repository root (not the containing folder itself). Replace existing files when prompted.
3. Commit the changes to the `main` branch.
4. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
5. Wait for the Pages deployment to finish, then open `https://farhad1205.github.io/`.

All local links and asset references use relative paths. Keep file and folder names exactly as shown because GitHub Pages is case-sensitive.

## Before final submission
- [ ] Replace `assets/images/profile-placeholder.svg` with your own photo saved as `profile.jpg`; then change the Home page image `src` to `assets/images/profile.jpg` and update its alt text.
- [ ] Check every page on desktop and mobile.
- [ ] Confirm all three project videos and social links open correctly.
- [ ] Check the browser console for errors.

## Privacy
No email address is displayed on the website.
