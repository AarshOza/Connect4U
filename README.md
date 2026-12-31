# Connect4U

A landing page for an imagined platform where people share their talents. I first built it in 2020 while learning HTML and Bootstrap.

**Live:** https://connect4-u.vercel.app

It is a design only: there are no accounts behind it. Pressing Submit on the sign-up card only reloads the page, and the "Find Out" buttons only jump to the top. Do not type a real password. The contact form is real and uses [EmailJS](https://www.emailjs.com), but it may not be sending at the moment (see the [roadmap](ROADMAP.md)).

![The top of the page](docs/home.png)

| Contact form | Phone |
|---|---|
| ![The contact form](docs/contact.png) | <img src="docs/phone.png" alt="The page on a phone screen" width="260"> |

<details>
<summary>The whole page</summary>

![The whole page](docs/full.jpg)

</details>

## Run

Needs Node 26 (LTS). With nvm, run `nvm install` in this folder.

```sh
npm install
npm start          # http://localhost:5173
npm run build      # into dist/
npx playwright install chromium
npm test           # in a real browser; no email is sent
```

`SCREENSHOTS=1 npm test` refreshes the pictures in `docs/`.

## Built with

Plain HTML, [Bootstrap 5](https://getbootstrap.com), [Font Awesome Free](https://fontawesome.com) and [Vite](https://vite.dev). Vercel builds it using `vercel.json`.

## Roadmap

What could come next is in [ROADMAP.md](ROADMAP.md).

## Changes in 2026

Modernized with [Claude Code](https://claude.com/claude-code). The original is in the git history.

- Bootstrap 4 and jQuery moved to Bootstrap 5, and libraries installed with npm instead of loaded from other sites.
- The contact form now checks its fields before sending and shows whether it worked. Before, a script error hid the result.
- Smaller images, labelled form fields and image descriptions.
- Added tests and screenshots, and removed the unused copy of Bootstrap's source.
