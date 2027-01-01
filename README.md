# TeamOwl website

The marketing site for TeamOwl, swim school software. Built with
[Astro](https://astro.build) and the
[Lumos framework](https://lumosframework.com/docs/) by Timothy Ricks.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.23.4 or newer.

```sh
npm install
npm run dev
```

Then open the address it prints, usually `http://localhost:4321`.

| Script            | What it does                                 |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Starts the site with live reload             |
| `npm run build`   | Builds the finished site into `dist/`        |
| `npm run preview` | Serves the built site                        |
| `npm run check`   | Checks every `.astro` file for type mistakes |
| `npm run format`  | Tidies the code with Prettier                |

## Where things live

| To change                                    | Edit                      |
| -------------------------------------------- | ------------------------- |
| Tool cards, FAQ answers, the customer quote  | `src/data/home.ts`        |
| Sign up, log in and checklist form addresses | `src/consts.ts`           |
| Colors, type sizes, spacing, themes          | `src/styles/base.css`     |
| The order of the home page sections          | `src/pages/index.astro`   |
| One section's layout and fixed copy          | `src/components/section/` |
| Menu and footer links                        | `src/components/global/`  |

The build notes carried over from Figma are in
[docs/figma-build-notes.md](docs/figma-build-notes.md). The Lumos conventions
are in [LUMOS.md](LUMOS.md).

## Hosting on Cloudflare

Cloudflare builds and publishes the site whenever a branch changes on GitHub.
The settings are in `wrangler.jsonc`.

| Branch    | What it is for                      | Address                                         |
| --------- | ----------------------------------- | ----------------------------------------------- |
| `main`    | The live site                       | `www.teamowl.co.uk`                             |
| `staging` | Testing changes before they go live | `staging-teamowl-website.<account>.workers.dev` |

To make a change: put it on `staging`, check the staging address, then open a
pull request from `staging` into `main`. Merging it updates the live site.

The `workers.dev` addresses ask search engines not to list them. Anyone who has
the link can still open them.

## Contact form

`worker/contact.ts` checks each message for spam and emails it to
`hello@teamowl.co.uk` through [Resend](https://resend.com). Until the first key
below is added, the form opens the visitor's own email app instead.

Add these in Cloudflare: Workers & Pages, `teamowl-website`, Settings, Variables
and Secrets. Choose the type "Secret" for all three, or the next publish removes
them.

| Name                   | Where it comes from                                        |
| ---------------------- | ---------------------------------------------------------- |
| `RESEND_API_KEY`       | Resend, API keys. Sending access for `mail.teamowl.co.uk`. |
| `TURNSTILE_SITE_KEY`   | Cloudflare, Turnstile, a widget for `www.teamowl.co.uk`.   |
| `TURNSTILE_SECRET_KEY` | The same Turnstile widget.                                 |

Spam is also caught by a hidden box, a minimum time to fill in the form and a
limit of five messages a minute from one visitor.

## Licenses

The Lumos starter is [MIT](LICENSE). Alan Sans and Source Sans 3 use the SIL Open
Font License, included beside the font files in `src/assets/fonts/`.
