<p align="center"><img src="docs/banner.svg" alt="vantachile" width="100%"></p>

<p align="center">A website about vehicle detailing, paint correction and ceramic coating.</p>

<p align="center">
  <a href="https://t.me/vantachile"><b>Telegram</b></a> ·
  <a href="#why-i-made-it">Why</a> ·
  <a href="#how-i-made-it">How</a> ·
  <a href="#screens">Screens</a> ·
  <a href="#changing-things">Editing</a> ·
  <a href="#publishing-on-github-pages">Publishing</a>
</p>

![Slideshow](docs/slideshow.gif)

## Contents

1. [Short version](#short-version)
2. [Why I made it](#why-i-made-it)
3. [How I made it](#how-i-made-it)
4. [What is on the site](#what-is-on-the-site)
5. [Screens](#screens)
6. [Look and movement](#look-and-movement)
7. [How it is built](#how-it-is-built)
8. [Changing things](#changing-things)
9. [Running it on your computer](#running-it-on-your-computer)
10. [Publishing on GitHub Pages](#publishing-on-github-pages)
11. [Screenshots that record themselves](#screenshots-that-record-themselves)
12. [When something breaks](#when-something-breaks)
13. [What I want to do next](#what-i-want-to-do-next)
14. [Contact](#contact)

## Short version

| | |
| --- | --- |
| Name | vantachile |
| Subject | Detailing and protective coatings |
| Language | English |
| Hosting | GitHub Pages |
| Server or database | Not needed for the published site |
| Contact | [Telegram](https://t.me/vantachile) |

## Why I made it

Detailing is hard to explain in one message. People ask what paint correction is, how it differs from a wash, what a ceramic coating does and how long the job takes. I wanted one link that answers those questions before the conversation starts.

I had three rules for it.

**It has to show the work.** A before and after picture says more than a paragraph about quality.

**It has to be cheap to keep online.** GitHub Pages serves a site like this from a public repository for free, so there is no server to rent or look after.

**It has to lead to one place.** No list of phone numbers and no long form. A person reads, taps Telegram and writes to me.

[Back to contents](#contents)

## How I made it

I did not start from an empty folder. The base was an existing detailing website written in Next.js. My job was to turn it into vantachile and make it run as plain files.

### 1. One name

I replaced the old brand with vantachile in the header, the loading screen, browser tab titles, page texts and project settings. The old brochure images carried another logo and phone number, so I removed them and pointed those places at ordinary photos.

### 2. One contact

Every phone, messenger and email button now opens Telegram. The request forms are gone. The contact page and the quote page each have one clear button, and another stays in the corner of the screen.

### 3. Less weight

The base project had an admin panel, server actions and a database layer in its interface. GitHub Pages only serves files, so I removed the panel and the server parts that depended on it.

### 4. Nothing I cannot stand behind

I took out the customer reviews, the journal articles, the prices and the price calculator. They described someone else’s customers and someone else’s numbers.

### 5. Automatic publishing

A GitHub Actions workflow builds the site on every push to `main` and publishes it. After that it opens the published pages in a browser, records short scrolling clips and saves them next to this file.

### 6. This page

The banner is a small SVG with a moving highlight. The animated pictures are GIF files made from the project photos.

[Back to contents](#contents)

## What is on the site

| Page | What a visitor finds there |
| --- | --- |
| Home | The main idea, services and before and after pictures |
| Services | A list of every direction with its own page |
| Process | The stages of a job from inspection to handover |
| Gallery | Photos sorted by type of work |
| About | The approach to surface protection |
| FAQ | Answers to common questions |
| Quote | A Telegram button for asking about price |
| Contact | A Telegram button |

### Services

| Service | Page address | Text lives in |
| --- | --- | --- |
| Vehicle detailing | `/services/automotive-detailing` | [service-automotive.ts](src/content/seed/service-automotive.ts) |
| Ceramic coating | `/services/ceramic-coating` | [service-ceramic.ts](src/content/seed/service-ceramic.ts) |
| Paint correction | `/services/paint-correction` | [service-correction.ts](src/content/seed/service-correction.ts) |
| Interior detailing | `/services/interior-detailing` | [service-interior.ts](src/content/seed/service-interior.ts) |
| Maintenance plans | `/services/maintenance-plans` | [service-maintenance.ts](src/content/seed/service-maintenance.ts) |
| Aircraft detailing | `/services/aircraft-detailing` | [service-aircraft.ts](src/content/seed/service-aircraft.ts) |
| Solar panel coating | `/services/solar-panel-ceramic-coating` | [service-solar.ts](src/content/seed/service-solar.ts) |
| Marine detailing | `/services/marine-detailing` | [service-marine.ts](src/content/seed/service-marine.ts) |
| Building windows | `/services/building-window-coating` | [service-windows.ts](src/content/seed/service-windows.ts) |
| Fleet services | `/services/fleet-services` | [service-fleet.ts](src/content/seed/service-fleet.ts) |

[Back to contents](#contents)

## Screens

The photos here and on the site are sample material that came with the base project. They are not pictures of my own jobs.

### Before and after

<p align="center">
  <img src="docs/before-after-engine.gif" alt="Engine bay before and after" width="49%">
  <img src="docs/before-after-boot.gif" alt="Boot carpet before and after" width="49%">
</p>

### Home page

![Home page](docs/home.webp)

### Gallery

![Gallery page](docs/gallery.webp)

### On a phone

<p align="center"><img src="docs/mobile.webp" alt="Home page on a phone" width="320"></p>

[Back to contents](#contents)

## Look and movement

The site is dark, so paint, reflections and water stay in focus. Two accent colours carry the whole design.

| Role | Colour |
| --- | --- |
| Main accent | `#02c9e6` |
| Second accent | `#1b6bff` |

Movement is there to show how a surface behaves:

* a loading screen when the site opens
* soft transitions between pages
* blocks that appear as you scroll
* water beads in the background
* a slider that compares before and after
* drawings that explain how a coating sits on paint and glass

If a device is set to reduce motion, the site takes that into account.

[Back to contents](#contents)

## How it is built

| Tool | Used for |
| --- | --- |
| Next.js 16 | Pages and static export |
| React 19 | Interface parts |
| TypeScript 5 | Typed code and content |
| Tailwind CSS 4 | Styling |
| Motion | Animation |
| GitHub Actions | Build, publish and screen recording |

```
src/
  app/          pages
  components/   header, footer, gallery, sliders, animation
  content/      all texts and lists
  lib/          small helpers
public/
  work/         photos of work, one folder per car or subject
docs/           pictures for this file
scripts/        screen recording
.github/        publishing workflow
```

Texts are kept apart from the layout. You can rewrite a whole page without touching its design.

[Back to contents](#contents)

## Changing things

| I want to change | Open this |
| --- | --- |
| Name, menu, footer, colours | [identity.ts](src/content/seed/identity.ts) |
| Home page texts | [home.ts](src/content/seed/home.ts) |
| Other page texts | [pages.ts](src/content/seed/pages.ts) |
| Questions and answers | [faqs.ts](src/content/seed/faqs.ts) |
| Gallery captions and pairs | [collections.ts](src/content/seed/collections.ts) |
| Telegram link | [links.ts](src/lib/links.ts) and the button components |
| Photos | [public/work](public/work) |

### Replacing a photo

Upload the new file into the same folder with the same name. No code changes are needed. Use `.webp`, and shoot before and after pictures from the same spot.

### Changing the Telegram account

Search the whole project for `t.me/vantachile` and replace every match.

[Back to contents](#contents)

## Running it on your computer

You need Node.js 22.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Changes appear as you save files.

## Publishing on GitHub Pages

1. Create a repository and upload every file, including the hidden `.github` folder.
2. Make sure the branch is called `main`.
3. Open **Settings**, then **Pages**.
4. Set **Source** to **GitHub Actions**.
5. Open the **Actions** tab and wait for the run to finish.

The address of the finished site appears in the run, under the deploy step. The setting `siteUrl` in [identity.ts](src/content/seed/identity.ts) should match it, because search engines and link previews use it.

[Back to contents](#contents)

## Screenshots that record themselves

After the deploy step, [screens.cjs](scripts/screens.cjs) opens the home page, the gallery and a phone sized home page. It scrolls each one, saves a clip to `docs/` and commits it. The next time you look at this file, the pictures show the current site.

To skip this, delete the `screenshots` job at the end of [deploy-pages.yml](.github/workflows/deploy-pages.yml).

## When something breaks

**The run is red.** Open it, find the first red step and read the last lines of its log.

**The page shows 404.** Check that Pages is set to GitHub Actions and that the run finished.

**Screenshots are empty.** They appear only after the first successful publish. Refresh the page after the last job turns green.

**A new photo does not show.** Compare the file name letter by letter, including `.webp`.

[Back to contents](#contents)

## What I want to do next

* replace the sample photos with my own before and after shots
* keep only the services I offer and rewrite their texts
* add prices once they are settled
* add real reviews, with permission from the people who wrote them

## Contact

Questions about the site or about a job: [Telegram](https://t.me/vantachile).

[Back to the top](#contents)
