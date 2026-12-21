# macOS Portfolio

A portfolio website disguised as the **macOS Tahoe 26** desktop — Liquid Glass
Dock, draggable windows, Finder, Safari, Mail, Photos, Terminal, Spotlight,
Launchpad, Control Center and Notification Center. Built with **React + Vite**,
zero UI libraries, and hand-tuned CSS throughout.

Content: **João de Almeida — Design Engineer**. One positioning, one home:
product, engineering, AI and brand cases all live inside the desktop as native
artifacts — a Finder folder, a Safari case page, a Photos album, a Terminal
entry, a Spotlight result, a generated résumé. The old separate persona sites
(`/product-design/` and `/dev/`) are retired; their URLs redirect into the
desktop through `worker/media.js`.

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build → dist/
npm run preview      # serve the production build
npm run test:media   # worker redirects + video byte-range tests
```

Deploy: static SPA (`dist/`) behind `worker/media.js` on Cloudflare Workers
Static Assets. `base: '/'` is set in `vite.config.js`.

## What's inside

| Area | Details |
| --- | --- |
| **Desktop** | Draggable icons (positions persisted), double-click to open, right-click context menu (Change Wallpaper ×4, Dark Mode, Open Terminal) |
| **Menu bar** | Live clock, real battery level (when the browser allows), Wi-Fi toggle, Apple/File/Edit/View/Window/Help menus, Restart & Shut Down (with boot screen) |
| **Dock** | Cursor-proximity magnification, bounce on launch, running indicators, Trash |
| **Windows** | Drag, 8-direction resize, minimize-to-Dock animation, zoom (double-click title bar or green light), focus/inactive styling |
| **Finder** | Sidebar (Recents/Desktop/Portfolio/Work Experience), icon & list views, back/forward history, search, status bar. Each project is a native folder with `Case Study.txt`, `Hero Image.png` and `Open in Safari.webloc` |
| **Terminal** | A real little shell over the virtual FS: `help`, `neofetch`, `ls`, `cd`, `cat`, `open`, `projects`, `skills`, `contact`, Tab-completion, history (↑/↓), `sudo` (try it) |
| **Safari** | Start page with category filter (All / Product / Engineering / AI / Brand) in showcase order, case pages with interface image, role/team/scope/stack, gallery, video and links, favorites bar |
| **Mail** | Inbox + Compose → opens a real `mailto:` |
| **Photos** | All 76 case images from the 13 project galleries + full-screen viewer |
| **Spotlight** | `⌘Space` — searches apps, files and file *contents* (stack, role and links are indexed from each `Case Study.txt`), keyboard navigation |
| **Extras** | Launchpad, Control Center (working Dark Mode + brightness dimmer), Notification Center, About This Mac, mobile notice |

Deep links: `?open=safari&case=fastgovbid` (opens a case in Safari),
`?open=safari` (Start Page), `?open=textedit` (opens Resume.txt),
`?open=finder,terminal`, `&overlay=cc`, `&dark=1`, `&wallpaper=2`.

## ✏️ Editing the content

The desktop reads everything from **one source of truth**:

```
src/content/portfolio.js          profile, skills, experience, education, seeds, résumé
src/content/cases/*.js            one module per Design Engineer case (imported by portfolio.js)
src/content/brandingCases29.js    legacy brand cases
src/content/fileSystem.js         virtual FS built from the data above
```

Edit the content and you're done — Finder folders, Safari pages, Photos
gallery, Terminal output, Spotlight index, Mail inbox and the résumé document
all regenerate automatically.

| Export | Feeds |
| --- | --- |
| `profile` | Name, role, headline, contact links, bio, languages — used everywhere |
| `aboutParagraphs` | `About Me.txt` |
| `skills` | `skills` command, `Resume.txt` |
| `projects` | Portfolio folder, Safari Start Page and case pages, Photos, `projects` command, `Resume.txt` (selected projects) |
| `experience` | Work Experience folder, `Resume.txt` |
| `education` | `Resume.txt` |
| `resumeText` | `Resume.txt` (generated from the exports above) |
| `creditsText` | `Credits.txt` |
| `mailInbox` | Mail app threads |
| `notificationsSeed` | Notification Center |

Project shape: `id`, `name`, `year`, `kind`, `tagline`, `categories`
(`Product` / `Engineering` / `AI` / `Brand`), `role`, `team`, `scope`,
`contribution`, `status`, `stack`, `deliverables`, `sections`, `gallery`,
`artworks` (alt / caption / credit), `video`, `links`, `featured`, `order`.
Brand cases keep `client`, `testimonial` and `testimonialAuthor`. Case assets
are self-hosted under `public/cases/<id>/`.

## Retired URLs

Handled by `worker/media.js` (301, GET and HEAD), covered by
`worker/routes.test.js`:

| Old URL | New destination |
| --- | --- |
| `/product-design`, `/product-design/*` | `/?open=safari&case=fastgovbid` |
| `/dev`, `/dev/` | `/?open=safari` |
| `/dev/cloud-optimizer.html` | `/?open=safari&case=cloud-optimizer` |
| `/dev/casaos-mcp.html` | `/?open=safari&case=casaos-mcp` |
| `/dev/bunker-outreach.html`, `/dev/assets/*` | `/?open=safari&case=bunker-outreach` |
| `/dev/resume*`, `/dev/cv.html`, `/dev/cv.pdf` | `/?open=textedit` |
| `/branding`, `/branding/` | rewrite to `/` (query string preserved) |

The FastGovBid walkthrough (`/cases/fastgovbid/fastgovbid-walkthrough.mp4`)
passes through the worker for byte-range support; its length lives in
`worker/video-meta.json`.

## Structure

```
src/
├── content/        portfolio.js (source of truth), cases/*, fileSystem.js (virtual FS)
├── system/         WindowManager, DesktopContext, useClock, ios/
├── components/     MenuBar, Dock, Desktop, Window, Icon, Spotlight,
│                   Launchpad, ControlCenter, NotificationCenter, …
├── apps/           Finder, TextEdit, Safari, Mail, Photos, Terminal, AboutMac
├── ios/            iOS shell files (currently not mounted — mobile shows the notice)
└── styles/         global (tokens/wallpapers), system, windows, panels, ios
worker/             media.js (redirects + video ranges) + tests
public/             wallpapers, icons, cases/<id>/ case assets
```

## Notes

- The Finder, Safari, Mail, Photos, Terminal, TextEdit and Trash icons
  (`src/assets/icons/`) are Apple Inc.'s own icon artwork, extracted from
  macOS for this simulation — they are **not** covered by this repo's MIT
  license (see below) and aren't affiliated with or endorsed by Apple. Swap
  them out if you fork this for your own use. Everything else — wallpapers,
  Launchpad/file-type icons, window chrome, glyphs — is drawn from scratch.
- Brand-case photography from the original portfolio lives on its CDN
  (`framerusercontent.com`); Design Engineer case imagery is self-hosted.
- The iOS shell in `src/ios/` is kept in the repository but not mounted; the
  site is desktop-first for now.
- Fonts come from the visitor's system (`-apple-system`).
- Not affiliated with Apple Inc. macOS is a trademark of Apple Inc.

## License & credits

MIT-licensed — see [`LICENSE`](LICENSE). Fork it, learn from it, ship your
own version; just keep the credit intact. The in-app `Credits.txt` (Desktop /
Finder / `cat "Credits.txt"` in Terminal) carries the same notice plus a full
breakdown of what's original vs. third-party.

Built by **João de Almeida** — [github.com/xiskg](https://github.com/xiskg).
