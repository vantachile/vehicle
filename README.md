<div align="center">

# vantachile

### Detailing studio website: paint correction, ceramic coating and surface protection

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

[![Telegram](https://img.shields.io/badge/Telegram-@vantachile-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/vantachile)

<img src="assets/gif/intro.gif" alt="Loading screen and home page" width="100%">

</div>

> [!IMPORTANT]
> **About authorship.** I borrowed the source code of this project, and not everything here is mine. I do not claim other people's work as my own: rights to the borrowed code, texts, photos and graphics belong to their authors.

---

## Contents

[About](#about) · [Demo](#demo) · [Pages](#pages) · [Mobile](#mobile) · [Before and after](#before-and-after) · [Features](#features) · [Stack](#stack) · [Getting started](#getting-started) · [GitHub Pages](#github-pages) · [Structure](#structure) · [Contact](#contact)

---

## About

**vantachile** is a dark, multi-page detailing website. It presents the services, the work process and photos of the results, and takes enquiries on Telegram.

Besides cars, separate sections cover aircraft, marine, building windows, fleets and solar panels.

---

## Demo

### Home page scroll

<img src="assets/gif/scroll.gif" alt="Home page scroll" width="100%">

### Interactive before and after slider

<img src="assets/gif/before-after.gif" alt="Before and after slider" width="100%">

### Solar panel coating page

<img src="assets/gif/solar.gif" alt="Solar panel page" width="100%">

---

## Pages

<table>
  <tr>
    <td width="50%" align="center"><img src="assets/screens/home.jpg" alt="Home"><br><b>Home</b></td>
    <td width="50%" align="center"><img src="assets/screens/services.jpg" alt="Services"><br><b>Services</b></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/screens/ceramic.jpg" alt="Ceramic coating"><br><b>Ceramic coating</b></td>
    <td align="center"><img src="assets/screens/solar.jpg" alt="Solar panels"><br><b>Solar panels</b></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/screens/gallery.jpg" alt="Gallery"><br><b>Gallery</b></td>
    <td align="center"><img src="assets/screens/process.jpg" alt="Process"><br><b>Process</b></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/screens/about.jpg" alt="About"><br><b>About</b></td>
    <td align="center"><img src="assets/screens/contact.jpg" alt="Contact"><br><b>Contact</b></td>
  </tr>
</table>

---

## Mobile

<div align="center">
  <img src="assets/mobile/home.jpg" alt="Home on a phone" width="30%">
  <img src="assets/mobile/services.jpg" alt="Services on a phone" width="30%">
  <img src="assets/mobile/gallery.jpg" alt="Gallery on a phone" width="30%">
</div>

---

## Before and after

### Animations

<div align="center">
  <img src="assets/gif/engine.gif" alt="Engine bay before and after" width="49%">
  <img src="assets/gif/boot.gif" alt="Boot before and after" width="49%">
  <br><br>
  <img src="assets/gif/slideshow.gif" alt="Work slideshow" width="70%">
</div>

### Side by side

| Before | After |
| :---: | :---: |
| <img src="assets/work/polish-before.jpg" alt="Before polishing"> | <img src="assets/work/polish-after.jpg" alt="After polishing"> |
| <img src="assets/work/engine-before.jpg" alt="Engine bay before"> | <img src="assets/work/engine-after.jpg" alt="Engine bay after"> |
| <img src="assets/work/boot-before.jpg" alt="Boot before"> | <img src="assets/work/boot-after.jpg" alt="Boot after"> |

---

## Features

| | |
| --- | --- |
| **Animation** | Loading screen, scroll reveals, counters, marquee |
| **Before and after slider** | Works with mouse, touch and keyboard |
| **Services** | A dedicated page for each service |
| **Gallery** | Work photos with category filters |
| **Visualisations** | Coating and solar panel diagrams |
| **SEO** | Sitemap, robots.txt, structured data, Open Graph |
| **Responsive** | Desktop, tablet and phone |
| **Contact** | Telegram button on every page |

---

## Stack

| Technology | Purpose |
| --- | --- |
| Next.js 16 | Framework and routing |
| React 19 | User interface |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling |
| Motion | Animation |
| Zod | Data validation |

---

## Getting started

You need Node.js 22, the same version the deploy workflow uses.

```bash
npm install
npm run dev
```

The site opens at `http://localhost:3000`.

| Command | Action |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the built site |
| `npm run lint` | Lint the code |
| `npm run typecheck` | Check types |

---

## GitHub Pages

The project already includes the workflow `.github/workflows/deploy-pages.yml`.

1. Push the project to the repository on the `main` branch.
2. Open **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. Push a commit or run the workflow manually from the **Actions** tab.

---

## Structure

```text
.
├── .github/workflows/   GitHub Pages deployment
├── assets/              README images
├── public/
│   ├── brand/           logos
│   └── work/            work photos
└── src/
    ├── app/             pages
    ├── components/      UI components
    ├── content/         site texts and data
    └── lib/             helper logic
```

---

## Contact

<div align="center">

[![Message on Telegram](https://img.shields.io/badge/Message_on_Telegram-@vantachile-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/vantachile)

<sub>The source code is borrowed, and not everything in this project is mine.</sub>

</div>
